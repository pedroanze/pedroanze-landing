# AGENTS.md

Personal portfolio + blog (Astro 4, TypeScript, Tailwind v4, Notion CMS, Vercel serverless).

## Commands

- `npm install` — required deps (uses `package-lock.json`; Node 20.x per `engines`)
- `npm run dev` — dev server at http://localhost:4321
- `npm run build` — production build into `dist/`. Does **not** typecheck (no `@astrojs/check` installed).
- `npm run lint` — ESLint (TS + Astro). `src/` has 14 pre-existing errors; lint only the files you touch: `npx eslint <file>`.
- `npm run format` — Prettier (astro + tailwind class sorting). A PostToolUse hook in `.claude/settings.json` already runs it on every edited file.
- No test or typecheck script exists. Don't invent them.

## Required env vars (`.env`)

- `NOTION_TOKEN`, `NOTION_DATABASE_ID`, `PUBLIC_MIXPANEL_TOKEN`
- Without `NOTION_DATABASE_ID`, `getPosts()` silently returns `[]` (see `src/lib/notion.ts:21`).

## Architecture quirks worth knowing

- **Hybrid output** (`astro.config.mjs`): pages prerender by default; API routes opt out with `export const prerender = false`. Don't omit it on Notion-backed endpoints — Notion returns ~1h-expiring signed URLs that must be fetched live (see `src/pages/api/posts/[slug].json.ts:4`).
- **Blog post pattern**: `src/pages/[lang]/blog/[slug].astro` uses `getStaticPaths` only to generate routes at build time; content is hydrated client-side by fetching `/api/posts/[slug].json` (SSR). Mirror this split for any new Notion-driven route.
- New Notion posts need a manual Vercel redeploy before `/[lang]/blog/[slug]` exists (routes come from `getStaticPaths`). Post `<title>`/description are baked at build from Notion (`Description` property, else first paragraph via `getPostDescription`); `og:image` stays generic because Notion image URLs expire. Both are accepted tradeoffs — don't "fix" them unprompted.
- Notion slug must match `^[a-z0-9]+(?:-[a-z0-9]+)*$` or `getPostBySlug` returns null (`src/lib/notion.ts:73`).
- **i18n**: langs hardcoded as `en`/`es` in `src/i18n/ui.ts`. Path is `/[lang]/...`; there is no page for `/`: `vercel.json` 308-redirects it to `/es/` (so `/` 404s in `npm run dev`). Internal links always end in `/` (Vercel `trailingSlash: true`); don't also set Astro `trailingSlash: 'always'` — the Vercel adapter flags that combo as a redirect loop and forces `'ignore'`. `defaultLang = "en"`.
- All UI strings live in `src/i18n/ui.ts` (entries contain raw HTML + Tailwind classes — not plain strings). Don't add hardcoded copy.
- **Sitemap**: `astro.config.mjs` `filter` excludes `/api/`, `/template/`, `/plantilla/`, `/post-mortem`, `/cv/`, `/meet`. New utility/redirect routes must be added to both the filter and `customPages`.

## Style constraints

- `tsconfig.json`: `strict`, `noUnusedLocals`, `noUnusedParameters` — not enforced by `astro build`; ESLint (`no-unused-vars`, `no-explicit-any`) catches them. Avoid `any`.
- Path alias `@/*` → `./src/*` available.
- Tailwind v4 is wired via `@tailwindcss/vite` (not PostCSS). Custom theme tokens are defined in `src/styles/global.css` under `@theme` (e.g. `light-bg`, `light-text`, `gray-dim`, `gray-ultra-dim`). Use them as `text-gray-dim`, not arbitrary hex.
- Read `DESIGN.md` before any visual/UI change (palette, General Sans + JetBrains Mono, component rules). Audience/positioning context is in `PRODUCT.md`; `DESIGN.slides.md` is the off-web variant for decks.
- Dark mode is class-based (`.dark`) toggled by an inline script in `src/layouts/Layout.astro` and persisted to `localStorage("theme")`. Don't rely on `prefers-color-scheme` alone.

## Deploy (Vercel)

- Adapter: `@astrojs/vercel/serverless`.
- `vercel.json`: `cleanUrls: true`, `trailingSlash: true`, `/` → `/es/` permanent redirect.
- `www.pedroanze.com` → apex 308 is configured in Vercel dashboard (Settings → Domains), not in `vercel.json` — domain-level redirects run first.
- Per `VERCEL_CONFIG.md`: the Vercel project **Root Directory must be empty or `.`** (not `dist`); output dir is `dist`, build cmd `npm run build`.
- `.vercelignore` excludes `node_modules`, `.astro`, `.git`, `.vercel`.

## Conventions to preserve

- Small, single-purpose `.astro` components.
- Structured low-cardinality logging if adding integrations (e.g. `logger.error({ id }, 'Mensaje')`).
- Spanish is the primary author language; comments and copy can be in either es/en.

## Writing style

- **Skill de redacción**: `.claude/skills/pedro-writing-style/SKILL.md` — asistente interactivo para crear y validar contenido. Se invoca automáticamente o vía `/pedro-writing-style` antes de redactar cualquier blog post, sección de landing o contenido público.
- Puntos clave rápidos: "Yo ocupo" (no "uso"), Spanglish técnico natural, apertura anecdótica, subtítulos creativos, cierre con pregunta/CTA, párrafos cortos, kaomojis (o/, \\o/, ^^).
