# Birthday 24: spec técnica (fase 2)

Spec para el agente que implementa la **fase 2: ruta + backend, sin diseño**.

Antes de tocar código, lee en este orden:

1. `AGENTS.md` (raíz): comandos, convenciones y quirks del repo.
2. `src/birthday-24/EVENTO.md`: datos de la fiesta (fuente de verdad del copy).
3. `src/birthday-24/PRODUCT.md`: para quién es y qué no se puede hacer.

## Fases

| Fase  | Qué                                                                                           | Quién                    |
| ----- | --------------------------------------------------------------------------------------------- | ------------------------ |
| 1     | MDs (`PRODUCT.md`, `EVENTO.md`, este `SPEC.md`)                                               | Claude ✅                |
| **2** | **Ruta + backend + configuración, sin diseño**                                                | **Antigravity vía Orca** |
| 3     | Diseño visual con impeccable (`--target src/birthday-24/`), og:image, `DESIGN.md` del feature | Por decidir              |

## Alcance de la fase 2

**Entra:**

- La ruta `/birthday-24/` con markup **semántico, mobile-first y sin diseño**. La única hoja es una base mínima para que se pueda usar en el celular (ver "CSS").
- El API de RSVP, que guarda en Notion y revela la ubicación.
- Countdown y RSVP funcionando (JS de cliente).
- La configuración: noindex, sitemap y aislamiento de Tailwind.

**No entra (es de la fase 3; no lo hagas):**

- colores, fuentes, tipografía display, marquee, glitch, animaciones, ilustraciones;
- og:image;
- decisiones de layout más allá de "una columna legible".

**Tampoco:**

- No hagas commits ni push.
- No toques `src/lib/notion.ts`, `Layout.astro`, `SEO.astro`, `src/i18n/ui.ts` ni nada del sitio profesional, salvo los archivos de configuración listados abajo.
- No instales dependencias nuevas.

## Estructura de archivos

```
src/birthday-24/
  PRODUCT.md  EVENTO.md  SPEC.md        ← ya existen (fase 1)
  Page.astro                             ← NUEVO: documento HTML completo
  components/
    Countdown.astro                      ← NUEVO
    Rsvp.astro                           ← NUEVO
  lib/
    content.ts                           ← NUEVO: copy + datos públicos
    venue.server.ts                      ← NUEVO: ubicación privada (solo la importa el API)
    rsvp.server.ts                       ← NUEVO: cliente Notion + upsert
  styles/
    birthday-24.css                      ← NUEVO: segunda entrada de Tailwind, aislada
src/pages/birthday-24/index.astro        ← NUEVO: wrapper de 2 líneas
src/pages/api/birthday-24/rsvp.json.ts   ← NUEVO: POST
```

**Modificados:** `src/styles/global.css`, `astro.config.mjs`, `vercel.json`.

Usa el alias `@/` → `src/` (por ejemplo `@/birthday-24/lib/content`).

### Regla de privacidad (crítica)

La ubicación exacta (`mapsUrl`, `reference`) **nunca** puede terminar en HTML ni JS estáticos.

- `lib/venue.server.ts` **solo** lo importa `src/pages/api/birthday-24/rsvp.json.ts`.
- Ningún `.astro` ni `content.ts` lo importa, ni directa ni indirectamente.
- Ponle un comentario de cabecera que lo diga.

## Archivos en detalle

### `src/pages/birthday-24/index.astro`

```astro
---
import Page from "@/birthday-24/Page.astro";
---

<Page />
```

Se prerenderiza (es el default en `output: 'hybrid'`). Genera `/birthday-24/index.html`.

### `lib/content.ts`

Todo el copy y los datos **públicos**. El copy va aquí y no en `src/i18n/ui.ts`, **a propósito**: la página es solo en español, y las keys de `ui.ts` se tipan desde `en` y llevan clases del sitio.

