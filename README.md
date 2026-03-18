# Plataforma de Curso - Desarrollo de Software Comercial Web

Plataforma educativa desarrollada con Astro, Tailwind CSS 4 y Motion para el curso de Desarrollo de Software Comercial Web.

> **Instructor:** Lic. Pedro Anze

## 🚀 Características

- ⚡ **Astro** - Framework web moderno y rápido
- 🎨 **Tailwind CSS 4** - Framework de utilidades CSS de última generación
- 🎬 **Motion** - Biblioteca de animaciones suaves y fluidas
- 📱 **Responsive Design** - Totalmente adaptable a todos los dispositivos
- 🌞 **Light Mode** - Interfaz limpia y moderna en modo claro
- ⚛️ **React Components** - Componentes interactivos con React

## 🛠️ Instalación

```bash
npm install
```

## 🎯 Desarrollo

Inicia el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:4321`

## 📦 Build

Para crear una versión de producción:

```bash
npm run build
```

## 🔧 Estructura del Proyecto

```
/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navigation.astro
│   │   ├── Hero.tsx
│   │   ├── MisionCurso.tsx
│   │   ├── ResumenCurso.tsx
│   │   ├── CompetenciaCentral.tsx
│   │   ├── DirigidoA.tsx
│   │   ├── ComoUsar.tsx
│   │   ├── AccesosRapidos.tsx
│   │   └── Footer.astro
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── temas.astro
│   │   ├── recursos.astro
│   │   ├── evaluaciones.astro
│   │   └── contacto.astro
│   ├── styles/
│   │   └── global.css
│   └── env.d.ts
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

## 📝 Páginas Disponibles

- **Inicio** (`/`) - Página principal con información del curso
- **Temas** (`/temas`) - Contenidos y unidades del curso
- **Recursos** (`/recursos`) - Materiales y documentos de apoyo
- **Evaluaciones** (`/evaluaciones`) - Cuestionario y proyecto final
- **Contacto** (`/contacto`) - Formulario de contacto con el instructor

## 🔗 Enlaces Cortos (Redirecciones rastreadas en Mixpanel)

- **Post Mortem** (`/post-mortem`) - Redirige a Notion.
- **Llamada / Meet** (`/meet`) - Redirige a Google Calendar.
- **CV Español** (`/cv/es`) - Redirige al currículum en Google Docs (Español).
- **CV Inglés** (`/cv/en`) - Redirige al currículum en Google Docs (Inglés).

## 📝 Personalización

Puedes personalizar:

- **Contenido del curso**: Edita los componentes en `src/components/` y las páginas en `src/pages/`
- **Colores**: Modifica las variables en `src/styles/global.css` dentro de `@theme`
- **Información del instructor**: Actualiza los datos en los componentes correspondientes

## 🌐 Deployment

### Opción 1: Vercel (Recomendado)

1. Instala Vercel CLI (opcional):
   ```bash
   npm i -g vercel
   ```

2. Despliega directamente:
   ```bash
   vercel
   ```

3. O conecta tu repositorio GitHub a [Vercel](https://vercel.com):
   - Ve a vercel.com y crea una cuenta
   - Importa tu proyecto desde GitHub
   - Vercel detectará automáticamente Astro y desplegará

### Opción 2: Netlify

1. Instala Netlify CLI:
   ```bash
   npm i -g netlify-cli
   ```

2. Despliega:
   ```bash
   netlify deploy --prod
   ```

3. O conecta tu repositorio en [Netlify](https://netlify.com)

### Opción 3: Cloudflare Pages

1. Conecta tu repositorio en [Cloudflare Pages](https://pages.cloudflare.com)
2. Configuración de build:
   - Build command: `npm run build`
   - Build output: `dist`

Este proyecto se puede desplegar fácilmente en:

- **Vercel** ⭐ (Recomendado)
- **Netlify**
- **Cloudflare Pages**
- **Astro Hosting**

## 📄 Licencia

MIT

