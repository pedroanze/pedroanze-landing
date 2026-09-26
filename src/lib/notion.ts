import { Client } from "@notionhq/client";
import { NotionToMarkdown } from "notion-to-md";
import { marked } from "marked";

const notion = new Client({ auth: import.meta.env.NOTION_TOKEN });
const n2m = new NotionToMarkdown({ notionClient: notion });

const DATABASE_ID = import.meta.env.NOTION_DATABASE_ID;

export interface Post {
  id: string;
  title: string;
  slug: string;
  date: string;
  tags: string[];
  status: string;
  description?: string;
  bannerImage?: string;
}

export const getPosts = async (): Promise<Post[]> => {
  if (!DATABASE_ID) {
    console.error("NOTION_DATABASE_ID is not defined in .env");
    return [];
  }

  try {
    const response = await notion.databases.query({
      database_id: DATABASE_ID,
      filter: {
        property: "Status",
        select: {
          equals: "Active",
        },
      },
      sorts: [
        {
          property: "PublicationDate",
          direction: "descending",
        },
      ],
    });

    return response.results.map((page: any) => ({
      id: page.id,
      title: page.properties.Title?.title[0]?.plain_text || "Untitled",
      slug: page.properties.Slug?.rich_text[0]?.plain_text || "",
      date: page.properties.PublicationDate?.date?.start || "",
      tags:
        page.properties.Tags?.multi_select.map(
          (t: { name: string }) => t.name,
        ) || [],
      status: page.properties.Status?.select?.name || "Inactive",
      description:
        page.properties.Description?.rich_text
          ?.map((t: { plain_text: string }) => t.plain_text)
          .join("") || "",
      bannerImage:
        page.properties.BannerImage?.url ||
        page.properties.BannerImage?.rich_text?.[0]?.plain_text ||
        page.properties.BannerImage?.rich_text?.[0]?.href ||
        page.properties.BannerImage?.files?.[0]?.file?.url ||
        page.properties.BannerImage?.files?.[0]?.external?.url ||
        page.cover?.file?.url ||
        page.cover?.external?.url ||
        "",
    }));
  } catch (error) {
    console.error("Error fetching posts from Notion:", error);
    return [];
  }
};

const MAX_DESCRIPTION_LENGTH = 155;

const truncateAtWord = (text: string, max: number) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
};

// Meta description del post: propiedad "Description" de Notion si existe,
// si no, el primer párrafo del contenido. Solo para build (hace un request extra).
export const getPostDescription = async (post: Post): Promise<string> => {
  if (post.description)
    return truncateAtWord(post.description, MAX_DESCRIPTION_LENGTH);

  try {
    const { results } = await notion.blocks.children.list({
      block_id: post.id,
      page_size: 10,
    });
    const firstParagraph = results
      .map((block) =>
        "type" in block && block.type === "paragraph"
          ? block.paragraph.rich_text.map((t) => t.plain_text).join("")
          : "",
      )
      .map((text) => text.replace(/\s+/g, " ").trim())
      .find((text) => text && !text.startsWith("<"));

    return firstParagraph
      ? truncateAtWord(firstParagraph, MAX_DESCRIPTION_LENGTH)
      : "";
  } catch (error) {
    console.error(
      { id: post.id, error },
      "Error obteniendo la descripción del post",
    );
    return "";
  }
};

export const getPostBySlug = async (slug: string) => {
  if (!DATABASE_ID) return null;

  // Validar formato de slug para evitar valores malformados en la query
  const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  if (!slugRegex.test(slug)) {
    console.error({ slug }, "Slug con formato inválido recibido");
    return null;
  }

  try {
    const response = await notion.databases.query({
      database_id: DATABASE_ID,
      filter: {
        property: "Slug",
        rich_text: {
          equals: slug,
        },
      },
    });

    if (response.results.length === 0) return null;

    const page = response.results[0] as any;
    const mdblocks = await n2m.pageToMarkdown(page.id);
    const mdString = n2m.toMarkdownString(mdblocks);
    const htmlContent = await marked(mdString.parent);

    return {
      metadata: {
        id: page.id,
        title: page.properties.Title?.title[0]?.plain_text || "Untitled",
        date: page.properties.PublicationDate?.date?.start || "",
        tags: page.properties.Tags?.multi_select.map((t: any) => t.name) || [],
        author:
          page.properties.Author?.rich_text?.[0]?.plain_text ||
          page.properties.Author?.people?.[0]?.name ||
          page.properties.CreatedBy?.created_by?.name ||
          "Pedro Anze",
        authorImage:
          page.properties.Author?.people?.[0]?.avatar_url ||
          page.properties.CreatedBy?.created_by?.avatar_url ||
          "",
        bannerImage:
          page.properties.BannerImage?.url ||
          page.properties.BannerImage?.rich_text?.[0]?.plain_text ||
          page.properties.BannerImage?.rich_text?.[0]?.href ||
          page.properties.BannerImage?.files?.[0]?.file?.url ||
          page.properties.BannerImage?.files?.[0]?.external?.url ||
          page.cover?.file?.url ||
          page.cover?.external?.url ||
          "",
      },
      content: htmlContent,
    };
  } catch (error) {
    console.error(`Error fetching post with slug ${slug}:`, error);
    return null;
  }
};
