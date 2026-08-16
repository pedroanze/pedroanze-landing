---
target: links.astro (link-in-bio de Instagram)
total_score: 26
max_score: 32
na_heuristics: 7,10
p0_count: 0
p1_count: 2
timestamp: 2026-08-16T01-34-43Z
slug: src-pages-links-astro
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Hay feedback de hover/active, pero es mobile-irrelevante para ~100% del tráfico; no hay clase `active:` definida en ningún lado. |
| 2 | Match System / Real World | 4 | Español, etiquetas simples ("Contacto", "LinkedIn") — correcto para audiencia de Instagram-BO. |
| 3 | User Control and Freedom | 3 | Única salida es "Volver al inicio" hasta el final del todo, después del carrusel de blog. |
| 4 | Consistency and Standards | 2 | Inconsistente con los propios tokens del sitio (grises sueltos vs. `light-text`/`gray-dim`), y `hover:shadow-sm`/`shadow-sm` contradicen directamente la Ring-Not-Shadow Rule que sí se respeta en el resto del sitio. |
| 5 | Error Prevention | 2 | El link `mailto:` dentro del WebView de Instagram falla en silencio con frecuencia (sin handler de mail registrado in-app), sin fallback. |
| 6 | Recognition Rather Than Recall | 4 | Ícono + label en cada link; nada que recordar. |
| 7 | Flexibility and Efficiency | n/a | Genuinamente no aplica — un menú de 4 links + 3 cards no tiene un power-user path que acelerar. |
| 8 | Aesthetic and Minimalist Design | 3 | Mayormente limpio, pero la foto de header queda comprimida en `px-20` dentro de un contenedor de 480px — en un viewport real de 375-390px, una imagen de banner ancha reducida a ~215-230px. |
| 9 | Error Recovery | 2 | Sin ruta de recuperación visible para el fallo del `mailto:` — si falla en silencio, cero feedback y ninguna alternativa. |
| 10 | Help and Documentation | n/a | No aplica a un menú de tap de 4 links. |
| **Total** | | **26/32** | **Good (81%)** |

*Heurísticas 7 y 10 marcadas `n/a` — un menú de tap sin power-user path ni necesidad de ayuda.*

## Design Specificity Verdict

**Parcialmente de Pedro, parcialmente genérica.** El copy en español ("Contacto", "Volver al inicio"), los handles reales, y el eyebrow `mono-small` en "Últimos Posts" (reusando el componente de firma del sitio) son específicos y bien logrados. Pero dos cosas la empujan hacia "cualquier clon de Linktree con la foto cambiada": el nombre del archivo de la foto de header es literalmente `Black_and_Gray_Minimalist_Real_Estate_Twitter_Header...png` — un asset de plantilla genérica de Canva, sin caption y sin la especificidad que DESIGN.md exige para toda foto destacada. Y el uso de color se desvía de los tokens: `bg-white/50`, `text-gray-700`, `border-gray-200` son grises sueltos de Tailwind en vez de los tokens `light-bg`/`gray-dim`/`neutral-border` del sitio — usados correctamente en otras partes de esta misma página (`text-light-text dark:text-dark-text`). No rompe la No-Accent Rule (sigue en escala de grises), pero es una paleta a medio migrar.

La animación de entrada escalonada (`animate-fade-up`, 0/200/400/600/800ms) sí es deliberada y con buen easing técnico — pero está calibrada para el ritmo contemplativo del resto del sitio, no para la ventana de decisión de 2-3 segundos de esta página.

**Escaneo determinístico**: `detect.mjs` corrió limpio — exit 0, sin findings — sobre los 4 archivos. No contradice los hallazgos de Assessment A: son de tokens de color y de shadows, categorías fuera del alcance de los checks estáticos del detector.

## Overall Impression

La página cumple bien su género (menú plano, sin CTA dominante forzado, voz correcta), pero tiene fricción real en el único momento que importa: los primeros 2-3 segundos. La animación tarda más de la mitad de esa ventana en asentarse, el `mailto:` puede fallar en silencio en el navegador in-app de Instagram (que es el 100% del tráfico), y la foto de header es un asset genérico sin la especificidad del resto del sitio.

## What's Working

1. **Escape correcto de la doctrina "sin CTA dominante" del sitio principal** — el Product Principle 1 está pensado para el sitio con 3 audiencias compitiendo; acá, con una sola audiencia (seguidores de Instagram), abandonar esa regla y mostrar un menú plano es la decisión correcta, no una violación.
2. **Voz y etiquetas en personaje** — "Contacto" en vez de "Email" genérico, sin filler corporativo de link-tree típico.
3. **El eyebrow `mono-small` de "Últimos Posts" reusa el componente de firma real del sitio** en vez de inventar un heading nuevo para esta página aislada.

## Priority Issues

