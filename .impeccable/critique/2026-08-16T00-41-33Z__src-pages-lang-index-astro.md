---
target: la home (src/pages/[lang]/index.astro)
total_score: 22
max_score: 28
na_heuristics: 7,9,10
p0_count: 0
p1_count: 2
timestamp: 2026-08-16T00-41-33Z
slug: src-pages-lang-index-astro
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | El loader muestra *algo* (anillo girando, 2s), pero es teatro decorativo desconectado del estado real del contenido — sin skip ni progreso real. |
| 2 | Match System / Real World | 3 | Bio en primera persona, lenguaje llano, sin jerga — coherente con cómo hablaría Pedro. |
| 3 | User Control and Freedom | 3 | El loader fuerza 2s de `pointer-events: auto` sin botón de skip — una espera obligada, aunque breve. |
| 4 | Consistency and Standards | 2 | No hay `<h1>` en la página (el nombre es un `<div>`); `site.name` no sigue la escala de heading de DESIGN.md; el `<title>` es idéntico en ambas ramas del ternario es/en (rompe paridad bilingüe). |
| 5 | Error Prevention | 4 | Contenido estático, un solo `mailto:`, enlaces internos — superficie de error mínima. |
| 6 | Recognition Rather Than Recall | 4 | Todo lo relevante está a la vista de una vez; nada que recordar entre pasos. |
| 7 | Flexibility and Efficiency | n/a | No hay ni se justifica un "power-user path" en una página de bio estática de una sola pantalla. |
| 8 | Aesthetic and Minimalist Design | 3 | Correctamente monocromo/plano/single-column según DESIGN.md, pero el tagline ausente y el nombre sin estilo dejan la página *sub*-diseñada respecto a su propio sistema. |
| 9 | Error Recovery | n/a | No existen estados de error en esta página (sin formularios, sin fallos async). |
| 10 | Help and Documentation | n/a | Página de un solo propósito, autoexplicativa; no se espera ni se necesita ayuda aquí. |
| **Total** | | **22/28** | **Acceptable (79%, banda "Good" por porcentaje)** |

*Heurísticas 7, 9 y 10 marcadas `n/a` porque esta superficie (bio estática de una sola página, sin formularios ni flujos multi-paso) no las activa — ver justificación por fila.*

## Design Specificity Verdict

**Parcialmente específico — pero la página en sí misma no está a la altura de la especificidad que el resto del sistema ya tiene.** El copy de la bio (`src/i18n/ui.ts`) es genuinamente de Pedro: primera persona, cifras concretas (50k+ usuarios, expansión LATAM/Perú), un rol actual real (Uplabs AI), toques de voz (`^^`, "Drop me a line") que calzan con la skill `pedro-writing-style`. Eso no es boilerplate.

Pero la *página como diseño* — más allá de las palabras — podría ser el bio mínimo de casi cualquier developer. Cero uso de los recursos de firma que el propio DESIGN.md define: sin eyebrow `mono-small`, sin caption estilo comentario de código, sin foto, sin el tagline visible ("Software Engineer | Community Leader" existe en PRODUCT.md y en metadata SEO, pero nunca se renderiza en la página). Quitá las palabras y cambiá el nombre, y la estructura DOM (`div.text-base.font-medium` + tres `<p>`) es indistinguible de una plantilla minimalista genérica. La especificidad vive enteramente en las oraciones, no en las decisiones de diseño que las envuelven — una brecha real frente a un sistema que define explícitamente un patrón de caption de firma y se autodescribe como "no un portfolio 'diseñado' en el sentido de sitio de marketing".

**Escaneo determinístico**: El detector (`detect.mjs`) corrió limpio — exit 0, sin findings — sobre las 7 fuentes de la home (`index.astro`, `Hero.astro`, `Footer.astro`, `Layout.astro`, `SEO.astro`, `Loader.astro`, `global.css`). Esto no contradice los hallazgos de Assessment A: el detector busca patrones de slop visual (gradientes de moda, fuentes sobreusadas, etc.), no estructura semántica (falta de `<h1>`), paridad i18n, o accesibilidad — categorías donde sí aparecieron los problemas reales. Un detector limpio + hallazgos de diseño reales no son contradictorios aquí; son evidencia de que el problema no es "slop visual genérico" sino decisiones estructurales específicas de esta página.

**Overlays visuales**: no disponibles — no hay herramienta de automatización de navegador en esta sesión (sin Playwright/Puppeteer/computer-use). Todo el juicio de Assessment A viene de leer markup/clases/tokens, no de una página renderizada; señal a confirmar visualmente cuando se pueda.

