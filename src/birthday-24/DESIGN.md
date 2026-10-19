---
name: Birthday 24
description: Flyer de fiesta nocturno en neón (boliche / luz UV) para el cumpleaños 24 de Pedro
colors:
  abyss-black: "#040a06"
  moss-surface: "#0a1a10"
  moss-elevated: "#10261a"
  neon-green: "#39ff14"
  neon-glow: "#a6ff8a"
  acid-lime: "#c6ff00"
  uv-violet: "#7b2bff"
  violet-light: "#a46bff"
  text-primary: "#ddefe3"
  text-muted: "#a9c4b2"
  text-dim: "#7f9a88"
  error-coral: "#ff5a4e"
typography:
  display:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "min(12.6vw, 3.75rem)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  display-mark:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "min(46vw, 13rem)"
    fontWeight: 900
    lineHeight: 0.82
    letterSpacing: "-0.05em"
  headline:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "normal"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.12em"
rounded:
  none: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.neon-green}"
    textColor: "{colors.abyss-black}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "60px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.none}"
    padding: "0 14px"
    height: "44px"
---

# Design System: Birthday 24

## Overview

**Creative North Star: "Flyer de fiesta en neón"**

La invitación es un flyer de club hecho para el celular: fondo casi negro, color de luz UV (verde neón, lima, violeta), tipografía pesada en mayúsculas y bloques duros con sombra desplazada. Es una fiesta, no una mesa de té: nada de degradados suaves, nada de blancos, nada de azules serenos. El mar de plancton del canvas queda como textura de fondo, hecha de partículas neón.

El entorno operativo principal es el navegador in-app de WhatsApp e Instagram en celulares de 390×844 px, de noche y con una mano. El sistema responde a esa escena: títulos que se leen de un vistazo, un CTA verde neón que no se puede perder, el formulario de confirmación en el flujo de la página (sin nada fijo) y targets de 44 px o más.

**Key Characteristics:**

- Fondo casi negro (`#040a06`) con superficies de verde musgo oscuro. Cero blanco puro, cero superficies claras.
- Verde neón (`#39ff14`) como color dominante, lima ácida (`#c6ff00`) como choque y violeta UV (`#7b2bff`) como apoyo.
- Tipografía Unbounded 900 en mayúsculas para el título y los CTA; Archivo 500-700 para cuerpo y etiquetas.
- Hero con "BIRTHDAY" pesado sobre un "24" gigante en verde neón con glow. Alineado a la izquierda, como flyer.
- El RSVP es un form normal dentro de la página, en su propia sección `#rsvp`. El CTA del hero baja hasta ahí con scroll suave.
- Canvas de partículas neón de fondo: las estelas del dedo son lima y verde neón; al confirmar, un enjambre verde viaja del botón Confirmar a la tarjeta "Estás en la lista".

## Colors

### Primary

- **Neon Green** (`#39FF14`): El color dominante. Título "24", CTA principal, título del RSVP, etiqueta "traje", tags de sección y el relleno de la tarjeta "Es con traje".
- **Acid Lime** (`#C6FF00`): El choque. Etiqueta de kicker, dígitos del countdown, datos de la fila "dt", el botón "Abrir en Google Maps", enlaces, la sombra dura de los CTA y el borde de la tarjeta de confirmación.

### Secondary

- **UV Violet** (`#7B2BFF`): Soporte. Bordes de inputs y tarjetas, separadores, sombra del RSVP, botón de playlist, borde del countdown.
- **Violet Light** (`#A46BFF`): Variante para partículas del canvas y acentos de apoyo sobre fondo oscuro.
- **Neon Glow** (`#A6FF8A`): Solo para estelas y highlights del canvas.

### Neutral

- **Abyss Black** (`#040A06`): Fondo base y texto sobre verde neón o lima.
- **Moss Surface** (`#0A1A10`): Superficie de tarjetas y del RSVP (con tarjetas semitransparentes `rgba(10, 26, 16, 0.82)` para que el canvas siga visible).
- **Moss Elevated** (`#10261A`): Superficie elevada, reservada para estados de énfasis.
- **Text Primary** (`#DDEFE3`): Cuerpo y títulos. Verde muy pálido, nunca `#FFFFFF`.
- **Text Muted** (`#A9C4B2`): Etiquetas secundarias, unidades del countdown y ayudas.
- **Text Dim** (`#7F9A88`): Placeholders y pistas sutiles.
- **Error Coral** (`#FF5A4E`): Mensajes de error del form. Distinto del verde de marca para no confundirse con un CTA.

