# Design — Propuesta Félix AI

> Solo para `/p/felix-ai/`. Parte de la marca real de Félix (`FELIX.IA/web/src/app/globals.css` y `layout.tsx`) y la lleva a algo editorial: la propuesta es también una muestra de cómo podría verse Félix.

## Color

Tokens en `felix-ai.css` (`@theme`, prefijo `fx-`):

- `fx-paper` #f4f2ee: fondo (el "fondo" de Félix, papel cálido).
- `fx-surface` #ffffff: tarjetas y el recibo.
- `fx-ink` #0f172a / `fx-muted` #475569: texto (AA sobre papel y blanco).
- `fx-blue` #005ed9: acento de Félix. Solo kicker, marca del titular, insignias y desplegables.
- `fx-blue-soft` #e9f1fd: fondo de la sección del recibo y de los hitos.
- `fx-night` #111827 / `fx-night-2` #1f2937 / `fx-night-text` #c4c9d4: banda oscura (el menú lateral de Félix).
- `fx-sky` #8ab8ff: números sobre la banda oscura (el azul no llega a contraste ahí).
- `fx-green` #15803d: solo el CTA de WhatsApp, como en Félix.

## Typography

- Display: Playfair Display 600/700 e itálica 600 (la serif de Félix). Titulares y cifras grandes.
- Body: Inter 400/500/600 (la sans de Félix).
- Mono: JetBrains Mono 400/500, solo en el recibo, fechas y etiquetas de datos.
- Escala: los pasos de Tailwind (`text-xs` a `text-7xl`) más el titular fluido `clamp(3rem, 12vw, 8rem)`.

## Components

- Recibo (`Receipt.astro`): papel blanco con borde dentado (mask), sale "impreso" de una ranura oscura; cada etapa es un `<details>` con el desglose de horas. Los montos se calculan con horas × tarifa.
- Tarjeta de etapa: la etapa 1 va en blanco con sombra e insignia; las demás solo con contorno.
- Píldoras: hitos (azul suave) y "fuera de alcance" (contorno).

## Motion

- Aparición al hacer scroll (`data-reveal`, 0.8 s, ease-out suave, escalonado con `--d`), solo si hay JS.
- Subrayado a mano del titular (Félix "anota") y la impresión del recibo.
- Con `prefers-reduced-motion` todo aparece sin animación.

## Layout

Mobile first, gutter de 16px; ancho de lectura `max-w-3xl`, recibo `max-w-md`. Sin scroll horizontal desde 320px.
