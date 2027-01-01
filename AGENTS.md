# AGENTS.md

Personal portfolio + blog (Astro 4, TypeScript, Tailwind v4, Notion CMS, Vercel serverless).

## Commands

- `npm install` — required deps (uses `package-lock.json`; Node 24.x per `engines`)
- `npm run dev` — dev server at http://localhost:4321
- `npm run build` — production build into `dist/`. Does **not** typecheck (no `@astrojs/check` installed).
- `npm run lint` — ESLint (TS + Astro). `src/` has 14 pre-existing errors; lint only the files you touch: `npx eslint <file>`.
- `npm run format` — Prettier (astro + tailwind class sorting). A PostToolUse hook in `.claude/settings.json` already runs it on every edited file.
- No test or typecheck script exists. Don't invent them.

## Required env vars (`.env`)

- `NOTION_TOKEN`, `NOTION_DATABASE_ID`, `PUBLIC_MIXPANEL_TOKEN`
- Without `NOTION_DATABASE_ID`, `getPosts()` silently returns `[]` (see `src/lib/notion.ts:21`).

## Architecture quirks worth knowing

- **Hybrid output** (`astro.config.mjs`): pages prerender by default; API routes opt out with `export const prerender = false` (e.g. `src/pages/api/posts.json.ts`, no longer used by the blog index).
- **Blog index**: `src/pages/[lang]/blog.astro` also renders every post link at build time; its JavaScript only filters by tag. Don't move the list back to a client fetch: `/api/` is blocked in `robots.txt`, so crawlers saw an empty page.
- **Posts exist only in Spanish**: `/en/blog/<slug>/` shows the same text, so `SEO.astro` points its canonical to `/es/`, omits hreflang, and the sitemap `filter` skips it. If posts get translated, undo the three together.
- **Blog post pattern**: `src/pages/[lang]/blog/[slug].astro` renders the full post (title, date, body, latest posts) at build time from Notion — no client fetch, so Googlebot sees the content (client-side hydration caused "Soft 404"s because `robots.txt` blocks `/api/`). Notion-uploaded images have ~1h-expiring signed URLs, so `src/lib/post-html.ts` downloads them at build via `getImage()` into `/_astro/` (host allowed in `image.remotePatterns`). Any new host that serves expiring URLs must be added to both.
- Any Notion change (new post or edit to an existing one) needs a Vercel redeploy to go live. Posts share one `og:image` (`/og/blog-es.jpg`). Both are accepted tradeoffs — don't "fix" them unprompted.
- Notion slug must match `^[a-z0-9]+(?:-[a-z0-9]+)*$` or `getPostBySlug` returns null (`src/lib/notion.ts:73`).
- **i18n**: langs hardcoded as `en`/`es` in `src/i18n/ui.ts`. Path is `/[lang]/...`; there is no page for `/`: `vercel.json` 308-redirects it to `/es/` (so `/` 404s in `npm run dev`). Internal links always end in `/` (Vercel `trailingSlash: true`); don't also set Astro `trailingSlash: 'always'` — the Vercel adapter flags that combo as a redirect loop and forces `'ignore'`. `defaultLang = "en"`.
- All UI strings live in `src/i18n/ui.ts` (entries contain raw HTML + Tailwind classes — not plain strings). Don't add hardcoded copy.
- **Sitemap**: `astro.config.mjs` `filter` excludes `/api/`, `/template/`, `/plantilla/`, the root `/post-mortem/` redirect (not the blog post with that slug), `/en/blog/<slug>/`, `/cv/`, `/meet`, `/talks/`. New utility/redirect routes must be added to both the filter and `customPages`.
- **Share banners** (`public/og/*.jpg`, 1200×630): one illustrated banner per page, drawn in `scripts/og-banners.mjs` with the same thin lines as `Waves.astro` (home uses the real photo from `src/assets/pedro-anze.png`). Small text, dense waves behind, and only two stroke widths (`EDGE`, `DETAIL`). After changing a title, subtitle or the portrait, run `npm run og [name]` (needs local Chrome) and commit the JPG. A new page needs its banner there and the `image` prop in its `Layout`; without it, `SEO.astro` falls back to `/og/home.jpg`.
- **Talks** (`/talks/`, noindex via `vercel.json` `X-Robots-Tag`): each talk is a folder `public/talks/<slug>/` with `talk.json` (title, event, date, description) plus its files; `src/lib/talks.ts` reads them at build. An HTML deck lives in its own subfolder as `index.html` so relative `assets/` resolve. After adding a talk or changing a deck's first slide, run `npm run talks:covers` (needs local Chrome): it writes `public/talks/<slug>/cover.jpg` (1200×630, used as the talk page's `og:image`) and the OG tags in the deck's `<head>`. Commit the covers; Vercel can't generate them.
- **Client proposals** (`/p/<client>/`, e.g. `/p/felix-ai/`): one landing per client (scope, phases, pricing). Not part of the portfolio: own folder `src/proposals/<client>/` with its **own** `PRODUCT.md`, `DESIGN.md`, `content.ts` (all copy/prices) and Tailwind entry with client-prefixed tokens (`fx-` for Felix AI); no `Layout.astro`/`global.css`/`ui.ts`/Mixpanel; one language per proposal. Unlisted, not private: the `/p/` prefix is noindex via `vercel.json` header + sitemap `filter`, not `robots.txt` (WhatsApp preview). Rule for every proposal: share preview via `src/proposals/ShareMeta.astro` in the `<head>` (noindex + OG + Twitter) and a banner `src/proposals/<client>/og.html` rendered with `npm run proposals:og <client>` to `public/p/<client>/og.jpg` (needs local Chrome; commit the JPG). Never put prices in `meta.description` or the banner. How to add one: `src/proposals/README.md`.
- **Birthday 24** (`/birthday-24/`, temporary, delete after 2026-11-02): a separate one-off product (Pedro's birthday invite + RSVP), not part of the professional site. Everything lives in `src/birthday-24/` with its **own** `PRODUCT.md` (impeccable context via `--target src/birthday-24/`), `EVENTO.md` (event facts), `SPEC.md` (implementation spec) and, later, `DESIGN.md`. Read those before touching it. Deliberate exceptions: Spanish-only, copy in `src/birthday-24/lib/content.ts` (not `ui.ts`), no `Layout.astro`/`global.css`/Mixpanel, own Tailwind entry. The exact location is public since 18-oct (Pedro's decision): the page reads it from `lib/content.ts`; `*.server.ts` files there (e.g. `venue.server.ts`, API-only) must only be imported by `src/pages/api/birthday-24/rsvp.json.ts`, never by pages/components. Writes RSVPs to a separate Notion DB via `NOTION_RSVP_DATABASE_ID` (optional `NOTION_RSVP_TOKEN`, falls back to `NOTION_TOKEN`). Noindex: excluded in the sitemap `filter` and via `X-Robots-Tag` in `vercel.json`, but **not** in `robots.txt` (WhatsApp must read the preview).