### Named Rules

**The No-White Rule.** Prohibido el blanco puro y cualquier superficie clara. El texto claro es verde muy pálido (`#DDEFE3`); el único bloque claro-brillante permitido es el lima, y siempre con texto oscuro encima.

**The Dark-Text-on-Neon Rule.** Sobre verde neón o lima de fondo, el texto es `#040A06`. Sobre violeta, el texto es `#DDEFE3`. Así se mantiene AA: texto oscuro sobre verde neón ronda 14.7:1, sobre lima ronda 16.8:1; texto claro sobre violeta ronda 4.8:1.

## Typography

**Display Font:** Unbounded (Google Fonts, pesos 800 y 900, `display=swap`). Mayúsculas, peso pesado, tracking apretado.
**Body Font:** Archivo (Google Fonts, pesos 500, 600 y 700). Nunca thin ni light.

**Character:** flyer de fiesta. Unbounded es ancha y gorda, pensada para títulos gigantes que se leen desde lejos. Archivo es grotesca de sobra cuerpo, neutra, que deja el protagonismo al display.

### Hierarchy

- **Display Mark** (Unbounded 900, `min(46vw, 13rem)`, line-height 0.82, tracking -0.05em, verde neón con glow): el "24" del hero.
- **Display Title** (Unbounded 900, `min(12.6vw, 3.75rem)`, line-height 0.95, mayúsculas): "BIRTHDAY" en el h1, en `#DDEFE3`. Debe caber en 390 px sin cortarse.
- **Headline** (Unbounded 800, `1.25rem`, mayúsculas): títulos de tarjeta ("Coordenadas de la noche", "Ubicación", "Es con traje" aparte).
- **RSVP Title** (Unbounded 900, `clamp(2.25rem, 12vw, 3.25rem)`, verde neón): "¿VAS?".
- **CTA** (Unbounded 900, `1rem`, mayúsculas): "CONFIRMO QUE VOY", "CONFIRMAR", "ABRIR EN GOOGLE MAPS".
- **Digits** (Unbounded 800, `1.5rem`, lima, tabular numbers): días, horas, minutos y segundos.
- **Body** (Archivo 600, `1rem`, line-height 1.5): texto informativo y descripciones.
- **Body Small** (Archivo 500-700, `0.875rem` - `0.9375rem`): ayudas, estados y filas de datos.
- **Label** (Archivo 700, `0.6875rem` - `0.8125rem`, mayúsculas, tracking 0.08em - 0.14em): kicker, legends, etiquetas de fila, tags de tarjeta.

**Escala usada:** 0.6875rem · 0.75rem · 0.8125rem · 0.875rem · 0.9375rem · 1rem · 1.0625rem · 1.125rem · 1.25rem · 1.5rem · 2.25–3.25rem · display fluido.

### Named Rules

**The Weight Rule.** Nada de pesos thin, light ni 300 en esta página. Los pesos mínimos son 500 en Archivo y 800 en Unbounded.

**The Tabular Numeral Rule.** Tiempos y fechas numéricas van con `font-variant-numeric: tabular-nums` para que el countdown no salte.

## Layout

Una sola columna mobile-first (`max-width: 440px`, `480px` desde 768 px). Padding lateral de 20 px.

