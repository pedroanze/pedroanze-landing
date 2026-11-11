# Propuestas para clientes (`/p/<cliente>/`)

Cada propuesta es una landing de un solo cliente: qué entendimos, qué vamos a hacer, cómo, cuánto cuesta y cómo seguimos.
No es parte del portfolio: **no** usa `Layout.astro`, `global.css`, `ui.ts` ni Mixpanel, y cada una tiene **su propio design system**.

## Privacidad

Link no listado: noindex (`X-Robots-Tag` para `/p/(.*)` en `vercel.json`), fuera del sitemap (`filter` en `astro.config.mjs`) y sin links desde el sitio.
Quien tenga el link la ve. **No** se bloquea en `robots.txt` porque WhatsApp tiene que poder leer el preview.
`meta.description` sale en ese preview: nunca pongas precios ahí.

## Estructura (una carpeta por cliente)

```
src/proposals/<cliente>/
  PRODUCT.md      contexto del cliente y de la propuesta (impeccable: --target src/proposals/<cliente>/)
  DESIGN.md       design system propio (se escribe cuando la dirección visual esté definida)
  content.ts      toda la copy y los números. Nada hardcodeado en el .astro
  Page.astro      documento HTML completo (head, OG, secciones)
  <cliente>.css   entrada de Tailwind propia: `@theme` con los tokens de esta propuesta
src/pages/p/<cliente>/index.astro   solo renderiza <Page />
```

## Nueva propuesta

1. Copia `src/proposals/felix-ai/` a `src/proposals/<cliente>/` y renombra el `.css` (y su import en `Page.astro`).
2. Cambia el prefijo de los tokens (`fx-`) por uno del cliente, para no mezclar sistemas.
3. Crea `src/pages/p/<cliente>/index.astro` (copia el de Felix AI).
4. Llena `PRODUCT.md` y `content.ts`. El noindex ya lo cubre el prefijo `/p/`.

Un solo idioma por propuesta (el del cliente). Cualquier cambio necesita un redeploy en Vercel.
