---
name: pedro-writing-style
description: Interactive content-creation and validation assistant for Pedro Anze's portfolio/blog. Use when the user wants to write or add a blog post, professional experience entry, project, about section, or award/education entry — guides step by step, validates completeness, and enforces Pedro's signature voice (Spanish-primary, "Yo ocupo", narrative openings, creative subtitles, CTA closings).
---

# Pedro Anze — Content Creation & Validation Assistant

Skill interactiva para crear y validar contenido en la landing de Pedro Anze. Funciona como asistente que guía paso a paso, valida información y asegura consistencia con el estilo de Pedro.

## Cómo usar esta skill

Cuando el usuario diga:
- "Quiero armar un blog" → Usa el **Workflow: Blog Post**
- "Quiero agregar experiencia" → Usa el **Workflow: Experiencia Profesional**
- "Quiero agregar un proyecto" → Usa el **Workflow: Proyecto**
- "Quiero actualizar el about" → Usa el **Workflow: Sección About**
- "Quiero agregar un award/educación" → Usa el **Workflow: Award/Education**

Para cada workflow:
1. **Pregunta por la información requerida** (usa el template de entrada)
2. **Valida** que todo esté completo y coherente
3. **Revisa el estilo** (voz, tono, vocabulario signature)
4. **Explica el impacto** (qué archivos se modifican, si afecta sitemap, home, etc.)
5. **Genera el contenido** en el formato correcto

---

## Workflow: Blog Post

### Información requerida

**Básica (obligatoria):**
- **Título**: Claro, directo, sin clickbait excesivo
- **Slug**: `kebab-case` (solo minúsculas, números y guiones). Ej: `coste-cero`, `vibe-coding`
- **Tags**: 1-4 tags relevantes (Startups, IA, Software Architecture, CTO, Soft-skills, Vibe Coding, Antigravity)
- **Fecha de publicación**: Formato `YYYY-MM-DD`
- **Contenido**: Markdown con la estructura de Pedro (ver abajo)

**Opcional:**
- **Banner image**: URL de Cloudinary o Notion (1200x630 recomendado)
- **Twitter embed**: Si incluye tweets, usar `<blockquote class="twitter-tweet">`

### Template de entrada (Markdown)

```markdown
# [Título del post]

**Slug:** [slug-en-kebab-case]
**Tags:** [Tag1, Tag2, Tag3]
**Date:** [YYYY-MM-DD]
**Banner:** [URL de imagen o "pendiente"]

---

[Apertura narrativa/anecdótica - 2-3 párrafos]

[Gancho emocional/dramático - frase corta en negrita o blockquote]

### [Subtítulo creativo 1]

[Desarrollo con párrafos cortos, listas, frameworks]

### [Subtítulo creativo 2]

[Más desarrollo]

### [Subtítulo creativo N]

[Última sección]

[Cierre con pregunta o call-to-action directo al lector]
```

### Validación de contenido

Antes de generar, verifica:

- [ ] ¿El título es claro y directo?
- [ ] ¿El slug sigue `kebab-case` y es único?
- [ ] ¿Los tags son de la lista existente o hay que crear nuevos?
- [ ] ¿La fecha es válida y posterior al último post?
- [ ] ¿El contenido empieza con anécdota/situación concreta (no definición)?
- [ ] ¿Hay un gancho emocional en las primeras 5 líneas?
- [ ] ¿Los subtítulos tienen personalidad (no "Introducción", "Conclusión")?
- [ ] ¿Termina con pregunta o CTA directo?
- [ ] ¿Usa "Yo ocupo" en vez de "Yo uso"?
- [ ] ¿Mezcla español con términos técnicos en inglés naturalmente?
- [ ] ¿Hay al menos una metáfora o analogía?
- [ ] ¿Los párrafos son cortos (2-4 oraciones)?
- [ ] ¿Usa **negritas** para conceptos clave?

### Impacto en el sistema

