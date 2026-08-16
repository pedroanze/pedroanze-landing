---
target: el experience (src/pages/[lang]/experience.astro)
total_score: 18
max_score: 32
na_heuristics: 5,9
p0_count: 1
p1_count: 2
timestamp: 2026-08-16T01-10-05Z
slug: src-pages-lang-experience-astro
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | Sin wayfinding para un scroll de 6 secciones — sin progreso, sin nav por anclas, sin "estás acá". |
| 2 | Match System / Real World | 3 | Las convenciones de doc de carrera (empresa/rol/período) coinciden con lo esperado. |
| 3 | User Control and Freedom | 1 | Única salida: "← Volver a Inicio" al final del todo. Sin salto a sección, sin link a `/cv` ni `/meet` pese a ser la página más relevante para reclutadores según PRODUCT.md. |
| 4 | Consistency and Standards | 3 | Los chips de skills siguen la spec correctamente; pero los links inline usan `font-semibold` — un peso (600) que no existe en la escala tipográfica de DESIGN.md (400 body / 500 heading), la misma violación que se corrigió en los `<h2>` del about, reapareciendo acá en forma de link. |
| 5 | Error Prevention | n/a | Contenido estático, sin inputs. |
| 6 | Recognition Rather Than Recall | 2 | Los 6 encabezados de sección (`h2.mono-small`) son visualmente idénticos sin importar el peso de la sección — "Experience" (5 empleos) y "Volunteer" (1 ítem) reciben el mismo tratamiento visual. |
| 7 | Flexibility and Efficiency | 1 | Sin filtro, sin colapsar listas largas, sin nav por anclas — un reclutador buscando "sabe React" tiene que leer linealmente 5 trabajos y 6 categorías de skills. |
| 8 | Aesthetic and Minimalist Design | 3 | Correctamente monocromo, plano, sin rings de más; pero posiblemente *demasiado* austero — ver el gap del patrón de caption abajo. |
| 9 | Error Recovery | n/a | No hay errores posibles. |
| 10 | Help and Documentation | 3 | El subtítulo hace un trabajo útil de "cómo leer esta página". |
| **Total** | | **18/32** | **Acceptable (56%)** |

*Heurísticas 5 y 9 marcadas `n/a` — página de contenido estático sin inputs ni estados de error.*

## Design Specificity Verdict

**Mayormente específica, no templada.** El array `experience.items` tiene URLs reales, métricas reales (50k+ usuarios, 60 contratos B2B, 6h→10min, -40% tiempo de carga, 100% Lighthouse), y una progresión real de subroles en Favorcito (Product Developer → Front-end Lead → CTO) difícil de templar. Es una fortaleza genuina.

Dos cosas le restan especificidad: **no hay ninguna foto en toda la página**, pese a que DESIGN.md nombra explícitamente a Experience como lugar para reusar el patrón `// caption` ("Do use the `// ` mono caption pattern on any new featured image (about, experience, future project case studies)"). Y el **rol actual dice "Software Engineer"** mientras el intro y el primer bullet describen "head of engineering", dueño de la arquitectura y el roadmap técnico — un reclutador que escanea títulos primero ve la etiqueta menos diferenciada justo en el puesto más senior y más actual.

**Escaneo determinístico**: `detect.mjs` corrió limpio — exit 0 — sobre las 5 fuentes. No contradice los hallazgos: son de estructura semántica y jerarquía visual, no de slop visual genérico.

**Overlays visuales**: no disponibles — sin herramienta de browser en esta sesión.

## Overall Impression

Es la página con el contenido más sólido y verificable del sitio (bilingüe real, sin traducciones a medias, métricas consistentes), pero la que menos hereda del sistema de diseño documentado: cero fotos, cero uso del patrón de firma, sin jerarquía de headings real, y sin ninguna salida hacia adelante en la página que —según PRODUCT.md— es la más relevante para reclutadores.

## What's Working

1. **Progresión de carrera genuinamente bien modelada** — el array de subroles de Favorcito captura un arco de promoción real y distinto por etapa, más honesto que colapsarlo en una sola entrada genérica de "CTO".
2. **Paridad bilingüe real y completa** — cada item de `experience.items`, `awards.items`, `education.items`, `volunteer.items` y `skills.categories` tiene una traducción reescrita, no una transliteración 1:1. No se encontró el bug de captions sin traducir que sí apareció en about.
3. **Los chips de skills siguen la spec al pie de la letra** — borde fino sin fill, exactamente como documenta DESIGN.md.

## Priority Issues

**[P0] Sin `<h1>`, el título de página no usa la escala de Heading**
- **Why it matters:** Mismo defecto que ya se corrigió en home y about — sin landmark de página para lectores de pantalla, y regresión de SEO en la página más relevante para búsqueda/reclutadores del sitio.
- **Fix:** Promover el `<div>` de título a `<h1>` con la escala de Heading, igual que en about.
- **Suggested command:** `/impeccable harden`