- **Hero (primera pantalla, 390×844):** kicker, "BIRTHDAY" + "24", fecha, countdown y el CTA verde neón. Todo entra en el primer viewport sin scroll. Sin nada fijo ni flotante.
- **Orden de las secciones:** Detalles (`#info`), Ubicación (`#ubicacion`, pública: mapa embebido, zona, referencia y botón de Maps), "Es con traje", playlist, RSVP (`#rsvp`), dinámica opcional y cierre. Separación de 32 px entre tarjetas.
- **Ubicación (`#ubicacion`, pública):** no depende del RSVP. Está en la página antes del form, para que quien vea la invitación sepa dónde es sin confirmar.
- **RSVP (`#rsvp`, en flujo):** sección normal después de la playlist. Contiene el form (nombre, ¿+1? Sí/No, chip "+ tu canción" que despliega el campo, botón Confirmar) y, tras confirmar, la tarjeta "Estás en la lista" con "Ver ubicación" (baja a `#ubicacion`) y "Cambiar mi respuesta", que vuelve al form.
- **Dinámica (opcional) y cierre:** WhatsApp de Pedro al pie.

## Elevation & Depth

La profundidad es de flyer: bloques duros con sombra desplazada, sin desenfoque. El glow se usa solo en el "24" y en el borde activo del foco.

### Shadow Vocabulary

- **Hard Block Shadow** (`box-shadow: 6px 6px 0 #C6FF00`): CTA principal y botón Confirmar en reposo. Hover `8px 8px 0`, con desplazamiento `translate(-2px, -2px)`. Active `2px 2px 0`, con `translate(3px, 3px)`.
- **Card Offset** (`box-shadow: 8px 8px 0 #7B2BFF`): tarjeta del RSVP. Tarjeta "Es con traje" con `8px 8px 0 #C6FF00`.
- **Neon Glow** (`text-shadow: 0 0 18px rgba(57, 255, 20, 0.6)`): solo en el "24" y en el título "¿VAS?".

### Named Rules

**The One-Glow Rule.** El glow verde se reserva para el "24" y el título del RSVP. El resto de la página usa sombra dura, no difusa.

## Shapes

- **Radio 0 en todo el sistema.** Los bloques son rectangulares. Ninguna tarjeta o botón es redondeado.
- **Bordes duros de 2 px:** violeta UV en tarjetas e inputs en reposo, lima en foco y en el bloque de ubicación, verde neón en la tarjeta del RSVP.
- **Excepciones:** el nodo del "beacon" y los puntos de la lista son círculos o rombos sólidos.
- **Iconografía SVG:** trazo de 2 px, sin emojis.

## Components

### CTA del hero ("Confirmo que voy")

- Bloque verde neón de altura 64 px, ancho completo, texto Unbounded 900 mayúsculas en `#040A06`, flecha `→` a la derecha.
- Sombra dura lima. Enlace `#rsvp` con scroll suave (`scroll-behavior: smooth`, desactivado con `prefers-reduced-motion`).
- Si ya hay un RSVP guardado en el dispositivo, el texto sigue en "Ver la ubicación" pero ahora lleva a `#ubicacion` (no al form).

### Form RSVP (en flujo)

- **Nombre:** input de 52 px, borde violeta de 2 px, fondo `#040A06`, font-size 16 px para evitar zoom en iOS. Foco con borde lima y halo lima.
- **¿+1?:** segmentado `No | Sí` con borde violeta. El seleccionado va en lima con texto oscuro. Tap target de 48 px.
- **Chip "+ tu canción":** borde punteado verde neón, texto verde neón. Al desplegarse se vuelve sólido verde neón con texto oscuro y muestra el input opcional.
- **Link "¿Vas con 2 o más?":** lima subrayado, 44 px de alto, abre WhatsApp.
- **Confirmar:** bloque verde neón de 60 px, texto oscuro, sombra dura lima.
- **Estado (aria-live):** errores en `#FF5A4E` en negrita; el link de WhatsApp en lima.

### Estado confirmado ("Estás en la lista")

- Tarjeta `.b24-done-card` con borde lima de 2 px y fondo `#040A06`: cabecera con el nombre en verde neón (Unbounded 800) y el beacon lima.
- Sin zona, referencia ni mapa: eso ya está en la sección pública `#ubicacion`, para no duplicarlo.
- "Ver ubicación": link con borde lima, baja a `#ubicacion`.
- "Cambiar mi respuesta": borde violeta, sin radio. Debajo, la pista de que confirmar otra vez actualiza la respuesta.

### Ubicación pública (`#ubicacion`)

