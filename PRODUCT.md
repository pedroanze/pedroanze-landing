# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary audience is mixed and none dominates: recruiters/hiring stakeholders evaluating Pedro for technical leadership roles, potential collaborators or clients looking for consulting/mentorship (booked via `/meet`), and readers following his writing on engineering, leadership, and community (blog, `/links`). Pedro is not actively job-searching right now — he's currently occupied (leading SaaS development at Uplabs AI) — so the site functions as a continuous professional showcase, not an urgent job-hunt tool.

## Product Purpose

A bilingual (es/en) personal portfolio + blog for Pedro Anze, a software engineer and community leader. It exists to be the durable, canonical presence recruiters, collaborators, and readers land on — proving technical depth, leadership track record, and public voice in one place, without needing a single dominant call-to-action.

## Positioning

Pedro's differentiator, in his own words: **"liderazgo tech, gestión de equipos, comunidad y AI-native. Alguien con ganas de crear."** Concretely, that's the combination of hands-on technical leadership (scaled Favorcito to 50k+ users, LATAM expansion, led a 10-dev team as CTO), active community organizing (GDG Tarija organizer, talks/workshops across Bolivia), and current AI-native product work (leading SaaS development at Uplabs AI, building AI employees for corporates) — not just one of those alone.

## Operating Context

- Blog content is authored and published in Notion (headless CMS), not in the repo. See [[pedro-writing-style]] skill for the voice/format used when drafting new posts, experience entries, projects, or about sections.
- `/cv` serves a static resume (es/en) for recruiters.
- `/meet` redirects to a Google Calendar booking link for 30-min calls (projects, mentorship, tech).
- `/links` is a link-in-bio style page (social links + latest 3 blog posts), used for social/Instagram-style traffic.
- `/birthday-24/` is **not** part of this product: a temporary, Spanish-only birthday invite with its own `src/birthday-24/PRODUCT.md`. The bilingual-parity and copy-in-`ui.ts` rules here don't apply to it.
- Publishing or editing a blog post in Notion does **not** go live automatically — post pages (routes and content) are statically generated at build time, so any Notion change needs a manual Vercel redeploy. This is a known, accepted tradeoff (confirmed with Pedro), not a bug to silently fix.

## Capabilities and Constraints

- Bilingual by design: every page/route lives under `/[lang]/` (es/en), with `src/i18n/ui.ts` as the single source of UI copy — no hardcoded strings elsewhere.
- Individual post pages are fully rendered at build time (content in the HTML, so Google can index them); the blog listing is rendered at build time too, and its JavaScript only filters by tag. Each post's `<title>` and meta/OG description are generated at build time from Notion, but the OG image stays the generic site one (Notion image URLs expire), so social previews show the post's title/description with the default image. Confirmed as an accepted tradeoff for now.
- Notion is the source of truth for post content; slugs must match `^[a-z0-9]+(?:-[a-z0-9]+)*$`.
- Mixpanel analytics run site-wide with autocapture at 100% and session recording at 20% (recently reduced from 100% — tracking-focused, session replay is a lighter sample, not the priority).
- Dark mode is class-based, toggled via inline script, persisted to `localStorage`.

## Brand Commitments

- Name: **Pedro Anze**. Tagline used across surfaces: "AI-native Software Engineer | Community Leader."
- Portrait: original line drawing of Pedro (wayfarer glasses, side-swept hair, hoodie). Its strokes live in `src/assets/portrait.json`, drawn by `src/components/Loader.astro` and, exported, as `public/og/*.jpg` (share banners, one per page) and `public/pedro-anze.png` (JSON-LD Person). The favicon uses the reduced mark: hair and glasses only.
- Voice for written content (blog, experience, about) follows the dedicated `pedro-writing-style` skill: Spanish-primary with natural technical Spanglish, "Yo ocupo" (never "uso"), narrative/anecdotal openings, kaomojis (o/, \o/, ^^), never corporate jargon.
- Social presence: LinkedIn (`/in/pedroanze`), GitHub (`pedroanze`), Instagram (`pedroanze_`).

## Evidence on Hand

- Real, current bio copy in `src/i18n/ui.ts` (`site.bio.*`, `about.*`, `experience.items`) — concrete facts: CTO & co-founder at Favorcito (scaled to 50k+ users, LATAM/Peru expansion, led team of up to 10 devs), current role leading SaaS dev at Uplabs AI, ICPC competitive programming background (South America Regional Finals, representing Tarija), GDG Tarija organizer.
- `/projects` page existed as a "Coming soon" placeholder and was removed (not currently a priority; no project case studies exist yet to show).
- No testimonials, press, or case-study evidence exists in the repo — do not fabricate any.

## Product Principles

1. **No single dominant CTA.** The site deliberately serves three audiences (recruiters, collaborators, readers) at once — don't force a single funnel or hero CTA that crowds out the others.
2. **Notion is content truth, code is presentation.** Never hardcode blog content in the repo; never bypass the `pedro-writing-style` voice guide when generating new copy for `ui.ts` or Notion.
3. **Bilingual parity is non-negotiable.** Any new copy, section, or page ships in both `es` and `en` before it's considered done.
4. **Known tradeoffs stay known tradeoffs.** The manual-redeploy-for-new-posts behavior and the generic OG image on posts are accepted for now — don't "fix" them unprompted; revisit only if Pedro raises it again.
5. **Leadership + builder + community, always together.** Any new positioning copy should reflect the combination (tech leadership, team management, community, AI-native building) rather than defaulting to a generic "software engineer" framing.
