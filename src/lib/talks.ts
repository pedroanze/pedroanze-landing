import fs from "node:fs";
import path from "node:path";

// Cada charla es una carpeta en public/talks/<slug>/ con sus archivos
// (pdf, pptx, html) y assets. Se lee en build; los archivos los sirve Vercel tal cual.
const TALKS_DIR = path.join(process.cwd(), "public", "talks");
const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const FORMATS = ["html", "pdf", "pptx"] as const;
// Metadata opcional dentro de cada carpeta
const META_FILE = "talk.json";
const COVER_FILE = "cover.jpg";

export type TalkFormat = (typeof FORMATS)[number];

export interface TalkFile {
  name: string;
  format: TalkFormat;
  url: string;
  size: number;
}

export interface Talk {
  slug: string;
  title: string;
  event?: string;
  date?: string;
  description?: string;
  // Portada para compartir (og:image), generada con `npm run talks:covers`
  cover?: string;
  files: TalkFile[];
}

interface TalkMeta {
  title?: string;
  event?: string;
  date?: string;
  description?: string;
}

const humanize = (slug: string) =>
  slug.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());

const readMeta = (dir: string): TalkMeta => {
  const metaPath = path.join(dir, META_FILE);
  if (!fs.existsSync(metaPath)) return {};
  return JSON.parse(fs.readFileSync(metaPath, "utf-8")) as TalkMeta;
};

const getFormat = (name: string) => {
  const ext = path.extname(name).slice(1).toLowerCase();
  return FORMATS.find((format) => format === ext);
};

const readTalk = (slug: string): Talk => {
  const dir = path.join(TALKS_DIR, slug);

  if (!SLUG_REGEX.test(slug)) {
    throw new Error(
      `Carpeta de charla "${slug}" inválida: usa minúsculas, números y guiones`,
    );
  }
  // Un index.html en la carpeta pisaría la página /talks/<slug>/
  if (fs.existsSync(path.join(dir, "index.html"))) {
    throw new Error(
      `public/talks/${slug}/index.html choca con la página de la charla: renómbralo`,
    );
  }

  const files = fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry): TalkFile[] => {
      // Deck HTML con assets relativos: va en su propia carpeta como index.html,
      // así "assets/..." resuelve dentro de esa carpeta sin tocar el HTML.
      // Se enlaza a index.html explícito porque `astro dev` no sirve el index
      // de una carpeta de public/; en Vercel, cleanUrls lo redirige a ".../".
      if (entry.isDirectory()) {
        const deckPath = path.join(dir, entry.name, "index.html");
        if (!fs.existsSync(deckPath)) return [];
        return [
          {
            name: entry.name,
            format: "html",
            url: `/talks/${slug}/${encodeURIComponent(entry.name)}/index.html`,
            size: fs.statSync(deckPath).size,
          },
        ];
      }
      if (!entry.isFile()) return [];
      const format = getFormat(entry.name);
      if (!format) return [];
      return [
        {
          name: entry.name,
          format,
          url: `/talks/${slug}/${encodeURIComponent(entry.name)}`,
          size: fs.statSync(path.join(dir, entry.name)).size,
        },
      ];
    })
    .sort((a, b) => FORMATS.indexOf(a.format) - FORMATS.indexOf(b.format));

  const meta = readMeta(dir);
  const cover = fs.existsSync(path.join(dir, COVER_FILE))
    ? `/talks/${slug}/${COVER_FILE}`
    : undefined;
  return { slug, ...meta, title: meta.title || humanize(slug), cover, files };
};

export const getTalks = (): Talk[] => {
  if (!fs.existsSync(TALKS_DIR)) return [];

  return fs
    .readdirSync(TALKS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => readTalk(entry.name))
    .sort(
      (a, b) =>
        (b.date || "").localeCompare(a.date || "") ||
        a.slug.localeCompare(b.slug),
    );
};

// Fechas en talk.json como YYYY-MM-DD
export const formatTalkDate = (date: string) => {
  const [year, month, day] = date.split("-").map(Number);
  if (!year || !month || !day) return date;
  return new Date(year, month - 1, day).toLocaleDateString("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};