```ts
export const event = {
  name: "Birthday 24",
  age: 24,
  startsAt: "2026-11-01T21:00:00-04:00", // hora Bolivia (UTC-4, sin DST)
  startsAtMs: 1793581200000, // = Date.parse(startsAt); dom 21:00 La Paz = 2026-11-02T01:00Z
  rsvpClosesAt: "2026-11-02T10:00:00-04:00", // después de esto el API responde 410
  zone: "Barrio Alto Senac",
  whatsappPlusTwoUrl:
    "https://api.whatsapp.com/send?phone=59172988990&text=Hola%20Pedro%2C%20quiero%20ir%20con%20unos%20amigos%20mas!",
  whatsappQuestionUrl:
    "https://api.whatsapp.com/send?phone=59172988990&text=Hola%20Pedro%2C%20tengo%20una%20duda%20sobre%20el%20cumple",
  playlistUrl: null as string | null, // pendiente: link de invitación de la playlist colaborativa
  dynamic: null as { title: string; body: string } | null, // opcional, por definir
};
```

Además, un objeto `copy` con los textos de la página. Usa este **borrador funcional** (la fase 3 puede reescribirlo con el diseño; no inventes datos que no estén en `EVENTO.md`):

| Clave             | Texto                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------ |
| kicker            | "Pedro cumple 24"                                                                                |
| title             | "Birthday 24"                                                                                    |
| when              | "Domingo 1 de noviembre · 21:00"                                                                 |
| ctaConfirm        | "Confirmo que voy"                                                                               |
| ctaSeeLocation    | "Ver la ubicación" (cuando ya confirmó)                                                          |
| countdownFallback | "DOM 01.11 · 21:00"                                                                              |
| countdownLive     | "Ya empezó. Te estamos esperando"                                                                |
| countdownOver     | "La fiesta ya fue. Gracias por venir"                                                            |
| info.date         | "Domingo 1-nov"                                                                                  |
| info.time         | "21:00, sin hora de cierre"                                                                      |
| info.place        | "Casa de Pedro, Barrio Alto Senac. La ubicación exacta te llega al confirmar"                    |
| info.dress        | "Sin dress code. Es el finde de Halloween, pero **no** es de disfraces"                          |
| traje.title       | "Es con traje"                                                                                   |
| traje.body        | "Habrá trago, pero trae el tuyo para que dure toda la noche"                                     |
| notes             | ["Llega puntual-ish", "No vengas disfrazado", "Sin hora de cierre", "Cualquier duda, con Pedro"] |
| playlist.title    | "Pon tu música"                                                                                  |
| playlist.body     | "Súmate a la playlist colaborativa y agrega tus temas"                                           |
| playlist.pending  | "Link pronto"                                                                                    |
| rsvp.title        | "¿Vas?"                                                                                          |
| rsvp.name         | "Nombre y apellido"                                                                              |
| rsvp.plusOne      | "¿Vas con +1?" (Sí / No)                                                                         |
| rsvp.plusTwo      | "¿Vas con 2 o más? Escríbele a Pedro" → `whatsappPlusTwoUrl`                                     |
| rsvp.song         | "Tu canción para la noche (opcional)"                                                            |
| rsvp.submit       | "Confirmar"                                                                                      |
| rsvp.sending      | "Enviando…"                                                                                      |
| rsvp.done         | "Estás en la lista, {nombre}"                                                                    |
| rsvp.mapsCta      | "Abrir en Google Maps"                                                                           |
| rsvp.change       | "Cambiar mi respuesta"                                                                           |
| rsvp.changeHint   | "Si confirmas de nuevo con el mismo nombre, se actualiza tu respuesta"                           |
| rsvp.errorGeneric | "Algo falló. Intenta de nuevo o escríbele a Pedro" → `whatsappQuestionUrl`                       |
| rsvp.errorName    | "Pon tu nombre (mínimo 2 letras)"                                                                |
| rsvp.errorPlusOne | "Dinos si vas con +1"                                                                            |
| rsvp.closed       | "Las confirmaciones ya cerraron"                                                                 |
| footer            | "Cualquier duda, con Pedro" → `whatsappQuestionUrl`                                              |

### `lib/venue.server.ts`

```ts
// SERVER-ONLY: solo lo importa src/pages/api/birthday-24/rsvp.json.ts.
// Nunca importar desde .astro, componentes ni content.ts: la ubicación no puede llegar al HTML/JS estático.
export const venue = {
  zone: "Barrio Alto Senac",
  reference: "Parada de la banderita azul",
  mapsUrl: "https://maps.app.goo.gl/ZqiDW9G24D8NezQb7",
};
```

### `lib/rsvp.server.ts`

