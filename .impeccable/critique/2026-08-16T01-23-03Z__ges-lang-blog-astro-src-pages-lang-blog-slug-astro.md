---
target: el blog (listado + post)
total_score: 25
max_score: 36
na_heuristics: 10
p0_count: 1
p1_count: 2
timestamp: 2026-08-16T01-23-03Z
slug: ges-lang-blog-astro-src-pages-lang-blog-slug-astro
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Skeletons y feedback de copy-link son buenos; pero el carrusel "Latest posts" se fetchea después de que el artículo ya está visible, sin ningún indicador de carga. |
| 2 | Match System / Real World | 4 | Fechas localizadas correctamente (es-MX/en-US), estados vacíos bilingües, tags en el idioma de origen. |
| 3 | User Control and Freedom | 4 | El filtro "Todos" resetea al instante; el copy-link revierte solo a los 2s; links de vuelta presentes (excepto el estado de error, ver P2). |
| 4 | Consistency and Standards | 1 | El blog es internamente inconsistente con el propio sistema de diseño del sitio: links azules + código rosa (viola la No-Accent Rule), y pesos `font-semibold`/`font-bold`/`600` en tres lugares distintos contra la regla documentada de `font-medium` siempre. |
| 5 | Error Prevention | 3 | Sin formularios; el estado de slug-no-encontrado y de fallo de red degradan a un estado definido en vez de una página en blanco. |
| 6 | Recognition Rather Than Recall | 3 | Los tag pills quedan visibles mientras se filtra; "Latest posts" da un siguiente-a-leer natural. |
| 7 | Flexibility and Efficiency | 4 | Fuerte para esta superficie: Web Share API nativa en mobile con fallback a iconos, 4 canales de share, filtro de tags para escaneo rápido. |
| 8 | Aesthetic and Minimalist Design | 2 | Estructuralmente minimalista, pero el drift de color de acento y de peso lo hace sentir menos cuidado que el resto del sitio — no cohesiona consigo mismo. |
| 9 | Error Recovery | 1 | El estado `#post-error` es un callejón sin salida: es hermano de `#dynamic-post`, así que el link "← Volver al blog" (que vive dentro del header de `#dynamic-post`) nunca se renderiza cuando el error dispara. |
| 10 | Help and Documentation | n/a | No aplica a una superficie de lectura/navegación. |
| **Total** | | **25/36** | **Good (69%)** |

*Heurística 10 marcada `n/a` — no hay necesidad real de ayuda/documentación en una superficie de lectura.*

## Design Specificity Verdict

**No — `.prose-minimal` y la UI de share/tags podrían insertarse en cualquier blog genérico sin reescribir nada, y en el caso de `.prose-minimal` contradice activamente el sistema documentado de este sitio.** Los links dentro del contenido de los posts son `#2563eb` (light) / `#60a5fa` (dark) — azul Tailwind literal. La No-Accent Rule es la regla más repetida y explícita de DESIGN.md ("no color primario/de marca... nunca introduciendo un nuevo hue"), y el contenido de los posts —la superficie donde los lectores pasan más tiempo, para una de las tres audiencias nombradas en PRODUCT.md— es el lugar donde se rompe de la forma más visible posible. El código inline usa `#be185d`/`#f9a8d4` (rosa/magenta) — un segundo acento distinto, con un comentario en el CSS que literalmente dice "a distinct code color" — una elección deliberada nunca reconciliada con DESIGN.md. Los headings de prosa (`h1-h4`) están hardcodeados a `font-weight: 600` y usan hex sueltos en vez de los tokens del tema. El resultado: sacando el wrapper y la fecha en mono, la experiencia de lectura es indistinguible de un theme default de Tailwind Typography sin re-skinear.

El cluster de share (copiar/Twitter/LinkedIn/WhatsApp/nativo) y los tag-pills, en cambio, sí son razonablemente específicos — invert ink/paper en el pill activo, sin fills de color — pero quedan opacados por el mismo drift de peso tipográfico.

**Escaneo determinístico**: `detect.mjs` corrió con **exit 2** — encontró hallazgos reales, todos en `[slug].astro`: 6 de color (los mismos azul/rosa que Assessment A señaló, más un gris `#4b5563` y un overlay blanco no documentados) y 6 de tamaño de fuente (los de heading h1-h4 caen dentro del rango 18-30px que sí documenta DESIGN.md — falsos positivos probables — pero los de `0.875rem`/`0.9rem` en `pre`/`table` no coinciden con ningún tamaño documentado — drift real). Coincide punto por punto con los hallazgos de Assessment A sobre los colores de acento — evidencia cruzada fuerte, no una opinión aislada.

## Overall Impression

El blog tiene el mejor UX funcional del sitio (share nativo, estados vacíos bilingües bien diferenciados, filtro de tags), pero es la página que más se desvía del sistema de diseño documentado — precisamente porque su CSS vive en un `<style is:global>` al fondo de `[slug].astro` en vez de en `global.css`, invisible para cualquier auditoría que mire solo la hoja de estilos compartida. Por eso sobrevivió sin tocar mientras home/about/experience ya se corrigieron.

## What's Working

1. **El shadow del table-wrapper es una implementación fiel de una excepción documentada** — DESIGN.md nombra explícitamente esta excepción (shadow sutil solo en light mode, ninguno en dark) y `.prose-minimal .table-wrapper` la respeta exactamente.
2. **Estados vacíos/error bilingües completos, no solo títulos traducidos** — cero posts, filtro-sin-resultados, y error de fetch tienen copy distinto y apropiado en ambos idiomas.
3. **Share UX genuinamente consciente de la plataforma** — Web Share API nativa primero en mobile, fallback bien pensado, micro-interacción de copy-link real (swap de ícono + revert a los 2s).