**[P1] `hover:shadow-sm`/`shadow-sm` violan la Ring-Not-Shadow Rule**
- **Why it matters:** DESIGN.md dice explícitamente que el sistema optó deliberadamente por no usar shadows para jerarquía. Esta página los reintroduce en 2 lugares que ya tienen la alternativa correcta (ring/border) justo al lado.
- **Fix:** Quitar `shadow-sm` en toda la página; reforzar el ring/border existente en hover en su lugar.
- **Suggested command:** `/impeccable harden`

**[P1] El link `mailto:` no tiene fallback para el navegador in-app de Instagram**
- **Why it matters:** El 100% del tráfico de esta página viene del WebView de Instagram, donde `mailto:` frecuentemente falla en silencio (sin handler de mail registrado). Para la acción de mayor intención de la página (alguien queriendo contactarte), un fallo silencioso es el peor resultado posible.
- **Fix:** Agregar un fallback visible — mostrar el email como texto seleccionable, o un "copiar email" con confirmación tipo toast.
- **Suggested command:** `/impeccable harden`

**[P2] Uso de color fuera de los tokens del sistema**
- **Why it matters:** Mismo tipo de defecto (aunque no la misma instancia) que ya se corrigió en home/about/experience/blog — valores de gris sueltos que van a divergir en silencio si el tema cambia. También rompe la regla de "nunca blanco puro" (`bg-white/50` vs. el token cálido `#faf9f6`).
- **Fix:** Reemplazar por los tokens del tema (`bg-light-bg/50 dark:bg-dark-bg/50`, `text-gray-dim`, bordes neutral).
- **Suggested command:** `/impeccable polish`

**[P2] La foto de header no tiene caption `// ` y el asset se lee como plantilla genérica**
- **Why it matters:** Es la imagen más prominente de la página —lo primero que ve un extraño— y no lleva nada de la especificidad de firma del sitio. El nombre del archivo sugiere un template genérico de real-estate/Twitter-header, no una foto específica de Pedro.
- **Fix:** Agregar un caption `// ` estilo about/experience, o mejor — dado el género de la página — reemplazar por una foto reconocible de Pedro con caption corto.
- **Suggested command:** `/impeccable clarify`

**[P3] La latencia de la animación de entrada come parte de la ventana de decisión de 2-3s**
- **Why it matters:** Los link cards principales no terminan de asentarse hasta ~1.6s — más de la mitad del tiempo que un extraño de Instagram le da a la página antes de rebotar.
- **Fix:** Reducir los delays a la mitad (0/100/200/300/400ms) y/o acortar la duración a ~600-700ms.
- **Suggested command:** `/impeccable animate`

## Persona Red Flags

**Casey (mobile, obligatoria):** el riesgo de fallo silencioso del `mailto:` (P1) le pega directo a ella — es exactamente la usuaria para quien esto se rompe. La foto de header comprimida también le importa más a ella que a cualquier otra persona, dado que su viewport real es de 360-430px.

**Jordan (primera vez):** la página presenta bien nombre + subtítulo antes de pedir cualquier acción. Pero no hay ninguna distinción visual entre "esto te saca del sitio" (LinkedIn/Instagram/GitHub/mail) y "esto se queda en mi sitio" (posts del blog) — ninguna pista sobre qué tipo de destino espera en cada tap.

**"El seguidor de Instagram sin contexto"** (persona sintetizada): solo conoce a Pedro como presencia de Instagram, no como "ingeniero de software / líder de comunidad". El subtítulo genérico es el único contexto profesional ofrecido antes del menú de links — sin un gancho de una línea, sin ninguna pista de Uplabs AI, Favorcito o GDG Tarija (datos reales y disponibles según PRODUCT.md) que convierta un tagline genérico en algo que valga la pena explorar.

## Minor Observations

- `alt="Pedro Anze Header"` en el banner es genérico — un alt más descriptivo ayudaría a usuarios de lector de pantalla.
- El link "Volver al inicio" no tiene ninguna flecha/ícono direccional en el markup, pese a tener `inline-flex items-center gap-1` — parece un scaffold que quedó sin terminar.
- `/links` no está excluido del sitemap en `astro.config.mjs` (a diferencia de `/cv/`, `/meet`) — probablemente está bien ya que es una página legítimamente indexable, pero vale confirmar que es intencional.
- Los tag chips de los blog cards en esta página usan `rounded` (4px) en vez del patrón `border-thin` que DESIGN.md especifica para tags — parecido pero no exacto; severidad baja porque es metadata de post, no un skill tag.

## Questions to Consider

1. Si el principio de "sin CTA dominante" del sitio existe porque tres audiencias compiten por un solo funnel, y `/links` tiene una sola audiencia (seguidores de Instagram) — ¿debería esta ser la única superficie del sitio con permiso explícito para tener una acción primaria visualmente dominante?
2. ¿Mostrar un link de Instagram en la página de bio-link de Instagram es un tap redundante, o sirve otro propósito (cross-promoción para quien llegó por un link compartido, no por la bio)?
3. El carrusel de blog es el único elemento con profundidad profesional real (títulos, tags, fechas) — ¿debería promoverse por encima de los social cards en vez de quedar debajo?
