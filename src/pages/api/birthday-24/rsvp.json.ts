import type { APIRoute } from "astro";
import { isNotionClientError } from "@notionhq/client";
import { upsertRsvp } from "@/birthday-24/lib/rsvp.server";
import { venue } from "@/birthday-24/lib/venue.server";
import { event } from "@/birthday-24/lib/content";

export const prerender = false;

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });

// Quita caracteres de control, colapsa espacios y corta en max+1 para poder detectar "muy largo"
const clean = (v: unknown, max: number) =>
  typeof v === "string"
    ? v
        .replace(/[\u0000-\u001f\u007f]/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, max + 1)
    : "";

export const POST: APIRoute = async ({ request }) => {
  if (Date.now() > Date.parse(event.rsvpClosesAt))
    return json(410, { ok: false, error: "closed" });
  if (!request.headers.get("content-type")?.includes("application/json"))
    return json(415, { ok: false, error: "unsupported" });
  const raw = await request.text();
  if (raw.length > 2048) return json(413, { ok: false, error: "too_large" });

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return json(400, { ok: false, error: "bad_json" });
  }

  // Honeypot: OK falso, no se guarda nada y no se revela la ubicación
  if (clean(body.website, 200)) return json(200, { ok: true });

  const name = clean(body.name, 60);
  const song = clean(body.song, 120);
  if (name.length < 2 || name.length > 60)
    return json(400, { ok: false, error: "name" });
  if (song.length > 120) return json(400, { ok: false, error: "song" });
  if (typeof body.plusOne !== "boolean")
    return json(400, { ok: false, error: "plusOne" });

  try {
    const { updated } = await upsertRsvp({ name, plusOne: body.plusOne, song });
    return json(200, { ok: true, updated, venue });
  } catch (error) {
    const code = isNotionClientError(error) ? error.code : "unknown"; // nunca loguear nombres (PII)
    console.error(
      { code },
      "Birthday 24: no se pudo guardar el RSVP en Notion",
    );
    return json(502, { ok: false, error: "storage" });
  }
};
