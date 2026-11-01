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
| Fecha de la fiesta | **Domingo 1 de noviembre de 2026**                                                      |
| Hora               | **22:00**, hora de Bolivia (UTC-4, sin horario de verano) → `2026-11-01T22:00:00-04:00` |
| Hora de cierre     | No hay ("sin hora de cierre")                                                           |
| Lugar              | Casa de Pedro                                                                           |
| Temática           | Ninguna. **No es de disfraces**, aunque sea el finde de Halloween                       |
| Dress code         | Ninguno                                                                                 |
| Vibe               | Fiesta en casa, música full, la joda                                                    |
| Ruta               | `https://pedroanze.com/birthday-24/` (compartir **con** la barra final)                 |

## Ubicación

Pública desde el 18-oct, por decisión de Pedro: va en la página, con mapa embebido y link a Google Maps (sección `#ubicacion`, entre Detalles y la playlist). Ya no se esconde detrás del RSVP.

| Dato         | Valor                                       | Visibilidad                      |
| ------------ | ------------------------------------------- | -------------------------------- |
| Zona         | Barrio Alto Senac                           | **Pública** (en la página)       |
| Link de Maps | `https://maps.app.goo.gl/ZqiDW9G24D8NezQb7` | **Pública** (botón en la página) |
| Referencia   | Parada de la banderita azul                 | **Pública** (en la página)       |
| Coordenadas  | -21.534201, -64.777675                      | **Pública** (mapa embebido)      |

Los datos viven en `lib/content.ts` (`event.location`). La API del RSVP también devuelve `venue` en su respuesta (`lib/venue.server.ts`), pero la página no depende de eso.

## Cosas a saber (quitada de la página, 18-oct)

Sección quitada a pedido de Pedro el 18-oct. Lo que decía: "Sin hora de cierre" (sigue en Detalles), "Llega puntual-ish" (quitado) y "Cualquier duda, con Pedro" (sigue en el footer). "Es con traje" sigue en su tarjeta.

## RSVP

- Campos: **nombre** (obligatorio) + **¿irás con alguien más?** sí/no (obligatorio) + **tu canción para la noche** (opcional).
- Si alguien va con **2 o más personas**, no lo hace por el form: le escribe a Pedro por WhatsApp.
- **No hay fecha límite.** El form está abierto hasta la fiesta.
- Desde el **lunes 2-nov-2026 a las 10:00** (hora de Bolivia), el API responde 410 y deja de entregar la ubicación.
- Si alguien confirma de nuevo con el mismo nombre, se **actualiza** su respuesta (no se duplica).
- Las respuestas caen en Notion (ver abajo).

## Links

| Para qué                           | Link                                                                                                              |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| WhatsApp: voy con 2 o más personas | `https://api.whatsapp.com/send?phone=59179288990&text=Hola%20Pedro%2C%20quiero%20ir%20con%20unos%20amigos%20mas!` |
| WhatsApp: tengo una duda           | `https://api.whatsapp.com/send?phone=59179288990&text=Hola%20Pedro%2C%20tengo%20una%20duda%20sobre%20el%20cumple` |
| Playlist colaborativa (Spotify)    | **Pendiente.** Mientras no esté, `playlistUrl: null` y la sección muestra "link pronto" o se oculta               |

## Notion: lista de confirmados

- Base: **`Birthday 24 · RSVP`**, nueva y separada de la del blog.
- Estado: **creada y conectada** (18-oct-2026). Es la base inline dentro de la página "Cumpleaños Lista", conectada a la integración `blog_pedroanze` (leer, insertar y actualizar).
- Página: `https://app.notion.com/p/anze/Cumplea-os-Lista-3fd97cf93c3c8082b640ef5ec86a26a5`
- Base: `https://app.notion.com/p/3fd97cf93c3c80ee842ef763fa061686`
- Database ID (`NOTION_RSVP_DATABASE_ID`): `3fd97cf93c3c80ee842ef763fa061686`
- Probada de punta a punta en dev: crea la fila, el upsert actualiza sin duplicar y la API devuelve la ubicación. La fila de prueba se archivó.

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