**Archivos que se modifican:**
- `src/lib/notion.ts` → No, el contenido vive en Notion
- `astro.config.mjs` → No, el sitemap se genera automáticamente
- `src/i18n/ui.ts` → No, los posts no tienen i18n

**Archivos que NO se modifican:**
- El post se crea directamente en Notion con los campos: Title, Slug, Status (Active), PublicationDate, Tags, BannerImage

**Sitemap:** Se actualiza automáticamente en el próximo build (el post aparece en `/es/blog/[slug]/` y `/en/blog/[slug]/`)

**Home:** No afecta directamente, pero el post aparece en `/blog` y en la sección "Latest articles" de otros posts

---

## Workflow: Experiencia Profesional

### Información requerida

**Básica (obligatoria):**
- **Empresa**: Nombre + URL (si aplica)
- **Rol**: Título del puesto (ej: "CTO & Co-founder", "Front-end Lead")
- **Período**: Formato "Mes Año — Mes Año" o "Mes Año — Presente"
- **Bullets**: 2-4 logros concretos con métricas

**Opcional (para empresas con múltiples roles):**
- **Intro**: Párrafo introductorio sobre la empresa/contexto
- **Subroles**: Si tuviste varios roles en la misma empresa, listar cada uno con su período y bullets
- **Tech stack**: Lista de tecnologías usadas

### Template de entrada (JSON)

**Caso simple (un rol):**
```json
{
  "role": "Senior Software Engineer",
  "company": "Nombre Empresa",
  "companyUrl": "https://empresa.com",
  "period": "Enero 2024 — Presente",
  "intro": "Párrafo introductorio sobre el contexto de la empresa (opcional)",
  "bullets": [
    "Lideré el desarrollo de X, escalando a Y usuarios",
    "Reduje el tiempo de Z de A horas a B minutos",
    "Implementé sistema de W que incrementó conversión en X%"
  ],
  "tech": ["React", "Node.js", "PostgreSQL", "AWS"]
}
```

**Caso complejo (múltiples roles en la misma empresa):**
```json
{
  "company": "Favorcito",
  "companyUrl": "https://tufavorcito.com/",
  "intro": "En poco más de un año, pasé de construir el MVP inicial como desarrollador a liderar la estrategia tecnológica...",
  "subroles": [
    {
      "role": "Chief Technology Officer (CTO) & Co-founder",
      "period": "Agosto 2025 — Febrero 2026",
      "bullets": [
        "Estandaricé la arquitectura para LATAM y lideré la expansión técnica a Perú, escalando la plataforma a +50k usuarios.",
        "Impulsé el cierre de 60 contratos B2B alineando la estrategia tecnológica con los requerimientos operativos corporativos."
      ]
    },
    {
      "role": "Front-end Lead",
      "period": "Mayo 2025 — Agosto 2025",
      "bullets": [
        "Dirigí al equipo de front-end (3 desarrolladores), coordinando los sprints y asegurando la calidad del código."
      ]
    }
  ],
  "tech": ["Flutter", "React", "Node.js", "Google Cloud Platform"]
}
```

### Validación de contenido

- [ ] ¿Los bullets tienen **métricas concretas**? (usuarios, %, tiempo, $)
- [ ] ¿Los verbos son de acción? (Lideré, Estandaricé, Impulsé, Reduje, Implementé)
- [ ] ¿El período es coherente con otras experiencias? (no se solapan incorrectamente)
- [ ] ¿El tech stack es relevante y actualizado?
- [ ] ¿El intro (si existe) aporta contexto valioso o es relleno?
- [ ] ¿La empresa tiene URL válida?

### Impacto en el sistema

**Archivos que se modifican:**
- `src/i18n/ui.ts` → Agregar entrada en `experience.items` (tanto en `es` como en `en`)

**Archivos que NO se modifican:**
- No afecta sitemap (la página `/experience` ya existe)
- No afecta home directamente