- Tarjeta de info estándar (borde violeta, etiqueta verde neón, título "Ubicación" con la etiqueta "¿DÓNDE ES?").
- Mapa: marco de 2 px verde neón con sombra violeta dura. `aspect-ratio` 4/3 en móvil y 16/9 desde 768 px. El iframe de Google Maps (sin API key) lleva `filter: invert(0.9) hue-rotate(180deg) saturate(0.6) brightness(0.9)` para que sea un mapa oscuro y no un rectángulo blanco.
- Filas "ZONA" y "REFERENCIA" como las de Detalles.
- Botón "Abrir en Google Maps": bloque lima de 56 px a todo el ancho, texto oscuro, sombra dura verde neón, `target="_blank"`.

### Tarjeta "Es con traje" (destello único)

- Relleno verde neón sólido, texto `#040A06`, sombra dura lima.
- Badge oscuro "IMPORTANTE" con texto verde neón. Título Unbounded 900 mayúsculas.

### Tarjetas de info

- Fondo `rgba(10, 26, 16, 0.82)`, borde violeta de 2 px. Tag verde neón en mayúsculas con texto oscuro.
- Filas de datos: etiqueta lima en mayúsculas, valor en `#DDEFE3`, separador violeta.

### Countdown

- Bloques de `#0A1A10` con borde violeta de 2 px. Dígitos Unbounded 800 en lima, unidades en `#A9C4B2`.
- En vivo o terminado: texto lima en mayúsculas, Archivo 700.

### Música

- Pista: `public/birthday-24/gata-fiera.mp3`, en loop, `preload="none"`. El `<audio>` vive en `components/Music.astro`; el AudioContext, el AnalyserNode y el GainNode, en `lib/music.ts`.
- Arranque: lo decide el splash (ver "Entrada"). **ENTRAR** arranca la música; **"entrar sin música"** no, y el botón queda en pausa. No hay autoplay al cargar ni arranque con el primer gesto en cualquier parte. El AudioContext se crea siempre dentro del gesto del usuario, nunca antes.
- Sin persistencia: no se guarda ninguna preferencia de música; cada visita empieza en el splash.
- Volumen: `MUSIC_VOLUME` (~45%) en el GainNode, y el AnalyserNode va antes del gain (el ritmo no depende del volumen).
- Botón: 44×44, arriba a la derecha con safe-area. Es la segunda excepción a "nada fijo" (la pedimos como control). Ecualizador de 4 barras verde neón que bailan al sonar y quedan quietas y tachadas en lima al pausar. `aria-pressed` y la etiqueta ("Poner música" / "Pausar música") reflejan el estado real del `<audio>` (eventos `play` y `pause`).
- Pausa manual: el botón alterna. Tocarlo otra vez reanuda el audio.
- Ritmo del canvas: la energía de graves (primeros bins del FFT) se suaviza y su subida rápida cuenta como golpe. La energía sube la velocidad y el brillo de las partículas, la amplitud de las corrientes, y cada golpe lanza un anillo verde neón desde el centro.
- Sin música (pausada o nunca arrancada), el canvas se queda como estaba.
- `prefers-reduced-motion`: la música suena, pero el canvas no reacciona al ritmo ni dibuja anillos; el botón deja de animar sus barras.
- Pestaña oculta: se pausa. Al volver, se reanuda solo si sonaba.

### Entrada

