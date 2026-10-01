# Pedro Anze — Working Notebook

Pack personal, no forma parte del catálogo de `styles/` de la skill. Deriva de la base `paper-white` (que ya comparte su regla "sin sombras, cards separadas por borde 1px") y sobreescribe con el design system real de Pedro: monocromo, sin color de marca, warm off-white deliberado.

```css
:root {
  --cs-primary:     #111827;
  --cs-secondary:   #000000;
  --cs-accent:      #888888;
  --cs-accent-on:   cream;
  --cs-cream:       #faf9f6;
  --cs-cream-2:     #f3f4f6;
  --cs-black:       #111827;
  --cs-body:        #111827;
  --cs-muted:       #7A7A7A;
  --cs-white:       #FFFFFF;
  --cs-surface:     #f3f4f6;
  --cs-void:        #111827;
  --cs-border:      rgba(17,24,39,0.10);
  --cs-border-strong: rgba(17,24,39,0.20);
  --cs-scrim:       rgba(17,24,39,0.05);
  --cs-grad-radial: radial-gradient(112% 150% at 0% 100% in oklch, #111827 0%, #000000 100%);
  --cs-grad-linear: linear-gradient(135deg in oklch, #111827 0%, #000000 100%);
  --cs-grad-text:   linear-gradient(135deg in oklch, #111827 0%, #000000 100%);
  --cs-font-sans:   'General Sans', system-ui, sans-serif;
  --cs-font-heading: 'General Sans', system-ui, sans-serif;
  --cs-font-mono:   'JetBrains Mono', ui-monospace, monospace;
}
```

**Google Fonts:**
```
https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap
```

Nota: `apply-style-pack.mjs` sustituye este `<link>` (mono, sí está en Google Fonts). El de General Sans (Fontshare, no está en Google Fonts) se agrega a mano en `build` como un segundo `<link>`:
`https://api.fontshare.com/v2/css?f[]=general-sans@400,500&display=swap`

**Composición (reglas propias de Pedro, encima de las de `paper-white`):**
- Gradiente monocromo (ink → negro puro): sin hue, coherente con "No-Accent Rule". `.grad-word` también monocromo, sin degradado de color.
- El acento (`#888888`) aparece como mucho una vez por slide, igual que cualquier pack — nunca como color de marca inventado.
- Eyebrows y footers en mono (`--cs-font-mono`), no en la sans: es la firma del sistema real de Pedro (metadata siempre en mono).
- Captions de imágenes destacadas con prefijo `// `, estilo comentario de código, en mono, color atenuado.
- Ring, no shadow: superficies separadas por `--cs-border` (1px), nunca `box-shadow` decorativo — ya heredado de `paper-white`, no hace falta tocar nada.
- Fondo `--cs-cream` (`#faf9f6`) es intencional, no un cliché: `check-style-pack.mjs` lo marca como "fondo crema/tintado" — aviso aceptado, documentado en `design-tokens.json` de este proyecto.