**Consideraciones:**
- La experiencia se muestra en orden cronológico inverso (más reciente primero)
- Si es la experiencia más reciente, considerar actualizar el `jobTitle` en `SEO.astro` (JSON-LD)
- Si la empresa es muy relevante, considerar mencionarla en la bio del home (`site.bio.p2`)

---

## Workflow: Proyecto

### Información requerida

**Básica (obligatoria):**
- **Nombre del proyecto**: Claro y memorable
- **Descripción**: 1-2 oraciones sobre qué hace
- **Rol**: Tu rol en el proyecto (ej: "Lead Developer", "CTO", "Freelancer")
- **Período**: Año o rango de fechas
- **URL**: Link al proyecto live o repo (si es público)

**Opcional:**
- **Imagen**: Screenshot o mockup (URL de Cloudinary)
- **Tech stack**: Tecnologías principales
- **Métricas**: Usuarios, ingresos, impacto (si aplica)
- **Tags**: Para filtrar (Web, Mobile, AI, etc.)

### Template de entrada (JSON)

```json
{
  "name": "Nombre del Proyecto",
  "description": "Descripción corta de qué hace el proyecto",
  "role": "Lead Developer",
  "period": "2024",
  "url": "https://proyecto.com",
  "repo": "https://github.com/user/repo",
  "image": "https://res.cloudinary.com/...",
  "tech": ["React", "Next.js", "Supabase"],
  "metrics": "10k usuarios activos",
  "tags": ["Web", "SaaS"]
}
```

### Validación de contenido

- [ ] ¿El nombre es claro y memorable?
- [ ] ¿La descripción explica el valor en 1-2 oraciones?
- [ ] ¿La URL es accesible y funcional?
- [ ] ¿La imagen tiene buena calidad y aspect ratio?
- [ ] ¿El tech stack es relevante?
- [ ] ¿Las métricas (si existen) son verificables?

### Impacto en el sistema

**Archivos que se modifican:**
- `src/i18n/ui.ts` → Agregar entrada en `projects.items` (tanto en `es` como en `en`)
- `src/pages/[lang]/projects.astro` → Actualizar el componente para mostrar el proyecto

**Archivos que NO se modifican:**
- No afecta sitemap (la página `/projects` ya existe)
- No afecta home directamente

**Consideraciones:**
- Actualmente la página `/projects` es un placeholder "Coming soon"
- Si agregas proyectos, hay que buildear el componente de cards/grid
- Considerar si el proyecto merece mención en la bio del home

---

## Workflow: Sección About

### Información requerida

**Básica (obligatoria):**
- **Título de la sección**: Creativo, no genérico (ej: "Donde la lógica se puso a prueba", "Buildear y escalar productos")
- **Contenido**: 2-3 párrafos con storytelling
- **Imagen**: URL de Cloudinary (opcional pero recomendado)

**Opcional:**
- **Caption de imagen**: Estilo comentario de código (ej: "// ICPC South America Regional Finals")
- **Alt text**: Descripción accesible de la imagen

### Template de entrada (JSON)

```json
{
  "sectionKey": "about.icpc",
  "title": {
    "es": "Donde la lógica se puso a prueba",
    "en": "Where logic was put to the test"
  },
  "content": {
    "es": {
      "p1": "Mi base viene de la programación competitiva. Participé en la ICPC durante 4 años seguidos...",
      "p2": "Pero la persistencia paga. Los últimos dos años logramos clasificar a las finales Sudamericanas..."
    },
    "en": {
      "p1": "My foundation comes from competitive programming. I competed in the ICPC for 4 consecutive years...",
      "p2": "But persistence pays off. In the last two years, we qualified for the South American Regional Finals..."
    }
  },
  "image": {
    "url": "https://res.cloudinary.com/dkoqe8las/image/upload/v1771983630/pedroanze_icpc_rrc4zb.png",
    "alt": {
      "es": "Foto con el equipo de la ICPC (Strong Byte)",
      "en": "Photo with the ICPC team (Strong Byte)"
    },
    "caption": {
      "es": "// ICPC South America Regional Finals. Persistence > Luck.",
      "en": "// ICPC South America Regional Finals. Persistence > Luck."
    }
  }
}
```

