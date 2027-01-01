import { getImage } from "astro:assets";

// Archivos subidos a Notion: URLs firmadas que expiran en ~1 hora.
// En build se descargan y se publican en /_astro/ para que no caduquen.
const NOTION_FILES_HOST = "prod-files-secure.s3.us-west-2.amazonaws.com";

const decodeEntities = (text: string) =>
  text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");

const isNotionFile = (url: string) => {
  try {
    return new URL(url).hostname === NOTION_FILES_HOST;
  } catch {
    return false;
  }
};

export const localizeNotionImage = async (url: string, width?: number) => {
  if (!isNotionFile(url)) return url;
  const image = await getImage({
    src: url,
    inferSize: true,
    format: "webp",
    ...(width && { width }),
  });
  return image.src;
};

// Notion convierte las URLs dentro de HTML crudo en links markdown:
// href="[https://x.com](https://x.com)" → href="https://x.com"
const fixMarkdownUrls = (html: string) =>
  html.replace(/(href|src)="\[[^\]]*\]\(([^)"]*)\)"/g, '$1="$2"');

// Si el embed de un tweet se pegó en un bloque de código de Notion, se desenvuelve
const unwrapEmbedCodeBlocks = (html: string) =>
  html.replace(/<pre><code[^>]*>([\s\S]*?)<\/code><\/pre>/g, (block, code) => {
    const text = decodeEntities(code);
    return text.includes('<blockquote class="twitter-tweet"') ? text : block;
  });

const localizeContentImages = async (html: string) => {
  const sources = [...html.matchAll(/<img([^>]*?)src="([^"]+)"/g)].map(
    (match) => match[2],
  );
  let result = html;
  for (const src of new Set(sources)) {
    const localSrc = await localizeNotionImage(decodeEntities(src));
    result = result.replaceAll(`src="${src}"`, `src="${localSrc}"`);
  }
  return result;
};

// Replica en build el post-procesado que antes se hacía en el cliente
export const preparePostHtml = async (html: string) => {
  const fixed = fixMarkdownUrls(unwrapEmbedCodeBlocks(html))
    .replace(
      /<blockquote class="twitter-tweet"/g,
      '<blockquote class="twitter-tweet" data-align="center"',
    )
    .replace(/<table>/g, '<div class="table-wrapper"><table>')
    .replace(/<\/table>/g, "</table></div>");

  return localizeContentImages(fixed);
};
