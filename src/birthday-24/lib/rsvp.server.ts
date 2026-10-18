import { Client } from "@notionhq/client";
import type {
  CreatePageParameters,
  UpdatePageParameters,
} from "@notionhq/client/build/src/api-endpoints";

const notion = new Client({
  auth: import.meta.env.NOTION_RSVP_TOKEN ?? import.meta.env.NOTION_TOKEN,
  timeoutMs: 8000,
});
const DATABASE_ID = import.meta.env.NOTION_RSVP_DATABASE_ID;
const rt = (content: string) => (content ? [{ text: { content } }] : []);

// Nombre normalizado para el upsert: sin tildes, en minúsculas, solo letras/números
export const toKey = (name: string) =>
  name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

export const upsertRsvp = async ({
  name,
  plusOne,
  song,
}: {
  name: string;
  plusOne: boolean;
  song: string;
}) => {
  if (!DATABASE_ID) throw new Error("NOTION_RSVP_DATABASE_ID missing");
  const key = toKey(name);
  const { results } = await notion.databases.query({
    database_id: DATABASE_ID,
    filter: { property: "Clave", rich_text: { equals: key } },
    page_size: 1,
  });
  const updateProps: UpdatePageParameters["properties"] = {
    Nombre: { title: rt(name) },
    "+1": { checkbox: plusOne },
    ...(song ? { Canción: { rich_text: rt(song) } } : {}), // una canción vacía no borra la anterior
  };
  if (results[0]) {
    await notion.pages.update({
      page_id: results[0].id,
      properties: updateProps,
    });
    return { updated: true };
  }
  const createProps: CreatePageParameters["properties"] = {
    Nombre: { title: rt(name) },
    "+1": { checkbox: plusOne },
    Clave: { rich_text: rt(key) },
    ...(song ? { Canción: { rich_text: rt(song) } } : {}),
  };
  await notion.pages.create({
    parent: { database_id: DATABASE_ID },
    properties: createProps,
  });
  return { updated: false };
};