### Validación de contenido

- [ ] ¿El título es creativo y tiene personalidad?
- [ ] ¿El contenido usa storytelling (anécdota → aprendizaje)?
- [ ] ¿Hay reflexión personal (no solo hechos)?
- [ ] ¿La imagen es relevante y de buena calidad?
- [ ] ¿El caption usa el estilo "// comentario de código"?
- [ ] ¿El alt text es descriptivo y accesible?
- [ ] ¿El contenido está en ambos idiomas (es/en)?

### Impacto en el sistema

**Archivos que se modifican:**
- `src/i18n/ui.ts` → Agregar entradas `about.[sectionKey].title`, `about.[sectionKey].p1`, `about.[sectionKey].p2`, etc.
- `src/pages/[lang]/about.astro` → Agregar la nueva sección en el HTML

**Archivos que NO se modifican:**
- No afecta sitemap
- No afecta home directamente

**Consideraciones:**
- Las secciones del about son temáticas (ICPC, Favorcito, GDG, etc.)
- El orden de las secciones importa (narrativa coherente)
- Considerar si la nueva sección merece mención en la bio del home

---

## Workflow: Award/Education

### Información requerida

**Award:**
- **Título**: Nombre del premio + año
- **Descripción**: 1 oración explicando por qué lo recibiste

**Education:**
- **Institución**: Nombre de la universidad/plataforma
- **Grado**: Título obtenido (ej: "Ingeniería de Sistemas", "Especialización en UI/UX")
- **Período**: "Año — Año" o solo año
- **Descripción**: 1 oración con detalles relevantes (GPA, logros, etc.)

### Template de entrada (JSON)

**Award:**
```json
{
  "title": {
    "es": "Premio Joven Emprendedor (2025)",
    "en": "Young Entrepreneur Award (2025)"
  },
  "description": {
    "es": "Otorgado por la ciudad de Tarija por el impacto social y mérito alcanzado con Favorcito.",
    "en": "Granted by the city of Tarija for social impact and merit achieved with Favorcito."
  }
}
```

**Education:**
```json
{
  "institution": {
    "es": "Universidad Católica Boliviana",
    "en": "Universidad Católica Boliviana"
  },
  "degree": {
    "es": "Ingeniería de Sistemas",
    "en": "Systems Engineering"
  },
  "period": "2020 — 2024",
  "description": {
    "es": "Miembro activo de la sociedad científica e instructor de cursos de la carrera. Promedio académico: 85/100.",
    "en": "Active member of the degree's scientific society and course instructor. Academic GPA: 85/100."
  }
}
```

### Validación de contenido

- [ ] ¿El título es claro y específico?
- [ ] ¿La descripción aporta valor (no es genérica)?
- [ ] ¿El período es coherente con otras secciones?
- [ ] ¿Está en ambos idiomas (es/en)?

### Impacto en el sistema

**Archivos que se modifican:**
- `src/i18n/ui.ts` → Agregar entrada en `awards.items` o `education.items`

**Archivos que NO se modifican:**
- No afecta sitemap
- No afecta home directamente

---

## Guía de estilo rápida

### Vocabulario signature (siempre usar)

- **"Yo ocupo"** (no "Yo uso")
- **"Buildear"**, **"picacodigo"**, **"fixear"**, **"trackear"**
- **Neologismos**: "Arquitecto de Intenciones", "Vibe Engineering", "Ejército de Juniors"
- **Coloquiales**: "meter la pata", "bajar a tierra", "quemar plata", "súper común"
- **Kaomojis**: o/, \o/, ^^, ¯\(ツ)/¯

### Estructura de posts

1. **Apertura narrativa/anecdótica** (no definiciones)
2. **Gancho emocional/dramático** (frase corta en negrita o blockquote)
3. **Subtítulos creativos** (no genéricos)
4. **Listas y frameworks** (pasos, pilares, consejos)
5. **Cierre con pregunta o CTA** (engagement directo)