Lleva su propio cliente de Notion; el de `src/lib/notion.ts` no se exporta y se mantiene de solo lectura. Versión instalada: `@notionhq/client` **2.2.1** (Notion-Version por defecto `2022-06-28`).

```ts
import { Client } from "@notionhq/client";

const notion = new Client({
  auth: import.meta.env.NOTION_RSVP_TOKEN ?? import.meta.env.NOTION_TOKEN,
  timeoutMs: 8000,
});
const DATABASE_ID = import.meta.env.NOTION_RSVP_DATABASE_ID;
const rt = (content: string) => (content ? [{ text: { content } }] : []);

// Nombre normalizado para el upsert: sin tildes, en minúsculas, solo letras/números
export const toKey = (name: string) =>
  name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

export const upsertRsvp = async ({
  name,
  plusOne,
  song,
}: {
  name: string;
  plusOne: boolean;
  song: string;
}) => {
  if (!DATABASE_ID) throw new Error("NOTION_RSVP_DATABASE_ID missing");
  const key = toKey(name);
  const { results } = await notion.databases.query({
    database_id: DATABASE_ID,
    filter: { property: "Clave", rich_text: { equals: key } },
    page_size: 1,
  });
  const base = {
    Nombre: { title: rt(name) },
    "+1": { checkbox: plusOne },
    ...(song ? { Canción: { rich_text: rt(song) } } : {}), // una canción vacía no borra la anterior
  };
  if (results[0]) {
    await notion.pages.update({ page_id: results[0].id, properties: base });
    return { updated: true };
  }
  await notion.pages.create({
    parent: { database_id: DATABASE_ID },
    properties: { ...base, Clave: { rich_text: rt(key) } },
  });
  return { updated: false };
};
```

- Los nombres de columna (`Nombre`, `+1`, `Canción`, `Clave`) tienen que coincidir **exacto** con la base (ver `EVENTO.md`).
- Si TypeScript se queja de los unions de `properties`, escribe el objeto inline en cada llamada o tipalo con `UpdatePageParameters["properties"]` de `@notionhq/client/build/src/api-endpoints`. **Nada de `any`.**

### `src/pages/api/birthday-24/rsvp.json.ts`

- Lleva la extensión `.json` para seguir el patrón de `src/pages/api/posts.json.ts`, y porque con `trailingSlash: true` Vercel no redirige rutas con extensión. Un POST sin extensión recibiría un 308.
- Solo exporta `POST`. Lleva `export const prerender = false`.

```ts
import type { APIRoute } from "astro";
import { isNotionClientError } from "@notionhq/client";
import { upsertRsvp } from "@/birthday-24/lib/rsvp.server";
import { venue } from "@/birthday-24/lib/venue.server";
import { event } from "@/birthday-24/lib/content";

export const prerender = false;

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });

// Quita caracteres de control, colapsa espacios y corta en max+1 para poder detectar "muy largo"
const clean = (v: unknown, max: number) =>
  typeof v === "string"
    ? v
        .replace(/[\u0000-\u001f\u007f]/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, max + 1)
    : "";

export const POST: APIRoute = async ({ request }) => {
  if (Date.now() > Date.parse(event.rsvpClosesAt))
    return json(410, { ok: false, error: "closed" });
  if (!request.headers.get("content-type")?.includes("application/json"))
    return json(415, { ok: false, error: "unsupported" });
  const raw = await request.text();
  if (raw.length > 2048) return json(413, { ok: false, error: "too_large" });

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return json(400, { ok: false, error: "bad_json" });
  }

  // Honeypot: OK falso, no se guarda nada y no se revela la ubicación
  if (clean(body.website, 200)) return json(200, { ok: true });

  const name = clean(body.name, 60);
  const song = clean(body.song, 120);
  if (name.length < 2 || name.length > 60)
    return json(400, { ok: false, error: "name" });
  if (song.length > 120) return json(400, { ok: false, error: "song" });
  if (typeof body.plusOne !== "boolean")
    return json(400, { ok: false, error: "plusOne" });

  try {
    const { updated } = await upsertRsvp({ name, plusOne: body.plusOne, song });
    return json(200, { ok: true, updated, venue });
  } catch (error) {
    const code = isNotionClientError(error) ? error.code : "unknown"; // nunca loguear nombres (PII)
    console.error(
      { code },
      "Birthday 24: no se pudo guardar el RSVP en Notion",
    );
    return json(502, { ok: false, error: "storage" });
  }
};
```

