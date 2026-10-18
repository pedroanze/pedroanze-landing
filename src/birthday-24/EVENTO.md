# Birthday 24: datos del evento

Fuente de verdad de **la info de la fiesta**. El copy de la landing (`lib/content.ts`) sale de aquí.
Si cambia algo, se actualiza aquí primero.

- Contexto de producto para el diseño: `PRODUCT.md`
- Spec técnica: `SPEC.md`

> Cualquier cambio en la página (copy, links, playlist) **necesita redeploy en Vercel** para salir en vivo.

## La fiesta

| Campo              | Valor                                                                                   |
| ------------------ | --------------------------------------------------------------------------------------- |
| Nombre             | **Birthday 24**                                                                         |
| Motivo             | Pedro cumple 24 el **miércoles 28-oct-2026**                                            |
| Fecha de la fiesta | **Domingo 1-nov-2026**                                                                  |
| Hora               | **21:00**, hora de Bolivia (UTC-4, sin horario de verano) → `2026-11-01T21:00:00-04:00` |
| Hora de cierre     | No hay ("sin hora de cierre")                                                           |
| Lugar              | Casa de Pedro                                                                           |
| Temática           | Ninguna. **No es de disfraces**, aunque sea el finde de Halloween                       |
| Dress code         | Ninguno                                                                                 |
| Vibe               | Fiesta en casa, música full, la joda                                                    |
| Ruta               | `https://pedroanze.com/birthday-24/` (compartir **con** la barra final)                 |

## Ubicación

| Dato         | Valor                                       | Visibilidad                                                |
| ------------ | ------------------------------------------- | ---------------------------------------------------------- |
| Zona         | Barrio Alto Senac                           | **Pública** (va en la página)                              |
| Link de Maps | `https://maps.app.goo.gl/ZqiDW9G24D8NezQb7` | **Privada**: solo en la respuesta del API después del RSVP |
| Referencia   | Parada de la banderita azul                 | **Privada**: solo después del RSVP                         |

En el código, la ubicación privada vive **solo** en `lib/venue.server.ts`, que importa únicamente el API route.

## Cosas a saber (van en la página)

- **Es con traje.** Habrá trago, pero trae el tuyo para que dure toda la noche.
- **No vengas disfrazado.** Es el finde de Halloween, pero esta fiesta no es temática.
- **Sin hora de cierre.**
- **Llega puntual-ish.**
- **Cualquier duda, con Pedro** (link a WhatsApp).

## RSVP

- Campos: **nombre** (obligatorio) + **¿vas con +1?** sí/no (obligatorio) + **tu canción para la noche** (opcional).
- Si alguien va con **2 o más personas**, no lo hace por el form: le escribe a Pedro por WhatsApp.
- **No hay fecha límite.** El form está abierto hasta la fiesta.
- Desde el **lunes 2-nov-2026 a las 10:00** (hora de Bolivia), el API responde 410 y deja de entregar la ubicación.
- Si alguien confirma de nuevo con el mismo nombre, se **actualiza** su respuesta (no se duplica).
- Las respuestas caen en Notion (ver abajo).

## Links

| Para qué                           | Link                                                                                                              |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| WhatsApp: voy con 2 o más personas | `https://api.whatsapp.com/send?phone=59172988990&text=Hola%20Pedro%2C%20quiero%20ir%20con%20unos%20amigos%20mas!` |
| WhatsApp: tengo una duda           | `https://api.whatsapp.com/send?phone=59172988990&text=Hola%20Pedro%2C%20tengo%20una%20duda%20sobre%20el%20cumple` |
| Playlist colaborativa (Spotify)    | **Pendiente.** Mientras no esté, `playlistUrl: null` y la sección muestra "link pronto" o se oculta               |

## Notion: lista de confirmados

- Base: **`Birthday 24 · RSVP`**, nueva y separada de la del blog.
- Estado: **pendiente de crear** (ver "Pasos manuales").
- URL: _(pendiente)_
- Database ID (`NOTION_RSVP_DATABASE_ID`): _(pendiente: es el ID de 32 caracteres que sale en la URL, no el `collection://`)_