## Overall Impression

La home es la página con **menos personalidad visual de todo el sitio**, justo la que más gente va a ver primero. El copy es honesto y personal, pero está envuelto en una estructura genérica: sin heading real, sin el tagline que el propio PRODUCT.md declara "usado en todas las superficies", sin ningún uso del patrón de firma (`// caption`) que DESIGN.md acaba de documentar como reutilizable. La mayor oportunidad: la página está a una sola adición (una etiqueta `mono-small` con el tagline + 2-3 datos clave) de sentirse como el resto del sistema en vez de un bio genérico bien escrito.

## What's Working

1. **The No-Accent Rule se respeta con disciplina real.** Cero color en `Hero.astro`/`Footer.astro` — toda la jerarquía sale de peso y tono de gris, tal como manda DESIGN.md. Es fácil violar esto por accidente (la mayoría de portfolios meten al menos un acento) y acá no pasó.
2. **Voz auténticamente en primera persona, sin corporate-speak.** "Drop me a line", "^^", cifras auto-reportadas en vez de superlativos vagos — calza con la skill de voz y el anti-referente confirmado de DESIGN.md ("sin lenguaje de sinergias").
3. **Sin funnel único forzado.** Los tres links inline (about/experiencia/blog) viven dentro de la narrativa en vez de competir como botones — implementación fiel del Product Principle 1 ("sin CTA dominante"). Hubiera sido más fácil meter un botón hero; no lo hicieron, correctamente.

## Priority Issues

**[P1] El nombre no tiene tratamiento de heading; el tagline de marca nunca aparece en la página**
- **Why it matters:** Sin `<h1>` perjudica SEO y navegación por estructura semántica para lectores de pantalla (Heurística 4). Un visitante no tiene ninguna declaración de posicionamiento a primera vista — debe leer hasta el párrafo 2 para enterarse de que Pedro lideró equipos y escaló una plataforma, lo cual va en contra del caso de uso "skim de 10 segundos" que PRODUCT.md nombra como audiencia primaria (reclutadores).
- **Fix:** Envolver `t("site.name")` en un `<h1>` con la escala de heading de DESIGN.md; agregar el tagline como línea `mono-small` debajo — esto resuelve el gap del tagline y le da a la home su primer uso real del patrón de caption de firma.
- **Suggested command:** `/impeccable typeset`

**[P1] El loader es una espera obligatoria de 2s que bloquea interacción, sin skip, desconectada de si el contenido está realmente listo**
- **Why it matters:** Es un impuesto fabricado sobre cada visitante nuevo (incluido el tráfico de `/links`/redes que PRODUCT.md nombra). Es el momento más "diseñado" de la página — y genera una expectativa que el bio plano que sigue no cumple (ver Overall Impression). Si el script no corre (bloqueado, lento, extensión del navegador), el loader `fixed inset-0 z-[100]` no tiene fallback CSS y podría bloquear la página indefinidamente para ese visitante.
- **Fix:** Acortarlo o hacerlo "tap-to-dismiss", y/o agregar una regla `<noscript>` que fuerce `display:none` en el loader como red de seguridad.
- **Suggested command:** `/impeccable polish`

**[P2] Paridad bilingüe rota: el `<title>` de la home es idéntico en ambos idiomas**
- **Why it matters:** Viola directamente el Product Principle 3 de PRODUCT.md ("la paridad bilingüe no es negociable") en la página que más tráfico recibe. Usuarios que buscan/comparten en español ven una pestaña del navegador solo en inglés.
- **Fix:** Darle a la rama `es` un texto en español real, ej. `"Pedro Anze | Ingeniero de Software"`.
- **Suggested command:** `/impeccable harden`

**[P2] El bio no tiene ruta de escaneo rápido para lectores con poco tiempo (reclutadores)**
- **Why it matters:** La audiencia primaria de PRODUCT.md incluye reclutadores evaluando liderazgo técnico; DESIGN.md define un patrón de caption/label justo para mostrar datos como anotación — no se usa acá. Los mejores datos de prueba (50k+ usuarios, CTO, expansión LATAM) quedan enterrados a mitad de oración en vez de ser escaneables.
- **Fix:** Mantener la voz, pero extraer 2-3 datos clave a una línea `mono-small` (ej. `// CTO · 50k+ usuarios · Organizador GDG Tarija`) cerca del nombre.
- **Suggested command:** `/impeccable clarify`

