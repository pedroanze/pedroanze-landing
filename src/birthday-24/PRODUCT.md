# Product

<!-- impeccable:product-schema 1 -->

> **Alcance.** Este PRODUCT.md es solo para `/birthday-24/` (todo lo que vive en `src/birthday-24/`).
> Es un producto aparte, de un solo uso: la invitación al cumple 24 de Pedro.
> El `PRODUCT.md` y el `DESIGN.md` de la raíz del repo describen **otro producto** (el portfolio profesional de Pedro).
> Aquí **no aplican** y sirven como **anti-referencia**: nada de su paleta, tipografía (General Sans / JetBrains Mono), tono, bilingüismo ni "No-Accent Rule".
> Mientras `src/birthday-24/DESIGN.md` no exista, cualquier regla visual heredada de la raíz se ignora.

## Platform

web

## Users

Los amigos y conocidos de Pedro, de unos 20 a 30 años, invitados a su fiesta de cumpleaños. Les llega el link por WhatsApp (grupos o mensaje directo) o por Instagram y lo abren en el celular, casi siempre dentro del navegador in-app de WhatsApp o IG. Vienen a lo que vienen: saber cuándo y dónde es, confirmar rápido y volver después a buscar la ubicación.

El otro usuario es **Pedro**: necesita la lista de quiénes van (y si van con +1) para organizar la fiesta. Esa lista la ve en Notion, no en la página.

## Product Purpose

Una landing de invitación para **Birthday 24**, la fiesta del cumple 24 de Pedro (domingo 1 de noviembre de 2026, 22:00, en su casa).

Tiene éxito si:

- quien abre el link entiende **qué, cuándo y dónde (zona)** en la primera pantalla;
- puede **confirmar en menos de 30 segundos**: nombre + ¿vas con +1? + una canción opcional;
- después de confirmar recibe la **ubicación exacta** y puede abrirla en Google Maps;
- puede sumar temas a la **playlist colaborativa** de Spotify;
- Pedro termina con una lista confiable en Notion.

## Positioning

No es un Evite, ni un Partiful, ni una tarjeta de Canva: es la invitación de Pedro, con su gente y su jerga. Lo que ninguna plantilla puede copiar:

- la ubicación **se gana confirmando** (no está en la página);
- cada confirmación trae una **canción para la noche**;
- el tono es de joda entre amigos bolivianos ("es con traje"), no de evento corporativo.

## Operating Context

- **Se abre en el celular, mobile-first sí o sí.** Navegador in-app de WhatsApp/IG, viewport de 360 a 430 px, una sola mano, a menudo de noche y con poca batería o datos. Desktop es secundario: tiene que verse bien, pero no se diseña para él.
- El link se comparte por WhatsApp, así que **la vista previa (og:image + título + descripción) es la primera impresión**. WhatsApp cachea el preview por URL.
- La gente vuelve a la página el mismo domingo a buscar la ubicación: el estado "ya confirmé" tiene que persistir en el dispositivo.
- Las confirmaciones caen en una base de datos de Notion (`Birthday 24 · RSVP`), que Pedro revisa desde el celular.
- Cualquier cambio de contenido necesita redeploy en Vercel (la página se genera en build).

## Capabilities and Constraints

**Tiene que funcionar:**

- Info de la fiesta: fecha, hora, zona pública, "es con traje", cosas a saber. (dress code quitado de la página a pedido de Pedro, 18-oct)
- Countdown al domingo 1-nov-2026 22:00, hora de Bolivia (UTC-4).
- RSVP: nombre (obligatorio) + ¿vas con +1? (sí/no, obligatorio) + canción (opcional). Si alguien quiere ir con 2 o más personas, se le manda a hablar con Pedro por WhatsApp.
- Ubicación exacta (link de Maps + referencia) que aparece **solo después de confirmar**.
- Link a la playlist colaborativa de Spotify (cuando Pedro la cree).
- Espacio para una dinámica (opcional, todavía no definida).

**No se puede:**

- La ubicación exacta **nunca** va en el HTML ni en el JS estático: solo en la respuesta del API después de un RSVP válido.
- Nada de analytics ni session replay (no hay Mixpanel en esta página).
- Solo español. Aquí no aplica la regla de paridad es/en del sitio.
- No se indexa: `noindex`, fuera del sitemap.
- No se usa nada del sistema visual del sitio profesional (`Layout.astro`, `global.css`, General Sans, JetBrains Mono, loader, footer, theme toggle).

**Terminología:**

- **"Es con traje"**: en Bolivia significa que habrá trago, pero cada uno trae el suyo para que dure toda la noche. No tiene nada que ver con ropa.
- **+1**: un acompañante. Más de uno se coordina con Pedro.

**Abierto (por decidir):**

- La dirección visual. En la planificación Pedro marcó como **preferencia inicial** un flyer de club/neón: fondo negro, un solo acento verde ácido, tipografía condensada gigante, marquee, glitch leve. Es un punto de partida, **no un contrato**: la dirección final se define en el diseño.
- La dinámica de la fiesta.
- El link de la playlist.

## Brand Commitments

- Nombre del evento: **Birthday 24** (Pedro cumple 24). No es "Beer Date".
- Tono: joda entre amigos, tuteo, jerga boliviana natural ("es con traje", "puntual-ish"). Corto, con humor, cero tono LinkedIn y cero lenguaje de "evento corporativo".
- **No es temática ni de disfraces**, aunque cae el finde de Halloween. Nada de calabazas, telarañas ni estética de Halloween.

## Evidence on Hand

Datos reales confirmados por Pedro (detalle en `EVENTO.md`):

- Fecha y hora: domingo 1-nov-2026, 22:00 (hora de Bolivia). El cumple es el miércoles 28-oct.
- Lugar: casa de Pedro. Zona pública: **Barrio Alto Senac**. La ubicación exacta y la referencia son privadas y van detrás del RSVP.
- Cosas a saber: es con traje · sin hora de cierre · llega puntual-ish · cualquier duda, con Pedro. (dress code quitado de la página a pedido de Pedro, 18-oct)
- Contacto: WhatsApp de Pedro (link en `EVENTO.md`).

**No existe todavía (no inventar):** fotos de Pedro, logo del evento, lista de invitados, testimonios, line-up, sponsors, cantidad de asistentes, link de la playlist.

## Product Principles

1. **Confirmar con un pulgar.** El RSVP se completa en una pantalla de celular, con una mano, en menos de 30 segundos. Cualquier campo extra tiene que justificar su lugar.
2. **La primera pantalla responde qué, cuándo y dónde.** Si alguien solo mira el primer viewport, ya sabe que es el cumple de Pedro, el domingo 1-nov a las 22:00, en Alto Senac.
3. **La ubicación se gana.** La dirección exacta es la recompensa de confirmar, y vuelve a aparecer cada vez que esa persona abre la página.
4. **Suena a Pedro con sus amigos, no a Pedro en LinkedIn.**
5. **Desechable por diseño.** Todo vive en `src/birthday-24/` y se borra entero después de la fiesta.

## Accessibility & Inclusion

- Contraste WCAG AA como mínimo, también en estados de error y foco.
- Inputs con `font-size` de 16 px o más (si es menor, iOS hace zoom al enfocar) y tap targets de 44 px o más.
- Respetar `prefers-reduced-motion`: el marquee, el glitch y cualquier animación tienen que poder apagarse.
- El form funciona con teclado y lector de pantalla: labels reales y errores anunciados en una región `aria-live`.
