import type { APIRoute } from "astro";
import { getPosts } from "../../lib/notion";

// SSR: no prerenderizar para que el listado refleje siempre el estado actual de Notion
export const prerender = false;

export const GET: APIRoute = async () => {
  try {
    const posts = await getPosts();
    return new Response(JSON.stringify(posts), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to fetch posts" }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
};
