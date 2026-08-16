---
target: el about (src/pages/[lang]/about.astro)
total_score: 15
max_score: 28
na_heuristics: 5,7,9,10
p0_count: 2
p1_count: 1
timestamp: 2026-08-16T01-01-18Z
slug: src-pages-lang-about-astro
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Contenido estático prerenderizado, `loading="lazy"` correcto; no hay skeleton propio pero apenas importa acá. |
| 2 | Match System / Real World | 4 | Voz auténtica en primera persona, kaomojis en los lugares correctos — coincide con la skill de voz. |
| 3 | User Control and Freedom | 2 | Único escape es un "← Volver" al final de un scroll largo. Sin salto a sección, sin camino hacia adelante a `/experience` o `/cv` pese a narrar exactamente lo que esas páginas detallan. |
| 4 | Consistency and Standards | 2 | Los 4 `<h2>` de sección usan `font-semibold` (600), pisando la regla base de `global.css` que DESIGN.md documenta como `font-medium` (500) para todos los headings. |
| 5 | Error Prevention | n/a | Sin formularios ni acciones destructivas. |
| 6 | Recognition Rather Than Recall | 1 | `/about` no está en ninguna navegación persistente del sitio — el único punto de entrada es un link inline enterrado en el bio de la home. Un visitante que llega directo no tiene ruta de reconocimiento hacia `/experience`, `/blog` o `/cv`. |
| 7 | Flexibility and Efficiency | n/a | Correcto n/a — lectura lineal de una sola pasada, sin necesidad de acelerar nada. |
| 8 | Aesthetic and Minimalist Design | 3 | Fiel a la restricción "Working Notebook" — un punto menos por el widget de Spotify, cuyo chrome no se puede controlar y rompe el lienzo monocromo. |
| 9 | Error Recovery | n/a | Sin estados de error definidos en esta página. |
| 10 | Help and Documentation | n/a | No aplica a una página de lectura narrativa. |
| **Total** | | **15/28** | **Poor→Acceptable (54%)** |

*Heurísticas 5, 7, 9 y 10 marcadas `n/a` — página de lectura de una sola pasada, sin formularios ni flujos multi-paso.*

## Design Specificity Verdict

**Mayormente específico, con una sección que se desliza hacia lo genérico.** Las secciones de ICPC y GDG son difíciles de reemplazar — "¯\\(ツ)/¯", "representando a Tarija", "La Paz y Cochabamba", el nombre real del equipo ("Strong Byte") en el alt text — todo ancla el texto a una historia real e irrepetible. La sección de Favorcito, en cambio, se lee más como un bullet de currículum vestido de narrativa: "escalamos a más de 50k usuarios, expandimos a Perú, y lideramos un pivote estratégico de B2B a B2C" es recitación de métricas, no historia — podría insertarse en el About de cualquier founder cambiando los números. El embed de Spotify es el toque más específico y no-genérico de la página (ningún otro portfolio hace esto), pero el copy alrededor lo subaprovecha: dice "puedes reproducir la canción" sin nunca nombrarla ni decir por qué importa.

**Escaneo determinístico**: `detect.mjs` corrió limpio — exit 0, sin findings — sobre las 5 fuentes de la página (`about.astro`, `Footer.astro`, `Layout.astro`, `SEO.astro`, `global.css`). No contradice los hallazgos de Assessment A: los dos bugs P0 (captions sin traducir, número de developers inconsistente) y los gaps de jerarquía/nav son de contenido y estructura, categorías que el detector de slop visual no cubre.

**Overlays visuales**: no disponibles — sin herramienta de automatización de navegador en esta sesión.

## Overall Impression

El about tiene la voz más auténtica de todo el sitio — las historias de ICPC y GDG son genuinamente específicas y bien escritas — pero dos bugs de contenido real (captions en inglés en la versión en español, y un número que se contradice a sí mismo en la misma sección) socavan justo la credibilidad que el patrón `// caption` está diseñado para proyectar ("esto es preciso, como un comentario de código"). Estructuralmente, es la página que se quedó sin el fix de heading que ya recibió la home — cero `<h1>`, cuatro `<h2>` idénticos sin jerarquía real.

## What's Working

1. **El patrón `// caption` se usa de forma correcta y consistente** — las tres captions de foto siguen exactamente la Comment Caption Rule de DESIGN.md. Esta es literalmente la página donde nace el patrón, y la implementación es fiel.
2. **La disciplina Ring-Not-Shadow se respeta con precisión** — cada contenedor de imagen usa el ring sutil + surface neutral, cero shadows, tal como manda la sección de Elevation & Depth.
3. **La voz es inconfundiblemente de Pedro**, no de una plantilla — los kaomojis caen en los lugares correctos y calzan exacto con los marcadores de la skill `pedro-writing-style`. Es la página que mejor demuestra la especificidad de voz de todo el sitio.

## Priority Issues

**[P0] Bug de contenido: las 3 captions en español son idénticas a las en inglés**
- **Why it matters:** Viola directamente el Product Principle 3 ("paridad bilingüe no negociable"). Un visitante en `/es/about` ve captions en inglés bajo fotos mientras todo el resto del texto está en español — y además socava la autenticidad "Working Notebook" justo en el elemento diseñado para transmitir precisión.
- **Fix:** Traducir las 3 captions ES reales (ej. `// Finales Sudamericanas de la ICPC. Persistencia > Suerte.`).
- **Suggested command:** `/impeccable harden`

