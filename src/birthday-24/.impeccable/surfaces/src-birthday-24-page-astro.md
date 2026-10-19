---
version: 1
slug: "src-birthday-24-page-astro"
primary_target: "src/birthday-24/Page.astro"
related_targets:
  [
    "src/birthday-24/components/Rsvp.astro",
    "src/birthday-24/components/Countdown.astro",
    "src/birthday-24/styles/birthday-24.css",
  ]
---

# Birthday 24 · /birthday-24/

**Scope:** la invitación completa en `src/birthday-24/` (Page.astro, components, styles) más la og:image. Modo **Persuade**: el invitado entiende y confirma.

**Audiencia y escena:** amigos de Pedro, de 20 a 30 años, que abren el link desde WhatsApp de noche, en el celular, con una mano. **Mobile-first ante todo** (390×844); desktop es secundario.

**Acción:** confirmar (nombre + ¿+1? + canción opcional) y recibir la ubicación.

**Restricciones de Pedro (vinculantes):**

- **Paleta oscura de fiesta.** Nada de blancos, cremas ni pasteles, ni superficies claras. Es una fiesta, no una mesa de té.
- **Solo en español.** El copy juega **poco** con el mar: el mar es lo visual y el texto sigue siendo joda directa, con 1 o 2 guiños como "toca el agua".
- **La canción va en el dock** como chip opcional ("+ tu canción"); confirmar sigue siendo un solo toque.
- **Privacidad:** la ubicación exacta solo llega desde el API, después del RSVP.

## Direction contract

**THESIS:** La invitación es el mar de noche: oscuro hasta que lo tocas, y tu estela de luz se vuelve el mapa a la casa de Pedro. Rechaza la tarjeta de invitación centrada (Evite/Partiful) y el flyer de boliche negro + neón con decoración muerta: aquí la luz _hace_ algo (responde al dedo y revela la ubicación).

**OWN-WORLD:**

- **Fondo y superficies:** casi negro (`#040A06`) con superficies de verde musgo oscuro (`#0A1A10`, `#10261A`). Nada claro.
- **Verde neón** (`#39FF14`): color dominante (título "24", CTA, título del RSVP, tarjeta "Es con traje").
- **Lima ácida** (`#C6FF00`): el choque (kicker, dígitos del countdown, enlaces, sombra dura de los CTA, waypoint).
- **Violeta UV** (`#7B2BFF`): soporte (bordes, separadores, sombra del RSVP, botón de playlist).
- **Texto:** verde muy pálido (`#DDEFE3`). **Nunca** `#fff` puro.
- **Material:** partículas neón en canvas de fondo (luz UV de pista). No plancton azul.
- **Tipografía:** Unbounded 800/900 en mayúsculas para display y CTA; Archivo 500-700 para cuerpo y etiquetas. Nada thin ni light.
- **Forma:** radio 0, bordes duros de 2 px, sombras desplazadas sin blur. El glow solo en el "24" y el título del RSVP.

**STORY:**

1. El invitado abre el link desde WhatsApp y en una sola pantalla sabe qué, cuándo y en qué zona.
2. Toca el agua y la noche responde.
3. Confirma en el dock.
4. El plancton converge en una estela que fluye hasta un punto: "Estás en la lista, {nombre}", la banderita azul y "Abrir en Google Maps".
5. Vuelve el domingo y el mapa sigue ahí, guardado en localStorage.

**FIRST VIEWPORT (390×844):**

- El canvas de partículas neón ocupa toda la pantalla, de fondo.
- Arriba, el kicker "PEDRO CUMPLE" en etiqueta lima, levemente girada.
- "BIRTHDAY" en Unbounded 900 mayúsculas, alineado a la izquierda, sobre un "24" gigante en verde neón con glow, que ocupa alrededor del 40% del alto.
- La línea "Domingo 1 de noviembre · 22:00 · Alto Senac".
- El countdown en bloques de borde violeta con dígitos lima.
- El CTA "CONFIRMO QUE VOY": bloque verde neón de ancho completo con sombra dura lima. Baja con scroll suave a la sección `#rsvp`. Si ya confirmó, dice "Ver la ubicación".
- **Sin nada fijo ni flotante.** El RSVP es un form normal en flujo, después de la info (nombre, ¿+1?, "+ tu canción" y Confirmar). El estado revelado (ubicación) aparece en esa misma sección.
- **Interacción firma:** la estela de luz del dedo sobre el canvas, y el reveal de la ubicación como convergencia de partículas hacia el waypoint.

**FORM:** Plancton bioluminiscente (`reefs-bioluminescent-nocturnal-plankton-wake-stars`). Era un challenger declinado que el usuario adoptó. Seed key `9df6510c`.

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Estructura de la página

1. **Mar / hero + CTA a RSVP:** el first viewport descrito arriba. El CTA "Confirmo que voy" baja con scroll suave a la sección `#rsvp`, que es un form dentro del flujo de la página.
2. **Info:** fecha, hora y zona como líneas de corriente (dress code quitado de la página a pedido de Pedro, 18-oct). "Es con traje" es el único destello fuerte.
3. **Cosas a saber:** puntual-ish · sin hora de cierre · cualquier duda, con Pedro.
4. **Pon tu música:** la playlist; mientras no haya link, muestra "link pronto".
5. **Reveal:** el estado después de confirmar. La estela converge y aparece el panel de ubicación. Si la persona vuelve, el mar ya aparece "mapeado".
6. **Cierre:** "Cualquier duda, con Pedro" → WhatsApp. La dinámica aparece solo si existe.

**Estados:**

- countdown: antes, en vivo y después;
- form: enviando, error (con link a WhatsApp), 410 cerrado y honeypot;
- visita repetida con el RSVP guardado;
- `prefers-reduced-motion`: mar estático;
- equipos lentos: se reducen las partículas, el canvas se pausa cuando no se ve y hay un fondo estático de respaldo.

**Riesgo:** "negro + un neón" es un look muy común. Se rompe solo si el plancton hace trabajo real (la estela y el mapa), no si es papel tapiz.
