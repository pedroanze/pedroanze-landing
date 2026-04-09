import type { APIRoute } from "astro";
import { getPostBySlug } from "../../../lib/notion";

// SSR: no prerenderizar — Notion devuelve URLs firmadas que expiran en ~1 hora.
// Con prerender = false, cada request obtiene URLs frescas directamente de la API.
export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const { slug } = params;

  if (!slug) {
    return new Response(JSON.stringify({ error: "No slug provided" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const post = await getPostBySlug(slug);

    if (!post) {
      return new Response(JSON.stringify({ error: "Post not found" }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify(post), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        // Permite que Vercel cachee la respuesta 60s en el edge,
        // pero revalida en background para mantener el contenido fresco
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to fetch post" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};