**[P1] Sin navegación hacia adelante — la única salida es "Volver a Inicio"**
- **Why it matters:** Es la página más relevante para reclutadores según PRODUCT.md, y no tiene link a `/cv` (el currículum estático "para reclutadores") ni a `/meet`. El momento de mayor intención en todo el sitio no tiene ninguna acción siguiente.
- **Fix:** Agregar una fila discreta de nav hacia adelante cerca del final (mismo patrón que se agregó en about) con link a `/cv` y/o `/meet`, en texto plano sin acento.
- **Suggested command:** `/impeccable clarify`

**[P1] La sección de Skills vuelca 5-7 chips por categoría sin priorización**
- **Why it matters:** Un reclutador buscando "sabe React/TypeScript" tiene que escanear visualmente ~32 chips en 6 grupos sin ninguna señal de qué es más relevante vs. incidental.
- **Fix:** Ordenar por relevancia/actualidad dentro de cada categoría, o limitar el set siempre visible con un "+N más".
- **Suggested command:** `/impeccable distill`

**[P2] `font-semibold` en los links inline viola la escala de pesos documentada**
- **Why it matters:** DESIGN.md define solo dos pesos (400 body / 500 heading-label); 600 nunca aparece en la spec — es la misma violación que se corrigió en los `<h2>` del about, reapareciendo en otra ubicación. Si no se atiende el patrón (no solo el síntoma), va a seguir reapareciendo.
- **Fix:** Bajar esos links a `font-medium`, o documentar 600 como excepción explícita y acotada en DESIGN.md si se prefiere mantenerlo.
- **Suggested command:** `/impeccable audit`

**[P2] El rol actual dice "Software Engineer" mientras el propio texto describe un rol de liderazgo**
- **Why it matters:** Reclutadores escanean títulos primero — la entrada más actual y senior tiene la etiqueta menos diferenciada de toda la página, en contra del posicionamiento que el propio PRODUCT.md declara ("liderazgo tech... alguien con ganas de crear").
- **Fix:** Alinear el campo `role` con el alcance real descrito en los bullets (a confirmar con Pedro cuál es el título correcto).
- **Suggested command:** `/impeccable clarify`

## Persona Red Flags

**Alex (power user):** Quiere saltar directo a "¿tiene experiencia con GCP/agentes de IA?" sin leer los 5 bloques completos. Sin nav por anclas, sin forma de colapsar lo que no le interesa — cada escaneo es una lectura lineal completa.

**Sam (accesibilidad):** El `<h1>` faltante (P0) es el hallazgo principal — sin landmark de página. Los links externos (`target="_blank"`) en `experience.items` no anuncian "abre en pestaña nueva" (el Footer sí lo hace vía `aria-label`, pero los links inline de `ui.ts` no) — el patrón de accesibilidad no está aplicado consistentemente en todo el sitio.

**"El scan de 30 segundos del reclutador"** (persona sintetizada): aterriza, ve un título de página sin peso visual (P0) que no registra como título a primera vista. Llega al primer trabajo: "Uplabs AI / Software Engineer" — el título genérico (P2) no comunica de inmediato "rol de liderazgo actual". Llega al muro de 32 chips de Skills (P1) probablemente ya escaneando en diagonal. Al final: solo "← Volver a Inicio" (P1) — sin descarga de CV, sin "agendar una llamada" — el momento de mayor intención del sitio termina en punto muerto.

## Minor Observations

- El subtítulo del header usa `text-gray-700 dark:text-gray-300` directo en vez del token `gray-dim` que se usa en el resto de la página para texto secundario — pequeña inconsistencia de qué gris se usa dónde.
- Los bullets usan un punto monocromo (`bg-current` + `rounded-full`) en vez del marcador de lista por defecto — buen detalle on-brand, sin objeciones.
- Riley (stress test) no encontró contradicciones de fechas entre los subroles de Favorcito y el rol actual en Uplabs — coherencia interna de la página confirmada.

## Questions to Consider

1. DESIGN.md nombra explícitamente a Experience como lugar para el patrón `// caption` — ¿la ausencia total de foto es una decisión deliberada de "página de datos, sin fotos", o es una omisión que merece al menos una imagen para que se sienta como la página de Pedro y no una plantilla de currículum?
2. Dado que PRODUCT.md dice que Pedro no está buscando trabajo activamente y el sitio existe como "vitrina profesional continua", ¿debería esta página siquiera optimizar para el "scan de 30 segundos del reclutador" — o la lectura plana y completamente expandida es la elección más honesta al espíritu "notebook", y los gaps de eficiencia (P1: sin nav, sin link a CV/meet) no son problemas por diseño?
3. El campo `role` del puesto actual dice "Software Engineer" mientras el resto del copy del sitio insiste en "liderazgo" — ¿fue una elección deliberada (humildad, precisión al título real del puesto), o es simplemente el campo que nadie revisó después de escribir la narrativa de promoción en otro lado?