**Contrato:**

| Caso                            | Status | Body                                                                  |
| ------------------------------- | ------ | --------------------------------------------------------------------- |
| OK                              | 200    | `{ ok: true, updated: boolean, venue: { zone, reference, mapsUrl } }` |
| Honeypot lleno                  | 200    | `{ ok: true }` (sin `venue`, no guarda)                               |
| Validación                      | 400    | `{ ok: false, error: "name" \| "song" \| "plusOne" \| "bad_json" }`   |
| Después de `rsvpClosesAt`       | 410    | `{ ok: false, error: "closed" }`                                      |
| Body > 2 KB                     | 413    | `{ ok: false, error: "too_large" }`                                   |
| No es JSON                      | 415    | `{ ok: false, error: "unsupported" }`                                 |
| Notion falla o falta el env var | 502    | `{ ok: false, error: "storage" }`, **sin `venue`**                    |

- Si Notion falla **no** se revela la ubicación: si no, una integración mal configurada perdería todos los RSVP mientras los invitados ven "éxito".
- Que solo acepte JSON hace que un POST cross-site dispare un preflight CORS que falla (no se exporta `OPTIONS`). Eso basta como anti-spam básico, junto con el honeypot.

### `Page.astro`

Es un documento HTML **propio**. **No** usa `Layout.astro`, `SEO.astro`, `global.css`, `Loader`, `Footer` ni Mixpanel (el session replay grabaría el form).

**`<head>`:**

- `<html lang="es">`, `charset`, `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`.
- `<title>Birthday 24 · Pedro</title>` y `description`: "Domingo 1 de noviembre, 21:00. Es con traje. Confirma y te llega la ubicación." (sin la ubicación exacta).
- `<meta name="robots" content="noindex, nofollow">`. **Sin** canonical ni hreflang.
- `<meta name="theme-color" content="#000000">`.
- Open Graph y Twitter **con texto, sin imagen todavía** (la og:image es de la fase 3): `og:type=website`, `og:title`, `og:description`, `og:url=https://pedroanze.com/birthday-24/` (con barra), `og:locale=es_BO`, `twitter:card=summary_large_image`.
- `<link rel="icon" href="/favicon.ico">`.
- Importa `./styles/birthday-24.css`.

**`<body>`:** una sola columna, mobile-first. Secciones en este orden, con `id` y `data-section` **estables** para que la fase 3 diseñe encima sin tocar la lógica:

| #   | `id` / `data-section` | Contenido                                                                                                                              |
| --- | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `hero`                | kicker, título "Birthday 24", fecha y hora, CTA `<a href="#rsvp" data-cta>`. Si hay un RSVP guardado, el CTA cambia a `ctaSeeLocation` |
| 2   | `countdown`           | `<Countdown />`                                                                                                                        |
| 3   | `info`                | Lista de definiciones (`<dl>`): fecha, hora, lugar (zona + "la ubicación exacta te llega al confirmar"), dress code                    |
| 4   | `traje`               | "Es con traje" + explicación                                                                                                           |
| 5   | `notes`               | `<ul>` de cosas a saber; "Cualquier duda, con Pedro" enlaza a `whatsappQuestionUrl`                                                    |
| 6   | `playlist`            | Si hay `playlistUrl`: un link-botón (`target="_blank" rel="noopener"`). Si es `null`: el texto `playlist.pending`                      |
| 7   | `rsvp`                | `<Rsvp />`                                                                                                                             |
| 8   | `dynamic`             | Se renderiza **solo** si `event.dynamic` no es `null`                                                                                  |
| 9   | `footer`              | Una línea: "Cualquier duda, con Pedro". **Sin** links al sitio profesional                                                             |

### `components/Countdown.astro`