## Style constraints

- `tsconfig.json`: `strict`, `noUnusedLocals`, `noUnusedParameters` — not enforced by `astro build`; ESLint (`no-unused-vars`, `no-explicit-any`) catches them. Avoid `any`.
- Path alias `@/*` → `./src/*` available.
- Tailwind v4 is wired via `@tailwindcss/vite` (not PostCSS). Custom theme tokens are defined in `src/styles/global.css` under `@theme` (e.g. `light-bg`, `light-text`, `gray-dim`, `gray-ultra-dim`). Use them as `text-gray-dim`, not arbitrary hex.
- Read `DESIGN.md` before any visual/UI change (palette, General Sans + JetBrains Mono, component rules). Audience/positioning context is in `PRODUCT.md`; `DESIGN.slides.md` is the off-web variant for decks.
- Dark mode is class-based (`.dark`) toggled by an inline script in `src/layouts/Layout.astro` and persisted to `localStorage("theme")`. Don't rely on `prefers-color-scheme` alone.

## Deploy (Vercel)

- Adapter: `@astrojs/vercel/serverless` 7.x, which only knows Node 18/20 and would emit a retired `nodejs18.x` runtime; `npm run build` runs `scripts/fix-vercel-runtime.mjs` to rewrite it to `nodejs24.x`. Keep it in sync with `engines`.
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
