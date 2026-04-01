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
- Variables de entorno configuradas (crear un archivo `.env` basado en `.env.example` o configurar las claves necesarias `NOTION_TOKEN`, `NOTION_DATABASE_ID`, `PUBLIC_MIXPANEL_TOKEN`).

### Instalación y Ejecución

```bash
# Instalar dependencias
npm install

# Iniciar el servidor local
npm run dev

# Generar versión de producción
npm run build
```

La aplicación estará disponible de forma predeterminada en `http://localhost:4321`.

## Estructura del Proyecto

```text
/
├── public/                 # Assets públicos y estáticos (imágenes, favicons)
├── src/
│   ├── components/         # Componentes UI reutilizables (.astro)
│   ├── i18n/               # Diccionarios y utilidades de internacionalización (ui.ts)
│   ├── layouts/            # Plantillas maestras de diseño estructurado
│   ├── lib/                # Configuración de servicios externos (API de Notion)
│   ├── pages/              # Sistema de enrutamiento basado en archivos
│   │   ├── [lang]/         # Rutas de navegación internacionalizadas (Páginas core)
│   │   ├── api/            # Endpoints generadores de JSON (API del blog)
│   │   └── cv/             # Sistema de redirecciones cortas para currículums
│   └── styles/             # Archivos CSS base y configuración global
├── astro.config.mjs        # Archivo de configuración principal de Astro
├── package.json            # Configuración de dependencias y scripts de NPM
└── vercel.json             # Configuración y directivas de despliegue para Vercel
```

## Reglas Base del Proyecto

- **Filosofía**: Legibilidad y orden por encima de velocidad e interconexiones complejas.
- **Tipado Fuerte**: Todo nuevo código TypeScript debe respetar las reglas de tipado y evitar el uso de `any`.
- **Estilos**: Se utiliza exclusivamente Tailwind CSS v4 para la estilización global de UI.
- **Componentes**: Deben ser de responsabilidad única, manteniendo un diseño limpio e independiente.
- **Manejo de Errores y Logs**: Se requiere implementar logs estructurados y de baja cardinalidad en caso de manejar lógicas complejas o consumos de API (ejemplo: `logger.error({ contexto }, 'Mensaje')`).
- **Commits y PRs**: Seguir un formato de convención convencional en el control de versiones y describir explícitamente el "por qué" de las refactorizaciones.
