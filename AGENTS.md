# AGENTS.md

Personal portfolio + blog (Astro 4, TypeScript, Tailwind v4, Notion CMS, Vercel serverless).

## Commands

- `npm install` — required deps (uses `package-lock.json`; Node 20.x per `engines`)
- `npm run dev` — dev server at http://localhost:4321
- `npm run build` — production build into `dist/`. This is the only verification step: no lint, no typecheck, no test script exists. Don't invent them.

## Required env vars (`.env`)

- `NOTION_TOKEN`, `NOTION_DATABASE_ID`, `PUBLIC_MIXPANEL_TOKEN`
- Without `NOTION_DATABASE_ID`, `getPosts()` silently returns `[]` (see `src/lib/notion.ts:21`).

## Architecture quirks worth knowing

- **Hybrid output** (`astro.config.mjs`): pages prerender by default; API routes opt out with `export const prerender = false`. Don't omit it on Notion-backed endpoints — Notion returns ~1h-expiring signed URLs that must be fetched live (see `src/pages/api/posts/[slug].json.ts:4`).
- **Blog post pattern**: `src/pages/[lang]/blog/[slug].astro` uses `getStaticPaths` only to generate routes at build time; content is hydrated client-side by fetching `/api/posts/[slug].json` (SSR). Mirror this split for any new Notion-driven route.
- Notion slug must match `^[a-z0-9]+(?:-[a-z0-9]+)*$` or `getPostBySlug` returns null (`src/lib/notion.ts:73`).
- **i18n**: langs hardcoded as `en`/`es` in `src/i18n/ui.ts`. Path is `/[lang]/...`; `src/pages/index.astro` is a pure client-side language redirect to `/es/` or `/en/`. `defaultLang = "en"`.
- All UI strings live in `src/i18n/ui.ts` (entries contain raw HTML + Tailwind classes — not plain strings). Don't add hardcoded copy.
- **Sitemap**: `astro.config.mjs` `filter` excludes `/api/`, `/template/`, `/plantilla/`, `/post-mortem`, `/cv/`, `/meet`. New utility/redirect routes must be added to both the filter and `customPages`.

## Style constraints

- `tsconfig.json`: `strict`, `noUnusedLocals`, `noUnusedParameters` — these fail the build. Avoid `any` (per `README.md`).
- Path alias `@/*` → `./src/*` available.
- Tailwind v4 is wired via `@tailwindcss/vite` (not PostCSS). Custom theme tokens are defined in `src/styles/global.css` under `@theme` (e.g. `light-bg`, `light-text`, `gray-dim`, `gray-ultra-dim`). Use them as `text-gray-dim`, not arbitrary hex.
- Dark mode is class-based (`.dark`) toggled by an inline script in `src/layouts/Layout.astro` and persisted to `localStorage("theme")`. Don't rely on `prefers-color-scheme` alone.

## Deploy (Vercel)

- Adapter: `@astrojs/vercel/serverless`.
- `vercel.json`: `cleanUrls: true`, `trailingSlash: true`, `www.pedroanze.com` → apex permanent redirect.
- Per `VERCEL_CONFIG.md`: the Vercel project **Root Directory must be empty or `.`** (not `dist`); output dir is `dist`, build cmd `npm run build`.
- `.vercelignore` excludes `node_modules`, `.astro`, `.git`, `.vercel`.

## Conventions to preserve

- Small, single-purpose `.astro` components.
- Structured low-cardinality logging if adding integrations (e.g. `logger.error({ id }, 'Mensaje')`).
- Spanish is the primary author language; comments and copy can be in either es/en.

## Writing style

- **Skill de redacción**: `.claude/skills/pedro-writing-style/SKILL.md` — asistente interactivo para crear y validar contenido. Se invoca automáticamente o vía `/pedro-writing-style` antes de redactar cualquier blog post, sección de landing o contenido público.
- **Workflows incluidos**: Blog Post, Experiencia Profesional, Proyecto, Sección About, Award/Education
- **Uso**: Cuando el usuario diga "quiero armar un blog" o "quiero agregar experiencia", la skill guía paso a paso, valida información y asegura consistencia con el estilo de Pedro.
- Puntos clave rápidos: "Yo ocupo" (no "uso"), Spanglish técnico natural, apertura anecdótica, subtítulos creativos, cierre con pregunta/CTA, párrafos cortos, kaomojis (o/, \\o/, ^^).