- Splash (`components/Intro.astro`) en cada visita, salvo con `?nointro` (para pruebas y capturas). Overlay a pantalla completa con fondo `rgba(4, 10, 6, 0.9)` sobre el canvas. Arriba, "PEDRO CUMPLE" en lima; al centro, "BIRTHDAY" y un "24" en verde neón con glow (mismas medidas que el hero); abajo, **ENTRAR** (el mismo bloque y glow que el CTA del hero, con el ícono de sonido) y "entrar sin música" como link de texto.
- Oculto por defecto (`hidden`): sin JS la página se ve completa. Solo el script lo abre, así que si el JS falla no queda ninguna pantalla que bloquee.
- Accesibilidad: `role="dialog"`, `aria-modal="true"`, `aria-labelledby` apunta al título. Foco inicial en ENTRAR; Tab cicla entre los dos botones; Enter y Espacio funcionan por ser botones nativos. Mientras está abierto, el resto de la página queda `inert` y el body no hace scroll.
- Opening (solo con ENTRAR, `INTRO_OPENING_MS` = 4 s): el splash sigue abierto con la música; los botones se desvanecen (200 ms), "BIRTHDAY" y el "24" laten con los graves y el golpe del bombo (escala y glow), y el glow sube poco a poco. El foco pasa al diálogo (`aria-busy`) y Tab no hace nada. "Entrar sin música" no tiene opening.
- Salida: todo se funde a **negro** (capa `.b24-intro-veil`, `#040a06`, ~650 ms ease-in), pausa ~250 ms en negro y vuelve (~850 ms, ease-out-expo, sin rebote). Nada verde en la transición. "Entrar sin música": ~300 ms de bajada y ~400 ms de subida, sin pausa.
- Entrada del hero en cascada (~1,4 s en total), al empezar a aclararse la capa negra: el kicker desliza desde la izquierda; "BIRTHDAY" cae con desaceleración; el "24" escala desde la mitad con un golpe de glow; la línea de fecha aparece; las cuatro cajas del countdown suben una tras otra; el CTA sube al final. Al empezar a aclararse, el canvas hace un burst radial de partículas desde el centro (`birthday24:intro`), que decae.
- Easing `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out-expo): sin rebote; el impacto viene del golpe de escala y glow del "24" y del stagger. Solo `transform` y `opacity`, salvo el glow del "24", que es un golpe puntual.
- Estados en `<html>`: `b24-intro-on` (splash abierto, el `<main>` queda oculto) y `b24-intro-enter` (dispara la cascada). Sin JS o con `?nointro` no se pone ninguna clase y la página se ve directa.
- `prefers-reduced-motion`: sin desplazamientos ni rebotes; solo fundidos de opacidad cortos (la capa negra incluida); sin burst del canvas. Con música, el opening espera los 4 s sin latido.

### Signature Component: Canvas de partículas neón

- **Canvas 2D fijo de fondo** (`position: fixed`, `pointer-events: none`, `z-index: 0`). Junto con el botón de música, es el único elemento fijo de la página, y no captura toques.
- Partículas ambientales verde neón (dominante), violeta y lima (1 de cada 5). Mezcla `lighter`.
- Estela táctil: verde neón, verde claro (neon-glow) y lima.
- Enjambre al confirmar (`birthday24:confirmed`, con origen y destino en px de viewport): 60 a 90 partículas verde neón y lima siguen una curva bezier del botón Confirmar a la tarjeta "Estás en la lista" en 0,9 a 1,2 s, y se apagan al llegar. Al llegar, esa tarjeta hace un flash de glow verde (600 ms). Sin waypoint, etiqueta ni línea fija: nada queda dibujado tras confirmar. Con movimiento reducido: sin enjambre, solo el fundido del glow.
- Corrientes: líneas de 1 px verde neón y violeta a baja opacidad.

## Do's and Don'ts

### Do:

- **Do** usar verde neón como color dominante, lima como choque y violeta como soporte.
- **Do** mantener el texto en `#DDEFE3` o más claro sobre fondos oscuros y `#040A06` sobre bloques de color.
- **Do** dejar inputs de 16 px o más y tap targets de 44 px o más.
- **Do** probar el first viewport a 390×844 sin scroll horizontal y con "BIRTHDAY" entero.
- **Do** respetar `prefers-reduced-motion` desactivando animaciones continuas y el scroll suave.
- **Do** pausar el canvas con `visibilitychange` cuando la pestaña se oculta.

### Don't:

- **Don't** usar blanco puro (`#FFFFFF`), crema ni superficies claras.
- **Don't** usar azules o cianes calmados: el esquema anterior (cian eléctrico) se retiró.
- **Don't** usar pesos thin ni light.
- **Don't** poner nada fijo o flotante sobre el contenido. Excepciones: el canvas de fondo y el botón de música (ver "Música").
- **Don't** usar texto con degradado (`background-clip: text`).
- **Don't** usar emojis como iconos.
- **Don't** esconder la ubicación detrás del RSVP: es pública en la página (decisión de Pedro, 18-oct). El API puede seguir devolviendo `venue`, pero la UI no depende de eso.