- Markup: un `<time datetime={event.startsAt} data-countdown data-target={event.startsAtMs}>` con el fallback del servidor (`countdownFallback`) adentro. Así, sin JS, igual se ve la fecha.
- Script (bundled, un `init()` que corre una vez; no hay ViewTransitions en esta página):
  - Cada 1 s calcula `target - Date.now()` y pinta días, horas, minutos y segundos (cada número en su propio `<span data-unit="d|h|m|s">`, con dos dígitos).
  - Estados en `data-state` del contenedor:
    - `before`: falta para que empiece;
    - `live`: de 0 a 8 h después del inicio, muestra `countdownLive`;
    - `after`: más de 8 h después, muestra `countdownOver`.
  - **Nunca** uses `toLocaleString` ni `Intl` con la zona del visitante. La cuenta es en epoch ms, así que es correcta en cualquier zona horaria.
  - Respeta `prefers-reduced-motion` (no animes cambios; actualizar números está bien).

### `components/Rsvp.astro`

**Form** (`<form id="rsvp-form" novalidate>`, sin `action`):

- `name`: `<input type="text" name="name" required minlength="2" maxlength="60" autocomplete="name">` con `<label>` real (`rsvp.name`).
- `plusOne`: un `<fieldset>` con `<legend>` (`rsvp.plusOne`) y dos `<input type="radio" name="plusOne" value="yes|no" required>`.
- Debajo de los radios, el link `rsvp.plusTwo` → `whatsappPlusTwoUrl`.
- `song`: `<input type="text" name="song" maxlength="120">`, opcional.
- **Honeypot:** `<input type="text" name="website" tabindex="-1" autocomplete="off">` dentro de un contenedor fuera de pantalla (`position:absolute; left:-9999px`), con `aria-hidden="true"`. **No** uses `display:none`.
- Botón `type="submit"`.
- Una región `<p role="status" aria-live="polite">` para estados y errores.

**Estado revelado** (`<div data-rsvp-done hidden>`):

- "Estás en la lista, {nombre}";
- la zona y la referencia;
- `<a data-maps target="_blank" rel="noopener">` con `rsvp.mapsCta`;
- un botón "Cambiar mi respuesta" que vuelve a mostrar el form con los valores precargados;
- `rsvp.changeHint`.

**Script:**

1. Al cargar, lee `localStorage["birthday24:rsvp"]` **dentro de try/catch** y valida la forma (`{ v: 1, name: string, plusOne: boolean, song: string, venue: { zone, reference, mapsUrl } }`). Si es válida, muestra el estado revelado y cambia el CTA del hero (`[data-cta]`) a `ctaSeeLocation`.
2. Al enviar:
   - valida en el cliente (nombre de 2 o más caracteres, radio elegido) y muestra el error en la región `aria-live`, con foco en el campo;
   - `fetch("/api/birthday-24/rsvp.json", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, plusOne: value === "yes", song, website }) })` con un **timeout de 10 s** (`AbortController`);
   - el botón queda deshabilitado y con el texto `rsvp.sending` mientras se envía.
3. Respuestas:
   - **200 con `venue`:** guarda en localStorage (try/catch) y muestra el estado revelado.
   - **200 sin `venue`** (honeypot): muestra un "listo" genérico y no revela nada.
   - **400:** el error del campo.
   - **410:** `rsvp.closed`.
   - **Cualquier otra cosa o timeout:** `rsvp.errorGeneric` con el link de WhatsApp.
4. **Seguridad del render:**
   - todo el texto dinámico se pinta con `textContent`, nunca con `innerHTML`;
   - el `href` de Maps solo se pone si `mapsUrl` empieza con `https://maps.app.goo.gl/` o con `https://www.google.com/maps`.

### `styles/birthday-24.css`

Es una segunda entrada de Tailwind v4, **aislada** del sitio:

```css
@import "tailwindcss" source(none);
@source "../**/*.{astro,ts}";

@theme {
  /* vacío a propósito: tokens de color y fuentes = fase 3 (impeccable) */
}

@layer base {
  /* Base mínima de usabilidad, sin decisiones de diseño */
  html {
    -webkit-text-size-adjust: 100%;
  }
  body {
    margin: 0;
    font-family: system-ui, sans-serif;
    line-height: 1.5;
  }
  main {
    max-width: 32rem;
    margin-inline: auto;
    padding: 1rem max(1rem, env(safe-area-inset-right)) 2rem
      max(1rem, env(safe-area-inset-left));
  }
  input,
  button {
    font: inherit;
    font-size: max(16px, 1rem);
  }
  button,
  [data-cta],
  input[type="text"] {
    min-height: 44px;
  }
}
```