**[P3] Gaps de accesibilidad: texto decorativo del loader no oculto a lectores de pantalla; el switch de idioma comunica estado solo por color**
- **Why it matters:** Son gaps pequeños pero reales de Heurística 4/accesibilidad en la página que ve todo el mundo primero — la calidez que DESIGN.md declara no llega a usuarios de tecnología asistiva si el loader "habla" antes que el contenido real.
- **Fix:** Agregar `aria-hidden="true"` al SVG del loader; agregar `aria-current="page"` al link de idioma activo; agregar texto visualmente oculto "(abre en pestaña nueva)" a los links sociales.
- **Suggested command:** `/impeccable harden`

## Persona Red Flags

**Jordan (primera vez):** Llega primero a `src/pages/index.astro` (un redirect puramente client-side) antes de ver este contenido — un salto invisible extra. Después ve un ritual de carga de marca de 2s sin skip ni porcentaje — para una página que es solo texto estático, esto se siente como sobre-prometer. Tras el loader, **no hay navegación persistente** salvo el footer hasta abajo del todo — su único camino a "About"/"Experience" es detectar el link subrayado enterrado a mitad de párrafo.

**Riley (stress tester):** Escenario JS bloqueado/deshabilitado: el `<div id="loader">` arranca con `pointer-events-none` en su clase, pero el script inline lo sobreescribe a `pointer-events: auto` por 2s vía `.style`. Si ese script nunca corre (bloqueado, parseo lento, extensión), no hay fallback `<noscript>` — el loader `fixed inset-0 z-[100]` podría quedar en `opacity: 1` indefinidamente, tapando toda la página. Es un failure mode real, no hipotético.

**Priya — reclutadora escaneando 10 segundos** (persona sintetizada desde la audiencia primaria confirmada en PRODUCT.md): el tagline de marca que PRODUCT.md dice "usado en todas las superficies" **nunca se renderiza en la página** — Priya ve solo "Pedro Anze" y debe leer varias oraciones del párrafo 2 para enterarse de que lideró equipos y escaló una plataforma. La ruta `/cv` — que PRODUCT.md dice explícitamente que "sirve un currículum estático... para reclutadores" — **no está enlazada en ningún lado de la home** (ni `Hero.astro` ni `Footer.astro`). Una reclutadora buscando el artefacto rápido y familiar (un CV) no tiene ningún camino descubrible desde la página donde más probablemente aterriza primero.

## Minor Observations

- `::-webkit-scrollbar { width: 0px }` global quita la señal nativa de posición de scroll en todo el sitio — trade-off común mesurado, pero vale notarlo contra Heurística 1.
- El `sameAs` del JSON-LD en `SEO.astro` solo lista LinkedIn, omitiendo GitHub e Instagram que sí están visibles en `Footer.astro` — mismatch entre datos estructurados y contenido visible.
- La barra fija de gradiente-blur en `Layout.astro` (`h-24 backdrop-blur-md`) no tiene propósito evidente en esta página específica (no hay header largo con scroll que necesite desvanecerse debajo) — probablemente heredada de otra plantilla; bajo riesgo, pero es justo el tipo de "chrome sin propósito" que DESIGN.md pide evitar.
- El `jobTitle` del JSON-LD en `SEO.astro` está hardcodeado igual en ambas ramas es/en — mismo bug raíz que el `<title>` del P2, instancia separada, conviene arreglarlos juntos.

## Questions to Consider

1. Si el único trabajo real del loader es un destello de marca de 2 segundos sin nada real que esperar, ¿cómo se vería la home si ese destello viviera *dentro* de la página (un mark circular persistente cerca del nombre) en vez de bloquear el acceso al contenido detrás de él?
2. Dados tres jobs-to-be-done genuinamente distintos servidos hoy por un solo bloque de prosa indiferenciado (reclutador quiere prueba rápida, colaborador quiere evaluar fit, lector quiere voz) — ¿cómo se vería dejar que una sola línea `mono-small` arriba del bio (`// CTO · 50k+ usuarios · GDG Tarija`) haga el trabajo de wayfinding, sin introducir el CTA hero que el Product Principle 1 prohíbe explícitamente?
3. El patrón de firma "comment caption" de DESIGN.md está definido como reutilizable en "cada futura foto destacada" — pero no aparece en ningún lado de la home, la página que casi todo el mundo ve primero. ¿Es la home hoy la página *menos* on-brand de todo el sistema?
