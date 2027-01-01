---
name: Pedro Anze — Portfolio & Blog
description: A bilingual (es/en) engineer's working notebook — quiet, monochrome, and precise, with monospace metadata standing in for code comments.
colors:
  ink: "#111827"
  paper: "#faf9f6"
  ink-inverted: "#ededed"
  paper-inverted: "#121212"
  graphite: "#6b6b6b"
  graphite-inverted: "#888888"
  graphite-faint: "rgba(136, 136, 136, 0.4)"
  neutral-surface-light: "#f3f4f6"
  neutral-surface-dark: "#27272a"
  neutral-border-light: "#e5e7eb"
  neutral-border-dark: "#374151"
typography:
  body:
    fontFamily: "General Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "-0.011em"
  heading:
    fontFamily: "General Sans, system-ui, sans-serif"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.011em"
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    fontWeight: 500
    letterSpacing: "0.1em"
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  2xl: "64px"
components:
  button-icon:
    textColor: "{colors.graphite}"
    rounded: "{rounded.full}"
    padding: "8px"
  button-icon-hover:
    textColor: "{colors.ink}"
  chip-tag:
    backgroundColor: "{colors.neutral-surface-light}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.md}"
    padding: "2px 10px"
  chip-tag-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "6px 16px"
  card-image:
    backgroundColor: "{colors.neutral-surface-light}"
    rounded: "{rounded.xl}"
  label-comment:
    textColor: "{colors.graphite}"
    typography: "{typography.label}"
---

# Design System: Pedro Anze — Portfolio & Blog

## Overview

**Creative North Star: "The Working Notebook"**

This is not a "designed" portfolio in the marketing-site sense — it reads like a well-kept engineer's notebook: functional labels, honest structure, zero chrome for chrome's sake. The canvas is monochrome (near-black ink on warm off-white paper, inverted for dark mode), with no accent color anywhere. Contrast and hierarchy come from weight, spacing, and the black/white invert — never from hue.

The system is warm despite its restraint. It's not a cold, corporate minimalism — kaomojis appear in body copy (o/, \o/, ^^), image captions read like inline code comments (`// ICPC South America Regional Finals. Persistence > Luck.`), and interactive elements get small tactile touches (hover lift, subtle scale) rather than staying inert. The confirmed anti-reference is the corporate/stock portfolio: no stock photography, no polished corporate voice, no synergy-speak. Everything on the page is real — real photos, real numbers, real voice.

**Key Characteristics:**

- Monochrome-only palette; no primary/accent color exists or should be invented
- Monospace (JetBrains Mono) reserved for metadata: dates, tags-as-labels, section eyebrows, image captions
- Flat surfaces with subtle ring-borders instead of shadows; depth is rare and quiet
- Warm, personal tone under a restrained visual system — not sterile minimalism
- Tactile micro-interactions (hover lift/scale, opacity fades) signal life without adding visual noise

## Colors

Effectively grayscale — the entire system runs on two ink/paper pairs (light and dark mode) plus a mid-gray for secondary text and dividers. There is no primary or secondary accent; treat this as a deliberate, durable constraint, not a gap to fill.

### Primary

- **Graphite Ink** (`#111827` light-mode / `#ededed` dark-mode): the only "accent" the system has — pure text-color contrast via light/dark inversion. Used for headings, primary body text, and the filled state of active chips/buttons (`bg-ink text-paper` invert pattern, e.g. the selected blog tag filter).

### Neutral

