# Spec: SEO

Estado: fases 1 y 2 implementadas en `feat/seo-audit`; fase 3 pendiente. Auditoría hecha sobre el build estático y las respuestas de pedroanze.com.

## Fase 1: indexación

1. **Listado del blog vacío para buscadores.** `/es/blog/` y `/en/blog/` traen 20 palabras y ningún link a los posts: se cargan con `fetch()` a `/api/`, que `robots.txt` bloquea. Renderizar la lista en build y dejar el JavaScript solo para los filtros.
2. **Post fuera del sitemap.** El filtro `/post-mortem` de `astro.config.mjs` también excluye `/es/blog/post-mortem/` y `/en/blog/post-mortem/`. Limitarlo a la ruta exacta `/post-mortem/`.
3. **Posts en inglés con contenido en español.** Las 5 páginas `/en/blog/<slug>/` repiten el texto de `/es/` (96-98% igual) y declaran `lang="en"`. Canonical hacia `/es/`, sin hreflang `en`, fuera del sitemap y con `lang="es"` en el artículo. Siguen funcionando para quien navega en inglés.
4. **hreflang de `/links/`.** Declara una versión en inglés que es la misma página. Emitir hreflang solo cuando existe la alternativa.

## Fase 2: cómo te muestran

1. `twitter:card` grande por defecto, con un banner propio por página (`scripts/og-banners.mjs`).
2. Posts: `og:type` `article`, fecha de publicación y datos estructurados `BlogPosting` con autor.
3. Persona (JSON-LD): agregar IA, liderazgo técnico y GDG Tarija, e idiomas. Incluir `WebSite`.
4. Títulos y descripciones:

| Página            | Título propuesto                                          | Descripción propuesta                                                                                                          |
| ----------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `/es/`            | Pedro Anze \| AI-native Software Engineer                 | Ingeniero de software en Bolivia. Lidero el SaaS de Uplabs AI, fui CTO de Favorcito (+50k usuarios) y organizo GDG Tarija.     |
| `/en/`            | Pedro Anze \| AI-native Software Engineer                 | Software engineer in Bolivia. I lead SaaS development at Uplabs AI, was CTO at Favorcito (50k+ users) and organize GDG Tarija. |
| `/es/experience/` | Experiencia: Uplabs AI, ex-CTO de Favorcito \| Pedro Anze | +4 años creando productos: agentes de IA de voz y WhatsApp en Uplabs AI, CTO en Favorcito y civic tech.                        |
| `/en/experience/` | Experience: Uplabs AI, former Favorcito CTO \| Pedro Anze | 4+ years building products: voice and WhatsApp AI agents at Uplabs AI, CTO at Favorcito and civic tech.                        |
| `/es/blog/`       | Blog: IA, startups y desarrollo \| Pedro Anze             | Vibe coding, arquitectura y startups contados desde la experiencia.                                                            |
| `/en/blog/`       | Blog: AI, startups and software \| Pedro Anze             | Vibe coding, architecture and startups, told from experience. Posts in Spanish.                                                |

5. Posts con título de más de 60 caracteres: quitar el sufijo "| Pedro Anze".

## Fase 3: contenido y medición (fuera del código)

- Search Console: enviar el sitemap y pedir indexación de la home y los posts.
- Un post sobre agentes de IA de voz y WhatsApp en producción.
- Un caso de estudio de Favorcito.

## No requiere cambios

- HTTPS, redirección de `www`, slash final y 404 correctos.
- Un `h1` por página indexable y texto alternativo en todas las imágenes.
- Velocidad en móvil lento simulado: LCP de 1,0 s en la home y 1,7 s en un post; CLS casi 0. Las fuentes externas no la frenan de forma apreciable (menos de 60 ms).

## Criterios de aceptación

- El HTML de `/es/blog/` contiene los links a todos los posts.
- El sitemap incluye los 5 posts en español y ninguno en inglés.
- Ningún hreflang apunta a una página en otro idioma que no existe.
- Los filtros del blog siguen funcionando y `npm run build` pasa.