**Por qué `source(none)`:**

- Sin `source(none)`, esta entrada metería todas las utilidades del sitio entero.
- Sin el `@source not` de abajo (en `global.css`), las utilidades de la fiesta se colarían en el CSS del sitio profesional, que carga en todas las páginas.

## Configuración del repo

**`src/styles/global.css`.** Debajo de `@import "tailwindcss";`, agrega:

```css
@source not "../birthday-24";
```

**`astro.config.mjs`.** En el `filter` del sitemap, agrega `!page.includes('/birthday-24') &&`. **No** la agregues a `customPages`.

**`vercel.json`.** En `headers`, agrega (el mismo patrón que `/talks/(.*)`):

```json
{
  "source": "/birthday-24/(.*)",
  "headers": [{ "key": "X-Robots-Tag", "value": "noindex, nofollow" }]
}
```

**No** toques `public/robots.txt`. Si se bloquea la ruta, el crawler de WhatsApp no podría leer el preview y Google nunca vería el `noindex`.

## Variables de entorno

| Var                       | Para qué                                             | Dónde                                  |
| ------------------------- | ---------------------------------------------------- | -------------------------------------- |
| `NOTION_RSVP_DATABASE_ID` | ID de la base `Birthday 24 · RSVP` (ver `EVENTO.md`) | `.env` + Vercel (Production y Preview) |
| `NOTION_RSVP_TOKEN`       | Opcional. Si no existe, se usa `NOTION_TOKEN`        | Igual que arriba                       |

- Tienen que existir **en build**: Astro reemplaza `import.meta.env.X` solo para las keys presentes durante el build.
- Si `NOTION_RSVP_DATABASE_ID` todavía no existe, el API tiene que responder **502 `storage`** y no romper el build.

## Verificación (criterios de aceptación)

Corre todo esto y reporta el resultado de cada punto en el `worker_done`:

1. **Formato y lint:**
   - `npx prettier --write` sobre cada archivo nuevo o tocado;
   - `npx eslint <archivos>` sin errores nuevos (`npm run lint` global tiene 14 errores preexistentes en otras partes: no los arregles).
2. **Build:** `npm run build` pasa. Usa siempre `npm run build`, no `astro build` (corre `scripts/fix-vercel-runtime.mjs`).
3. **Privacidad:** `grep -rn "ZqiDW9G24D8NezQb7\|banderita" dist .vercel/output/static` no encuentra nada. Solo puede aparecer bajo `.vercel/output/functions/`.
4. **Sitemap:** ningún `dist/sitemap-*.xml` contiene `birthday-24`.
5. **Dev:** `npm run dev` → `http://localhost:4321/birthday-24/` carga.
   - El `/` da 404 en dev; es normal, ver `AGENTS.md`.
   - `http://localhost:4321/es/` se ve igual que antes, sin estilos de la fiesta.
6. **API en dev**, con `curl -s -i -X POST http://localhost:4321/api/birthday-24/rsvp.json -H 'Content-Type: application/json' -d '<body>'`:
   - `{"name":"A","plusOne":false}` → 400 `name`
   - `{"name":"Test Borrar","plusOne":"si"}` → 400 `plusOne`
   - `{"name":"Test Borrar","plusOne":false,"website":"x"}` → 200 sin `venue`
   - sin el header `Content-Type: application/json` → 415
   - `{"name":"Test Borrar","plusOne":false}`:
     - **sin** `NOTION_RSVP_DATABASE_ID` → 502 `storage`;
     - **con** la base configurada → 200 con `venue`, y otra vez → `updated: true`. Después, borra la fila de prueba en Notion (o avisa al coordinador para que la borre).
7. **Mobile:** captura con Chrome headless a 390×844 y a 1440×900:

   ```
   "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --window-size=390,844 --screenshot=/tmp/b24-mobile.png http://localhost:4321/birthday-24/
   ```

   Sin scroll horizontal, inputs de 16 px o más, todo usable con el pulgar.

8. **Flujo en el navegador:** confirmar → aparece la ubicación → recargar → sigue apareciendo (localStorage) → "Cambiar mi respuesta" funciona.

Si algo no cierra, o una decisión no está en estos MDs, **pregunta al coordinador** (orchestration ask) en vez de inventar.