- **Warm Bone Paper** (`#faf9f6` light-mode background) / **Near-Black Paper** (`#121212` dark-mode background): the page canvas. Warm and slightly off-white, never stark `#ffffff`.
- **Graphite Dim** (`#6b6b6b` light / `#888888` dark): secondary/muted text — dates, footer nav, disabled-feeling states. Each value keeps at least 4.5:1 contrast on its page canvas; don't lower it with opacity.
- **Graphite Faint** (`rgba(136,136,136,0.4)`): dividers and hairline borders (e.g. the footer's top border).
- **Paper Surface** (`#f3f4f6` light / `#27272a` dark): subtle fill for image placeholders, skeleton loaders, and tag chip backgrounds — one step off the page canvas, never a hard block.
- **Hairline Border** (`#e5e7eb` light / `#374151` dark): table borders, ring-outlines around framed images.

### Named Rules

**The No-Accent Rule.** This system has no primary/brand color. Every future component must express hierarchy through ink/paper contrast, weight, and spacing — never by introducing a new hue. If a future surface genuinely needs an accent (e.g. a status/error state), treat it as an explicit, scoped exception and document it here rather than letting it become a de facto brand color.

**Scoped exception: `/birthday-24/`.** The birthday invite route (`src/birthday-24/`) is outside this design system entirely: its own palette, accent, and fonts, documented in `src/birthday-24/DESIGN.md`. Nothing from it carries over to the professional site, and nothing here applies to it.

## Typography

**Body/Display Font:** General Sans (with `system-ui, sans-serif` fallback)
**Label/Mono Font:** JetBrains Mono (with `monospace` fallback)

**Character:** General Sans replaces Inter as the reading/heading face — same tightened tracking (`-0.011em`) for a crisp, engineered feel, but with warmer, more humanist letterforms (open apertures, less mechanical curves) that better carry the "warm despite minimalism" tone than Inter's stricter grid-drawn geometry. Deliberately chosen over Inter/Geist/Roboto-class defaults, which read as generic SaaS/AI-tool wallpaper rather than a specific person's voice. JetBrains Mono is never used for reading — only for metadata that behaves like annotation: dates, tags, section eyebrows, image captions written as code comments.

### Hierarchy

- **Heading** (500 weight, 18–30px, tight tracking `-0.011em`): section titles (`about.title`, article `<h1>`), always `font-medium tracking-tight`.
- **Body** (400 weight, 16px, line-height 1.5): the default reading size for bios, about copy, experience bullets.
- **Label** (500 weight, 11px, uppercase, `0.1em` tracking, mono): the signature "eyebrow" style (`.mono-small` in `global.css`) — used for section markers ("Experience", "Últimos Posts"), skill category names, and date/period stamps.

### Named Rules

**The No-Default-Face Rule.** General Sans was chosen specifically to avoid the Inter/Geist/Roboto-class "default AI product" look. Never fall back to a system default or an over-used product-UI face for body/heading text — if General Sans is ever unavailable, choose another humanist sans deliberately rather than reaching for the nearest installed font.

**The Comment Caption Rule.** Any featured image outside the blog gets a mono, muted caption prefixed with `// `, styled exactly like a source-code comment (e.g. `// Leading the dev team at Favorcito. 6 developers, one goal.`). This is a confirmed signature pattern — reuse it for every future featured photo (about, experience, future project case studies), not just the three that exist today.

## Layout

Single-column, reading-width layout: `.container-minimal` caps content at `640px`, centered, with `24px` horizontal padding and `96px` (`py-24`) vertical breathing room top and bottom. There is no multi-column grid anywhere in the main content — the system is deliberately linear, matching its "notebook" character. On short pages the footer sits at the bottom of the viewport. Sections stack with generous vertical rhythm (`space-y-10` to `space-y-16`, i.e. 40–64px between major sections). The footer is a fixed 3-column grid (`grid-cols-3`) only for its own compact row (lang switch / socials / theme toggle) — the one exception to the single-column rule, justified because it's a low-density utility bar, not content.

Responsive behavior is mobile-first and mostly a stack-to-row flip: header rows that are `flex-col` on mobile become `sm:flex-row` at the `sm` breakpoint (640px) for date/period metadata, share icons, and list-item headers.

## Elevation & Depth

Flat by default. This system does not use shadows for hierarchy — depth is conveyed by a **subtle ring border** (`ring-1 ring-gray-200/50 dark:ring-white/10`) around framed images and surfaces, not by drop shadows. The one exception is the blog's content table wrapper, which gets a quiet `box-shadow: 0 1px 2px 0 rgba(0,0,0,0.05)` in light mode only — structural, not ambient, and removed entirely in dark mode.

### Named Rules

**The Ring-Not-Shadow Rule.** When a surface needs to be visually separated from its background (framed photos, image containers), use a 1px ring at low opacity, never a drop shadow. Shadows are reserved for the rare case of tabular/structural content in light mode only.

### Waves (home and /links)

`src/components/Waves.astro` fills the free space between the bio and the footer with thin `graphite` contour lines, the same motif as Pedro's LinkedIn banner. It drifts slowly at 30fps, lifts slightly near the mouse, pauses when off-screen and stays still with `prefers-reduced-motion`. Keep it low (max 200px) and faint so the text leads. On `/links` it runs behind the portrait. It is the site's only ambient motion: don't repeat it on reading pages.

## Shapes

Rounded corners scale with a surface's size, not its importance: small interactive chips and badges use small radii (`4–8px`), while large photo/image containers use generous radii (`12–16px`, i.e. `rounded-xl`/`rounded-2xl`). Fully circular (`rounded-full`) is reserved for pill-shaped interactive controls — the active blog tag filter and (implicitly) icon buttons. No hard 0-radius corners appear anywhere; everything has at least a small, soft edge.

## Components

### Buttons

- **Icon buttons** (theme toggle, social links, share icons): no fill, no border — just the icon in `graphite` with a fine `1.25` stroke (lucide-astro takes `stroke-width`, not `strokeWidth`), `8px` padding as a tap target, transitioning to `ink` on hover/focus. No background ever appears, even on hover.
- **Pill buttons** (blog tag filter, active state): fully rounded (`rounded-full`), `6px 16px` padding, inverted ink/paper fill when selected (`bg-ink text-paper`) vs. a quiet `neutral-surface` fill when unselected.
- **Hover / Focus:** color-only transitions (`transition-colors`/`transition-opacity`), 150–300ms. No scale or shadow on plain buttons — reserve motion for cards (see Cards below).

### Chips (tags)

- **Style:** `neutral-surface` background, `graphite` text, `8px` (`rounded-md`) or fully rounded corners depending on context (blog post tags use `rounded-md`; skill tags use a thin border instead of a fill — `border border-graphite/20`, no background).
- **State:** the blog tag _filter_ has a distinct selected/unselected state (ink-fill vs. surface-fill); static content tags (on post cards, skill lists) have no interactive state.

### Cards / Containers

- **Corner Style:** `rounded-xl` (12px) for compact image cards (blog post thumbnails, latest-articles carousel), `rounded-2xl` (16px) for large featured images (about-page photos).
- **Background:** `neutral-surface` while loading/empty, replaced by the image itself once loaded.
- **Shadow Strategy:** none — see Elevation & Depth. Separation comes from the ring border only, and only on large featured images (not on small thumbnails).
- **Interaction:** image cards get a warm, tactile hover — `scale-105` on the inner image over 500ms, plus the whole card lifting via the parent link's `group` — never a shadow pop.

### Navigation

- **Footer nav** (persistent, 3-column): 11px mono, tight tracking, `graphite` for inactive state, `ink`/white for active/current. No underlines; state is communicated by color weight alone.
- **In-content back links** ("← Volver / Back"): plain text links, `graphite` → `ink` on hover, no arrow animation.

### Label / Comment Caption (signature component)

The recurring `.mono-small` eyebrow (`11px`, uppercase, `0.1em` tracking, mono, `graphite`) doubles as two things: a section marker (e.g. "EXPERIENCE") and — prefixed with `// ` — an image caption styled as a code comment. Both are confirmed, reusable patterns; see the Comment Caption Rule under Typography.

## Do's and Don'ts

### Do:

- **Do** default every new surface to the monochrome ink/paper palette — resist the urge to add a "just this once" accent color.
- **Do** use the `// ` mono caption pattern on any new featured image (about, experience, future project case studies).
- **Do** give interactive cards/images a warm, tactile hover (subtle scale/lift) — the system is minimalist, not cold.
- **Do** keep the reading column capped at `640px`; don't widen it for new content pages.
- **Do** use rings, not shadows, when a surface needs separation from its background.

### Don't:

- **Don't** introduce a brand/accent color without treating it as a scoped, documented exception (see the No-Accent Rule).
- **Don't** use stock photography or generic corporate imagery — every photo on the site is a real, specific moment (ICPC team, Favorcito dev team, a GDG talk).
- **Don't** write corporate/marketing copy ("synergies," "disruptive paradigm") — the voice guide in the `pedro-writing-style` skill governs all new copy.
- **Don't** add drop shadows for hierarchy; the system has deliberately opted out of them.
- **Don't** break the single-column layout for main content; the 3-column footer utility bar is the one sanctioned exception.