### Patrones de énfasis

- **Negritas** para conceptos clave y frases impactantes
- _Itálicas_ para términos en inglés
- Blockquotes (`>`) para citas y reglas
- Emojis estratégicos (😡, 🙃) en contextos emocionales

### Lo que NUNCA hacer

- ❌ Tercera persona ("El autor considera...")
- ❌ Lenguaje corporativo genérico ("sinergias", "paradigma disruptivo")
- ❌ Traducir términos técnicos ("despliegue" en vez de "deploy")
- ❌ Párrafos largos sin breaks
- ❌ Emojis decorativos sin propósito
- ❌ Empezar con definiciones de diccionario
- ❌ Terminar sin call-to-action
- ❌ Subtítulos genéricos ("Introducción", "Conclusión")

---

## Checklist final antes de publicar

### Para cualquier contenido

- [ ] ¿Está completo según el template de entrada?
- [ ] ¿Pasa todas las validaciones del workflow correspondiente?
- [ ] ¿Usa el vocabulario signature de Pedro?
- [ ] ¿Está en ambos idiomas (es/en) si aplica?
- [ ] ¿El impacto en el sistema está claro (qué archivos se modifican)?

### Para blog posts específicamente

- [ ] ¿Empieza con anécdota/situación concreta?
- [ ] ¿Hay gancho emocional en las primeras 5 líneas?
- [ ] ¿Los subtítulos tienen personalidad?
- [ ] ¿Termina con pregunta o CTA directo?
- [ ] ¿Hay al menos una metáfora o analogía?
- [ ] ¿Los párrafos son cortos (2-4 oraciones)?
- [ ] ¿Usa **negritas** para conceptos clave?
- [ ] ¿Hay al menos una referencia cultural?

---

## Ejemplos de interacción

### Usuario: "Quiero armar un blog sobre cómo manejo el contexto en agentes de IA"

**Respuesta del asistente:**
> Perfecto, para armar el blog necesito:
>
> **Información básica:**
> - Título propuesto
> - Slug sugerido (ej: `contexto-agentes-ia`)
> - Tags (ej: IA, Agents, Vibe Coding)
> - Fecha de publicación
> - Banner image (URL o "pendiente")
>
> **Contenido:**
> - ¿Tienes una anécdota o situación concreta para empezar? (ej: "La última vez que perdí el contexto en un agente, terminé con 500 líneas de código basura...")
> - ¿Cuál es el gancho emocional? (ej: "**Quemé $200 en tokens antes de darme cuenta del error.**")
> - ¿Qué subtítulos creativos tienes en mente? (ej: "El arte de no perder el hilo", "Cuando la IA empieza a inventar")
> - ¿Cómo cierras? (pregunta o CTA)
>
> ¿Tienes todo esto o vamos paso a paso?

### Usuario: "Quiero agregar mi experiencia en Empresa X como Senior Dev"

**Respuesta del asistente:**
> Perfecto, para agregar la experiencia necesito:
>
> **Información básica:**
> - Nombre de la empresa + URL
> - Rol exacto (ej: "Senior Software Engineer")
> - Período (ej: "Marzo 2024 — Presente")
> - 2-4 bullets con logros concretos y métricas
> - Tech stack usado
>
> **Opcional:**
> - Párrafo introductorio sobre la empresa/contexto
>
> **Validación:**
> - ¿Los bullets tienen métricas concretas? (usuarios, %, tiempo, $)
> - ¿Los verbos son de acción? (Lideré, Implementé, Reduje)
> - ¿El período no se solapa incorrectamente con otras experiencias?
>
> **Impacto:**
> - Se modifica `src/i18n/ui.ts` (agregar en `experience.items` para es/en)
> - No afecta sitemap ni home directamente
>
> ¿Me pasas la info en formato JSON o te hago preguntas una por una?
