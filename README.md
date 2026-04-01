# Pedro Anze - Landing Page & Portfolio

Plataforma personal, portfolio y blog, desarrollada con enfoque en rendimiento, internacionalización y diseño limpio.

## Stack Tecnológico

- **Astro 4** - Framework web y generador de sitios estáticos
- **Tailwind CSS v4** - Motor de estilos integrado vía Vite
- **TypeScript** - Tipado estricto en toda la aplicación
- **Notion API** - Headless CMS para la gestión de artículos del blog
- **Mixpanel** - Sistema de recolección de métricas y analíticas de uso

## Inicio Rápido

### Requisitos Previos
- Node.js (versión 18 o superior recomendada)
- Variables de entorno configuradas (`NOTION_TOKEN`, `NOTION_DATABASE_ID`, `PUBLIC_MIXPANEL_TOKEN`).

### Instalación y Ejecución

```bash
# Instalar dependencias
npm install

# Iniciar el servidor local
npm run dev

# Generar versión de producción estática
npm run build
```

La aplicación estará disponible en `http://localhost:4321`.

## Arquitectura y Rutas Exactas

El proyecto sigue una estructura estricta orientada a Astro, separando lógicas de página, componentes compartidos e integraciones en `src/lib`.

```text
/
├── .env                    # Configuración sensible (API Keys)
├── astro.config.mjs        # Configuración principal y de integraciones
├── package.json            # Dependencias
├── vercel.json             # Directivas de enrutamiento y headers para Vercel
└── src/
    ├── components/         # Interfaz de Usuario
    │   ├── Footer.astro
    │   ├── Hero.astro
    │   ├── Loader.astro
    │   ├── RedirectTracker.astro  # Componente para analíticas previas al salto de URL
    │   └── SEO.astro              # Inyección de meta-tags y OpenGraph
    ├── i18n/               # Internacionalización
    │   └── ui.ts           # Literales y descripciones (es/en)
    ├── layouts/
    │   └── Layout.astro    # Envoltorio maestro del HTML (<head>, <body>, navbar)
    ├── lib/
    │   └── notion.ts       # Cliente y transformador de Notion a Markdown/HTML
    ├── styles/
    │   └── global.css      # Reglas base de Tailwind v4 y variables CSS
    └── pages/
        ├── index.astro     # Redirecciona al idioma raíz detectado o por defecto
        ├── 404.astro       # Vista de error
        ├── meet.astro      # Enlace rastreado hacia agendamiento de llamadas
        ├── post-mortem.astro # Enlace largo de post-mortem redirigido
        ├── cv/             # Redirecciones a CVs en Google Docs
        │   ├── en.astro
        │   └── es.astro
        ├── api/            # API REST interna para hidratar cliente o debugging
        │   ├── posts.json.ts
        │   └── posts/
        │       └── [slug].json.ts
        └── [lang]/         # Rutas Multi-Idioma (es/en generadas estáticamente)
            ├── index.astro       # Página de Inicio
            ├── about.astro       # Sobre Mí // Creador de Soluciones
            ├── experience.astro  # Historial Profesional Moderno
            ├── projects.astro    # Portfolio / Casos de Éxito
            ├── blog.astro        # Interfaz de Directorio del Blog
            └── blog/
                └── [slug].astro  # Ruta dinámica que consume el contenido de Notion
```

## Reglas Base del Proyecto

- **Filosofía**: Legibilidad y orden por encima de velocidad e interconexiones complejas.
- **Tipado Fuerte**: Todo nuevo código TypeScript debe respetar las reglas de tipado y evitar el uso de `any`.
- **Estilos**: Uso exclusivo de Tailwind CSS v4 para UI. Configurado en `global.css` como hoja principal.
- **Componentes Pequeños**: Cada componente `.astro` o layout debe tener un propósito singular y claro.
- **Manejo de Logs**: Uso de registro estructurado y baja cardinalidad si se agregan integraciones complejas (ejemplo: `logger.error({ id }, 'Mensaje')`).
- **Idiomas Centralizados**: No usar código "quemado" (hardcoded). Transiciones y traducciones van estrictamente hacia `src/i18n/ui.ts`.