## Priority Issues

**[P0] La No-Accent Rule se viola dentro del contenido de los posts (links azules, código inline rosa)**
- **Why it matters:** Es la regla más explícita y repetida del sistema, rota en la superficie construida específicamente para una de las tres audiencias del sitio. Cada link que un lector clickea dentro de cada post —el elemento interactivo principal en modo lectura— aparece en un color que no existe en ningún otro lugar del sitio.
- **Fix:** Reemplazar por estilo consistente con ink/paper (subrayado en graphite, como ya se usa en los links inline de `ui.ts`). Para código inline, usar graphite sobre neutral-surface en vez de un hue.
- **Suggested command:** `/impeccable harden`

**[P1] Drift de peso de heading en toda la superficie (`font-semibold`/`font-bold` vs. `font-medium` documentado)**
- **Why it matters:** Es exactamente el mismo defecto que se corrigió en about — acá reaparece en 3 lugares distintos (título de card en el listado, h1 del post, h3 de "Latest articles") más el CSS de prosa, mostrando que el fix no se propagó y no hay ningún guardrail evitando que vuelva a pasar.
- **Fix:** `font-semibold`→`font-medium` (h2 de card), `font-bold`→`font-medium` (h1 del post, h3 de latest articles), `font-weight: 600`→`500` en `.prose-minimal h1-h4`.
- **Suggested command:** `/impeccable harden`

**[P1] La página de listado del blog no tiene `<h1>`**
- **Why it matters:** Mismo defecto ya corregido en home, about y experience — blog no se tocó en ese pase y tiene el mismo gap de forma independiente.
- **Fix:** Cambiar el `<div>` de título a `<h1>`, manteniendo `font-medium` (el peso ya está bien, falta el tag).
- **Suggested command:** `/impeccable harden`

**[P2] El estado de error de fetch en la página de post es un callejón sin salida**
- **Why it matters:** Un lector que aterriza en un slug roto/eliminado (plausible dado el tradeoff de redeploy manual ya aceptado) recibe texto plano sin ninguna navegación. Para el lector que llega desde `/links` o un share social, es la peor primera impresión posible.
- **Fix:** Agregar un link "← Volver al blog" dentro de `#post-error` mismo, independiente de la visibilidad de `#dynamic-post`.
- **Suggested command:** `/impeccable clarify`

**[P3] Cantidad de tag-pills sin límite en el filtro**
- **Why it matters:** Bien hoy con pocos posts; se convierte en un problema de sobrecarga cognitiva a medida que el blog crece — sin previsión de qué pasa con 15+ tags.
- **Fix:** Limitar a los N tags más usados + disclosure "Más", o aceptarlo como límite de escala conocido para revisar después.
- **Suggested command:** `/impeccable optimize`

## Persona Red Flags

**Jordan (primera vez):** La confusión de jerarquía visual (semibold/bold compitiendo) y el quiebre de color de acento mid-artículo podrían leerse como "¿es este realmente el mismo sitio que vi en la home?" — sin modelo mental previo para perdonar la inconsistencia.

**Sam (accesibilidad):** Sin `<h1>` en el listado es un problema directo de navegación por landmarks. El estado de error tampoco tiene ningún link navegable — un callejón sin salida también para navegación por teclado/AT.

**"El scroller de `/links`"** (persona sintetizada): llega desde Instagram bio o un post compartido, sin contexto del resto del sitio, quiere juzgar rápido si vale la pena leer. El filtro de tags y el carrusel "Latest posts" están genuinamente bien apuntados para esta persona. Pero las inconsistencias de color/peso le importan *más* a esta persona que a un reclutador — puede que nunca vea home/about donde el sistema sí se sigue correctamente, así que los links azules rotos no son "una inconsistencia entre páginas" para ella, son simplemente "el diseño", y se lee como genérico en vez de como el notebook específico de esta persona.

## Minor Observations

- La imagen banner del post (`rounded-2xl`, tamaño hero) no tiene el ring border que DESIGN.md especifica para imágenes destacadas grandes — vale confirmar si es intencional u omisión.
- El fetch de "Latest posts" no tiene ningún loading state ni empty-state message si viene vacío — a diferencia del cuidado que sí tiene el listado principal.
- El fallback de share mobile oculta el botón vía JS (no media query) — puede persistir incorrectamente si el usuario redimensiona la ventana cruzando el breakpoint.
- `getFormattedDate` está duplicada palabra por palabra entre `blog.astro` y `[slug].astro` — riesgo de que eventualmente diverjan en formato sin querer.

## Questions to Consider

1. Si la No-Accent Rule es el compromiso más fuerte del sistema, ¿por qué el lugar donde los lectores pasan más *tiempo* —dentro de la prosa de los posts— tiene dos colores de acento distintos que no aparecen en ningún otro lado del sitio? ¿Cuál fue el razonamiento original, y sigue siendo válido?
2. El listado y el post hidratan todo vía templates de string `innerHTML` en vez de componentes Astro — ¿es por eso que los fixes de peso de heading aplicados en about/experience nunca llegaron al blog? Si el CSS del blog es efectivamente invisible para cualquier revisión que sí atrapó esos otros problemas, ¿cómo evitamos que esto se repita cada vez que el sistema de diseño cambie?
3. Dado el tradeoff de redeploy manual ya aceptado (un link compartido puede quedar obsoleto), ¿una página de error sin ninguna navegación es un costo aceptable, o el "lector que vuelve desde un share social" —posiblemente quien más probablemente choque con un link obsoleto— merece algo mejor acá específicamente por ese tradeoff?
