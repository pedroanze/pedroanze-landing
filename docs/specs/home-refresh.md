# Spec: ajuste gradual de la home

Estado: **borrador, pendiente de aprobación**. No se escribe código hasta aprobarla.

## Objetivo

Que alguien que entra por primera vez entienda en segundos qué hace Pedro, qué logró y dónde ver más. La página debe seguir sintiéndose la misma.

## Lo que no cambia

- Paleta monocromática, General Sans + JetBrains Mono, una columna de 640px, modo oscuro.
- Nombre arriba, bio en tres párrafos con links dentro del texto, kaomojis y footer.
- Sin navbar, tarjetas, botones grandes, color de acento ni animaciones nuevas.
- Sin CTA dominante ni mensajes de disponibilidad.
- Estructura de "Sobre mí", Experiencia y blog.

## Fase 1: ajustes casi invisibles

### 1.1 Tagline

|         | Hoy                                   | Propuesta                                       |
| ------- | ------------------------------------- | ----------------------------------------------- |
| es / en | Software Engineer \| Community Leader | AI-native Software Engineer \| Community Leader |

Se actualiza también en `/links`, donde está escrito a mano.

### 1.2 Fila de links bajo el tagline

Texto pequeño en gris, mismo estilo que los links "Volver" actuales. Sin botones ni íconos.

- es: `CV · LinkedIn · Agendar una llamada`
- en: `Resume · LinkedIn · Book a call`

Destinos: `/cv/es/` o `/cv/en/`, LinkedIn y `/meet/`. En móvil la fila puede partirse en dos líneas.

### 1.3 Bio más corta

**Español**

1. Soy ingeniero de software y líder de comunidades. Me enfoco en buildear productos digitales de punta a punta: web, mobile y agentes de IA. Si tienes curiosidad sobre quién soy fuera del código, puedes [leer más sobre mí].
2. He pasado los últimos años entre startups y el mundo corporativo, entregando software de calidad con deadlines encima. Hoy lidero el desarrollo del SaaS en Uplabs AI; antes fui CTO de Favorcito. El detalle está en mi [experiencia profesional].
3. Sin cambios.

**Inglés**

1. I'm a software engineer and community leader. I focus on building digital products end to end: web, mobile and AI agents. If you're curious about who I am outside of code, you can [read more about me].
2. I've spent the last few years between startups and corporate environments, shipping quality software under tight deadlines. Today I lead SaaS development at Uplabs AI; before that, I was CTO at Favorcito. The details are in my [professional experience].
3. Sin cambios.

### 1.4 Loader

Ver Fase 4. Hasta entonces se queda como está.

### 1.5 Contraste

- `gray-dim` en modo claro: de `#888888` a `#6b6b6b`. En modo oscuro no cambia. Es un token global: oscurece un poco el gris en todo el sitio.
- Idioma inactivo del footer (EN/ES): sin la opacidad del 30-40%.
- Actualizar `DESIGN.md` con el nuevo valor.

## Fase 2: un solo bloque nuevo en la home

Lista corta entre la bio y el footer, con el mismo patrón visual de Experiencia: nombre, una línea y fecha en mono.

Título: `Lo que he construido` / `Things I've built`

| Nombre             | Español                                                   | Inglés                                               | Fecha       |
| ------------------ | --------------------------------------------------------- | ---------------------------------------------------- | ----------- |
| Uplabs AI          | Empleados de IA para banca, bienes raíces y aseguradoras. | AI employees for banking, real estate and insurance. | 2026 —      |
| Favorcito          | De MVP a +50k usuarios, con expansión a Perú.             | From MVP to 50k+ users, with expansion to Peru.      | 2025 — 2026 |
| Contratos Abiertos | +20k documentos públicos, consultables al instante.       | 20k+ public documents, instantly searchable.         | 2023 — 2024 |
| GDG Tarija         | Comunidad, talleres y hackatones.                         | Community, workshops and hackathons.                 | 2022 —      |

Los tres primeros enlazan a su sitio y GDG Tarija a `/talks/`.

## Fase 3: correcciones en las páginas internas

- **ICPC:** 2 clasificaciones a las Finales Sudamericanas, en es y en. "Sobre mí" ya es correcto.
- **Experiencia:** mostrar el stack que ya está cargado, en una línea gris en mono al final de cada trabajo.
- **Redacción:** "sistemas agénticos IA primero" pasa a "sistemas agénticos AI-first".
- **Datos de Experiencia** (fuente: CV):
  - Uplabs AI empieza en mayo de 2026.
  - El resumen dice +4 años de experiencia.
  - El primer cargo en Favorcito es Founding Engineer.
  - Los logros de Uplabs AI se reemplazan por los del CV: a cargo de gran parte del área de tecnología y participación en la contratación; nueva plataforma construida y migración completa; +20 agentes de IA de voz y WhatsApp; trabajo AI-native en todo el ciclo.
  - El stack de Uplabs AI pasa a ser el del CV.

## Fase 4: loader con ilustración propia

Dirección: retrato con pelo sólido en el loader y símbolo de pelo y lentes en el favicon. **Falta el visto bueno final del dibujo** antes de integrarlo.

- **Ilustración:** retrato original en SVG que reemplaza al avatar hecho en Notion. Rostro a línea y pelo sólido. Rasgos: lentes tipo wayfarer, pelo peinado hacia un costado, sonrisa leve y hoodie. En modo oscuro el pelo va en gris oscuro con contorno claro.
- **Animación:** el retrato se dibuja trazo a trazo (lentes, pelo como pincelada, rostro), parpadea una vez y se desvanece.
- **Texto:** el anillo giratorio se reemplaza por una línea en mono bajo el retrato: `// hola, soy Pedro o/` / `// hi, I'm Pedro o/`.
- **Duración:** 1,4 s en total, una vez por sesión, y se salta con un clic. Con `prefers-reduced-motion`, el retrato aparece quieto y se va en 0,4 s.
- **Peso:** SVG dentro de la página, sin librerías ni descarga externa.
- **Reuso:** el mismo retrato reemplaza al logo actual en la imagen para compartir y en los datos de SEO, en PNG. El favicon ocupa una versión reducida a lentes y pelo.

## Fuera de alcance

Página de proyectos, casos de estudio, fotos en la home, últimos posts en la home, rediseño de Experiencia o "Sobre mí", y contenido del CV (vive en Google Docs).

## Archivos afectados

- `src/i18n/ui.ts`: todos los textos.
- `src/components/Hero.astro`: fila de links y lista.
- `src/components/Loader.astro`, `src/components/SEO.astro`, `public/favicon.ico` (Fase 4).
- `src/components/Footer.astro`, `src/styles/global.css`.
- `src/pages/[lang]/experience.astro`, `src/pages/links.astro`.
- `DESIGN.md`.

## Criterios de aceptación

- es y en tienen el mismo contenido.
- Se ve bien a 390px y 1440px, en claro y oscuro, sin scroll horizontal.
- Texto gris con contraste mínimo de 4.5:1.
- Los links de la fila y de la lista abren el destino correcto.
- `npm run build` pasa y ESLint no suma errores en los archivos tocados.
- Cada fase va en un commit separado, para poder revertirla sola.