## Pantalla TV

Pantalla de ambiente para la tele, en loop, sin audio ni interacción. Vive en `/birthday-24/tv/` (noindex, fuera del sitemap) y `pedroanze.com/tv` redirige ahí (temporal, 307).

- **Cómo abrirla:** en el Fire TV, abre Silk y escribe `pedroanze.com/tv`. Presiona **OK** para pantalla completa (el aviso se va solo a los 6 s). La pantalla pide wake lock para que no se apague.
- **Frases del ticker, GIFs y paletas:** edita `src/birthday-24/tv/content.ts` (`phrases`, `gifs`, `palettes`). Los GIFs van en `public/birthday-24/` y se listan en `gifs` con su ruta pública (`/birthday-24/nombre.gif`).
- Cambiar `content.ts` o los GIFs necesita **redeploy en Vercel**, igual que el resto de la página.

## Pendientes

- [x] Crear la base de Notion y conectarle la integración
- [x] Agregar `NOTION_RSVP_DATABASE_ID` al `.env` local
- [ ] Agregar `NOTION_RSVP_DATABASE_ID` en Vercel (Production y Preview) antes del deploy
- [ ] Crear la playlist colaborativa de Spotify y pasar el link
- [ ] Elegir una dinámica (opcional, ideas abajo)
- [ ] Diseño con impeccable (fase 3), incluida la og:image de 1200×630
- [ ] Probar el preview en un chat de WhatsApp **antes** de mandar el link a todos
- og.jpg: se regenera con `node scripts/birthday-24-og.mjs` (fuente en src/birthday-24/og/og.html)

## Ideas de dinámica (elegir 0 o 1)

1. **El DJ es el público.** Las canciones del RSVP arman un bloque "pedidos de los invitados" en la noche; en la página se muestra cuántos temas van pedidos (solo el número).
2. **Predicciones para los 25.** Al llegar, cada uno escribe una predicción para Pedro a los 25 y la mete en un frasco. Se abren en el próximo cumple.
3. **Bingo de la noche.** Cartón con cosas que seguro pasan ("alguien llega 'puntual-ish' a la 1am", "suena un reggaetón de 2012", "alguien se acaba su traje antes de medianoche"). Se imprime o se juega desde el celu.
4. **Álbum compartido.** Un QR a un álbum de Google Photos para subir las fotos de la noche; al día siguiente la página muestra el link.

## Pasos manuales de Pedro

1. ~~Crear la base de Notion y conectar `blog_pedroanze`~~ ✅ Hecho (Claude, vía control remoto + API).
2. ~~Activar Insert/Update content en la integración~~ ✅ Ya los tenía.
3. Agrega `NOTION_RSVP_DATABASE_ID=3fd97cf93c3c80ee842ef763fa061686` en Vercel (Production **y** Preview). Ya está en el `.env` local. Después, redeploy.
4. **Playlist:** crea la playlist en Spotify → "Invitar colaboradores" → copia el link. Ojo: el link de invitación puede expirar, así que conviene generarlo cerca de la fecha y actualizarlo si hace falta.
5. **No compartas el link** hasta que el preview (og:image) esté en vivo. WhatsApp lo cachea; si hay que re-compartir, usa `?v=2`.

## Después de la fiesta

- Archivar la base de Notion (o exportarla).
- Borrar `src/birthday-24/`, `src/pages/birthday-24/` y `src/pages/api/birthday-24/`.
- Quitar las entradas de `birthday-24` de `astro.config.mjs` (sitemap), `vercel.json` (header), `src/styles/global.css` (`@source not`), `AGENTS.md`, `DESIGN.md` y `PRODUCT.md` de la raíz.
- Quitar `NOTION_RSVP_DATABASE_ID` de Vercel y del `.env`.
