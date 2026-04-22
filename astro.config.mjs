import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/serverless';
import tailwind from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://pedroanze.com',
  // hybrid: páginas estáticas por defecto, pero permite rutas SSR con prerender = false
  output: 'hybrid',
  adapter: vercel(),
  integrations: [
    sitemap({
      filter: (page) => 
        !page.includes('/api/') && 
        !page.includes('/template/') && 
        !page.includes('/plantilla/') &&
        !page.includes('/post-mortem') &&
        !page.includes('/cv/') &&
        page.replace(/\/$/, '') !== 'https://pedroanze.com/meet',
      customPages: [
        'https://pedroanze.com/es/',
        'https://pedroanze.com/en/',
        'https://pedroanze.com/es/about/',
        'https://pedroanze.com/en/about/',
        'https://pedroanze.com/es/blog/',
        'https://pedroanze.com/en/blog/',
        'https://pedroanze.com/es/experience/',
        'https://pedroanze.com/en/experience/',
        'https://pedroanze.com/es/projects/',
        'https://pedroanze.com/en/projects/',
      ],
    }),
  ],
  vite: {
    plugins: [tailwind()],
  },
});