**[P0] Inconsistencia factual: la caption dice "6 developers", el body y el alt dicen "10 devs"**
- **Why it matters:** Esta es una página cuya credibilidad entera descansa en "todo es real" — el anti-referente explícito de DESIGN.md es el portfolio corporativo que infla números. Un lector que note el desajuste (y las captions mono están diseñadas para leerse como anotaciones precisas) va a dudar de las otras cifras de la página, incluyendo los 50k usuarios.
- **Fix:** Corregir la caption a "10 developers" (o alinear ambos al número real) en ambos idiomas.
- **Suggested command:** `/impeccable harden`

**[P1] Sin `<h1>` ni jerarquía de headings diferenciada**
- **Why it matters:** El slot de título de página es un `<div class="text-base font-medium">`, y los 4 títulos de sección son `<h2>` idénticos entre sí — sin distinción semántica ni visual entre "esto es la página" y "esto es una subsección". Es la misma clase de defecto que se corrigió en la home; About parece ser la página que se quedó afuera de ese pase.
- **Fix:** Promover el título de página a `<h1>` (espejando el patrón de `Hero.astro`), y diferenciar su peso visual de los 4 `<h2>` de historia.
- **Suggested command:** `/impeccable harden`

**[P2] `font-semibold` en los headings de sección rompe el sistema tipográfico documentado**
- **Why it matters:** DESIGN.md es explícito: "Heading (500 weight...) siempre `font-medium tracking-tight`". Los 4 `<h2>` de About sobreescriben esto a 600 — es la única página del sitio que se desvía de la especificación nombrada, dándole un peso más pesado y "diseñado" que el resto del sitio.
- **Fix:** Quitar `font-semibold` de los 4 `<h2>`; dejar que la regla base aplique `font-medium` como en todos lados.
- **Suggested command:** `/impeccable typeset`

**[P2] El embed de Spotify mete un color no controlable en un sistema estrictamente sin acento**
- **Why it matters:** El iframe de Spotify (cross-origin) trae su propio chrome verde e imposible de restylear — la única excepción real a la No-Accent Rule en todo el sitio, y no está documentada como excepción explícita en DESIGN.md.
- **Fix:** Documentar esto como excepción aceptada y acotada en DESIGN.md (Spotify ya corre en su tema oscuro, que es lo más neutral que se puede pedir), o al menos alinear el `border-radius` del iframe (12px inline) con el wrapper (16px) para que no haya un seam visible en el borde.
- **Suggested command:** `/impeccable polish`

## Persona Red Flags

**Jordan (primera vez, llega desde el link de la home):** Aterriza en una página sin `<h1>` visible — por medio segundo podría leerse como no-estilizada. Tras la historia de ICPC (el pico emocional de la página), choca de frente con la sección de Favorcito, la más densa en métricas de toda la página — un cambio de registro brusco justo después del pico. Al final, un solo "← Volver" — sin sugerencia de seguir a `/experience` o `/blog`, el impulso de "contame más" muere ahí.

**Sam (accesibilidad):** La navegación por headings de un lector de pantalla da 4 `<h2>` idénticos sin ningún `<h1>` — sin forma de distinguir "esto es la página" de "esto es una subsección". El iframe de Spotify no tiene `title`, así que VoiceOver/NVDA probablemente lo anuncie como un frame sin etiquetar.

**Val — organizador comunitario evaluando colaboración** (persona sintetizada desde la audiencia de `PRODUCT.md`): la sección de GDG entrega bien en cuanto a credenciales (afirmación específica, foto real), pero no cierra el loop — no hay link a GDG Tarija, ni un "así me contactás para una charla" — el único camino de contacto del sitio (`site.bio.p3`) vive en la home, no acá.

## Minor Observations

- Las imágenes de ICPC/Favorcito no tienen `width`/`height` explícitos — combinado con `loading="lazy"`, hay riesgo de layout shift (CLS) mientras cargan.
- Ninguna foto tiene el año/evento específico en la caption (solo la descripción) — dado el ethos "todo es real y específico" del sitio, un año o nombre de evento afinaría aún más la especificidad.
- **[P3, backlog]** No hay ruta hacia adelante desde About a `/experience`, `/blog` o `/cv` — solo el "← Volver". Un link discreto tipo `→ Experiencia completa` en estilo `.mono-small` al final del artículo cerraría este loop sin violar el Product Principle 1 (sin CTA dominante). Sugerido: `/impeccable clarify`.

## Questions to Consider

1. Si la sección de Favorcito es la menos narrativa y más densa en métricas de la página, ¿está realmente sirviendo el modo "Experience" que se supone opera esta página, o revirtió calladamente a modo currículum?
2. El embed de Spotify es el elemento más personal y menos "profesional" de la página, pero el copy alrededor se mantiene vago — ¿la falta de nombrar la canción protege privacidad, o es una oportunidad perdida de que el elemento más inusual de la página realmente pague?
3. Sin nav persistente y con un solo link enterrado como puerta de entrada, ¿`/about` está pensado como destino primario, o funciona como un easter egg para el curioso inusual?