Schema. **No renombrar columnas**, porque el código depende de estos nombres:

| Columna       | Tipo             | Notas                                                                                                |
| ------------- | ---------------- | ---------------------------------------------------------------------------------------------------- |
| `Nombre`      | Title            | Lo que escribió la persona                                                                           |
| `+1`          | Checkbox         | ¿Va con acompañante?                                                                                 |
| `Canción`     | Text             | Opcional                                                                                             |
| `Clave`       | Text             | Nombre normalizado (sin tildes, en minúsculas) para el upsert. Lo escribe la API, no se edita a mano |
| `Creado`      | Created time     | Automático                                                                                           |
| `Actualizado` | Last edited time | Automático                                                                                           |

Total de personas = filas + filas con `+1` marcado.

## Pendientes

- [ ] Crear la base de Notion y conectarle la integración (ver "Pasos manuales")
- [ ] Agregar `NOTION_RSVP_DATABASE_ID` al `.env` y a Vercel
- [ ] Crear la playlist colaborativa de Spotify y pasar el link
- [ ] Elegir una dinámica (opcional, ideas abajo)
- [ ] Diseño con impeccable (fase 3), incluida la og:image de 1200×630
- [ ] Probar el preview en un chat de WhatsApp **antes** de mandar el link a todos

## Ideas de dinámica (elegir 0 o 1)

1. **El DJ es el público.** Las canciones del RSVP arman un bloque "pedidos de los invitados" en la noche; en la página se muestra cuántos temas van pedidos (solo el número).
2. **Predicciones para los 25.** Al llegar, cada uno escribe una predicción para Pedro a los 25 y la mete en un frasco. Se abren en el próximo cumple.
3. **Bingo de la noche.** Cartón con cosas que seguro pasan ("alguien llega 'puntual-ish' a la 1am", "suena un reggaetón de 2012", "alguien se acaba su traje antes de medianoche"). Se imprime o se juega desde el celu.
4. **Álbum compartido.** Un QR a un álbum de Google Photos para subir las fotos de la noche; al día siguiente la página muestra el link.

## Pasos manuales de Pedro

1. **Crear la base de Notion.** El conector de Notion de Claude respondió 401 (token vencido), y la integración del sitio (`blog_pedroanze`) solo ve la base del blog, así que no puede crear páginas. Hay dos caminos:
   - **A (recomendado):** crea una página vacía "Birthday 24" en Notion → ••• → Connections → agrega **blog_pedroanze** → pásale el link a Claude. Claude crea la base adentro con la API del sitio, y la integración queda con acceso automáticamente.
   - **B:** reconecta Notion en claude.ai (Settings → Connectors) y Claude la crea con el MCP. Después igual hay que conectar **blog_pedroanze** a la base.
2. En la integración (notion.so/profile/integrations → blog_pedroanze → Capabilities), activa **Insert content** y **Update content**. Hoy probablemente es solo de lectura, y el RSVP daría 403.
3. Agrega `NOTION_RSVP_DATABASE_ID=<id>` al `.env` y en Vercel (Production **y** Preview). Después, redeploy.
4. **Playlist:** crea la playlist en Spotify → "Invitar colaboradores" → copia el link. Ojo: el link de invitación puede expirar, así que conviene generarlo cerca de la fecha y actualizarlo si hace falta.
5. **No compartas el link** hasta que el preview (og:image) esté en vivo. WhatsApp lo cachea; si hay que re-compartir, usa `?v=2`.

## Después de la fiesta

- Archivar la base de Notion (o exportarla).
- Borrar `src/birthday-24/`, `src/pages/birthday-24/` y `src/pages/api/birthday-24/`.
- Quitar las entradas de `birthday-24` de `astro.config.mjs` (sitemap), `vercel.json` (header), `src/styles/global.css` (`@source not`), `AGENTS.md`, `DESIGN.md` y `PRODUCT.md` de la raíz.
- Quitar `NOTION_RSVP_DATABASE_ID` de Vercel y del `.env`.
