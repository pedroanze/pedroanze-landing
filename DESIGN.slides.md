---
name: Pedro Anze — Brand Design System (General)
description: Monochrome, engineer's-notebook design language. Distilled from the portfolio's DESIGN.md for reuse outside the web (slides, decks, docs) — same rules, no web-specific layout.
colors:
  ink: "#111827"
  paper: "#faf9f6"
  ink-inverted: "#ededed"
  paper-inverted: "#121212"
  graphite: "#888888"
  graphite-faint: "rgba(136, 136, 136, 0.4)"
  neutral-surface-light: "#f3f4f6"
  neutral-surface-dark: "#27272a"
  neutral-border-light: "#e5e7eb"
  neutral-border-dark: "#374151"
typography:
  body:
    fontFamily: "General Sans, system-ui, sans-serif"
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
---

# Design System: Pedro Anze (General / Non-Web)

## Overview

**Creative North Star: "The Working Notebook"**

Not a "designed" deck in the marketing sense — it reads like a well-kept engineer's notebook: functional labels, honest structure, zero chrome for chrome's sake. The canvas is monochrome (near-black ink on warm off-white paper, inverted for dark mode), with no accent color anywhere. Contrast and hierarchy come from weight, spacing, and the black/white invert — never from hue.

Warm despite its restraint: kaomojis appear in body copy (`o/`, `\o/`, `^^`), captions read like inline code comments (`// ICPC South America Regional Finals. Persistence > Luck.`), and interactive/animated elements get small tactile touches (lift, subtle scale) rather than staying inert. Anti-reference: corporate/stock decks — no stock photography, no polished corporate voice, no synergy-speak. Everything shown is real — real photos, real numbers, real voice.

**Key Characteristics:**

- Monochrome-only palette; no primary/accent color exists or should be invented
- Monospace (JetBrains Mono) reserved for metadata: dates, tags-as-labels, section eyebrows, captions
- Flat surfaces with subtle ring-borders instead of shadows; depth is rare and quiet
- Warm, personal tone under a restrained visual system — not sterile minimalism
- Tactile micro-interactions/animations (lift/scale, opacity fades) signal life without visual noise

## Colors

Effectively grayscale — the entire system runs on two ink/paper pairs (light and dark) plus a mid-gray for secondary text and dividers. There is no primary or secondary accent; treat this as a deliberate, durable constraint, not a gap to fill.

- **Graphite Ink** (`#111827` light / `#ededed` dark): the only "accent" the system has — pure text-color contrast via light/dark inversion. Headings, primary text, and the filled state of active pills/chips (`bg-ink text-paper` invert pattern).
- **Warm Bone Paper** (`#faf9f6` light) / **Near-Black Paper** (`#121212` dark): the canvas. Warm, slightly off-white — never stark `#ffffff`.
- **Graphite Dim** (`#888888`): secondary/muted text — dates, footnotes, de-emphasized states. Shared across both themes.
- **Graphite Faint** (`rgba(136,136,136,0.4)`): dividers and hairline borders.
- **Neutral Surface** (`#f3f4f6` light / `#27272a` dark): subtle fill for placeholders, chip backgrounds — one step off canvas, never a hard block.
- **Hairline Border** (`#e5e7eb` light / `#374151` dark): table borders, ring-outlines around framed images/blocks.

**The No-Accent Rule.** No primary/brand color. Every new surface expresses hierarchy through ink/paper contrast, weight, and spacing — never a new hue. If something genuinely needs an accent (status/error, a highlighted metric), treat it as an explicit, scoped exception, not a de facto brand color.

## Typography

**Body/Display Font:** General Sans (fallback `system-ui, sans-serif`)
**Label/Mono Font:** JetBrains Mono (fallback `monospace`)

