import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel/serverless";
import tailwind from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://pedroanze.com",
  // hybrid: páginas estáticas por defecto, pero permite rutas SSR con prerender = false
  output: "hybrid",
  adapter: vercel({
    runtime: "nodejs20.x",
  }),
  integrations: [
    sitemap({
      filter: (page) =>
        page !== "https://pedroanze.com/" &&
        !page.includes("/api/") &&
        !page.includes("/template/") &&
        !page.includes("/plantilla/") &&
        !page.startsWith("https://pedroanze.com/post-mortem") &&
        // Los posts solo existen en español: la versión /en/ no se indexa aparte
        !/\/en\/blog\/.+/.test(page) &&
        !page.includes("/cv/") &&
        !page.includes("/talks/") &&
        !page.includes("/birthday-24") &&
        !page.startsWith("https://pedroanze.com/p/") &&
        page.replace(/\/$/, "") !== "https://pedroanze.com/meet",
      customPages: [
        "https://pedroanze.com/es/",
        "https://pedroanze.com/en/",
        "https://pedroanze.com/es/about/",
        "https://pedroanze.com/en/about/",
        "https://pedroanze.com/es/blog/",
        "https://pedroanze.com/en/blog/",
        "https://pedroanze.com/es/experience/",
        "https://pedroanze.com/en/experience/",
      ],
    }),
  ],
  // Imágenes subidas a Notion: se descargan en build (sus URLs firmadas expiran en ~1h)
  image: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "prod-files-secure.s3.us-west-2.amazonaws.com",
      },
    ],
  },
  vite: {
    plugins: [tailwind()],
  },
});