General Sans: warm, humanist letterforms (open apertures, less mechanical curves) with tightened tracking (`-0.011em`) — crisp and engineered but not sterile. Deliberately chosen over Inter/Geist/Roboto-class defaults, which read as generic SaaS/AI-tool wallpaper rather than a specific person's voice. JetBrains Mono is never used for reading — only for metadata that behaves like annotation: dates, tags, section eyebrows, captions written as code comments.

- **Heading** (500 weight, tight tracking): titles, section headers.
- **Body** (400 weight, line-height 1.5): default reading size for prose, bullets, narrative copy.
- **Label / Eyebrow** (500 weight, uppercase, `0.1em` tracking, mono, small size): section markers ("Experience", "Roadmap", "Architecture"), category names, date/period stamps.

**The No-Default-Face Rule.** General Sans exists specifically to avoid the "default AI product" look. Never fall back to a system default or an over-used product-UI face for body/heading text — if General Sans is ever unavailable, choose another humanist sans deliberately.

**The Comment Caption Rule.** Any featured image/diagram gets a mono, muted caption prefixed with `// `, styled exactly like a source-code comment (e.g. `// Leading the dev team at Favorcito. 6 developers, one goal.`). Confirmed signature pattern — reuse on every featured visual, not just web photos.

## Elevation & Depth

Flat by default. No shadows for hierarchy — depth is conveyed by a **subtle ring border** (low-opacity, ~1px) around framed images/surfaces, not by drop shadows. Reserve actual box-shadow for the rare structural case (e.g. a data table), never as ambient decoration, and skip it in dark mode.

**The Ring-Not-Shadow Rule.** When a surface needs visual separation from its background, use a 1px ring at low opacity, never a drop shadow.

## Shapes

Rounded corners scale with a surface's size, not its importance: small interactive chips/badges/labels use small radii (`4–8px`), while large image/content blocks use generous radii (`12–16px`). Fully circular (`rounded-full`) is reserved for pill-shaped controls (active filter/tag, icon-only buttons). No hard 0-radius corners — everything gets at least a small, soft edge.

## Components (generic)

- **Icon-style controls:** no fill, no border — just the glyph in `graphite`, transitioning to `ink` on hover/emphasis. No background ever appears.
- **Pill / tag chips:** fully rounded, inverted ink/paper fill when "active/selected" vs. a quiet neutral-surface fill when passive. Static tags have no interactive state — just `neutral-surface` background + `graphite` text, or a thin `border-graphite/20` outline with no fill.
- **Cards / image blocks:** `rounded-xl`–`rounded-2xl` depending on size; `neutral-surface` while loading/empty; ring border only on large/featured blocks, never small thumbnails; a warm tactile hover (scale-up, lift) on anything interactive — never a shadow pop.
- **Motion:** color/opacity/scale transitions, 150–500ms. No shadow-based motion.

## Do's and Don'ts

### Do:

- **Do** default every new surface to the monochrome ink/paper palette — resist a "just this once" accent color.
- **Do** use the `// ` mono caption pattern on any featured image, chart, or diagram.
- **Do** give interactive/animated elements a warm, tactile feel (subtle scale/lift) — minimalist, not cold.
- **Do** use rings, not shadows, when a surface needs separation from its background.
- **Do** let kaomojis (`o/`, `\o/`, `^^`) and a first-person, direct voice show up in copy — see the writing-style guide for tone.

### Don't:

- **Don't** introduce a brand/accent color without treating it as a scoped, documented exception (No-Accent Rule).
- **Don't** use stock photography or generic imagery — every visual should be real and specific.
- **Don't** write corporate/marketing copy ("synergies," "disruptive paradigm").
- **Don't** add drop shadows for hierarchy; the system has deliberately opted out of them.
- **Don't** fall back to Inter/Geist/Roboto-class default fonts if General Sans is unavailable — choose deliberately.

---

_Omitted from this general version (web-only, not applicable to slides/tech): `.container-minimal` 640px reading column, footer 3-column grid, responsive breakpoint flips (`flex-col` → `sm:flex-row`), footer/in-content navigation link styling._
