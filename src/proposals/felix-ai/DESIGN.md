# Design — Propuesta Félix AI

> Solo para `/p/felix-ai/`. Combina la paleta real de Félix (`FELIX.IA/web/src/app/globals.css`) con una jerarquía sans-serif contemporánea (`Inter Tight` + `Inter`) y la estructura de secciones, formas, ritmo y patrones interactivos de `nible-landing`: la propuesta misma funciona como muestra tangible de cómo podría verse Félix.

## Color

Tokens en `felix-ai.css` (`@theme`, prefijo `fx-`). Solo se emplean colores de Félix y sus variaciones de opacidad:

- `fx-paper` `#f4f2ee`: fondo general de la página y de las pantallas internas del teléfono (papel cálido).
- `fx-surface` `#ffffff`: tarjetas de etapas, píldoras, recibo térmico y contenedores de alcance.
- `fx-line` `#e5e2dc`: bordes sutiles de tarjetas, divisores y cabecera.
- `fx-ink` `#0f172a` / `fx-muted` `#475569`: texto primario y secundario (contraste WCAG AA sobre papel y blanco).
- `fx-blue` `#005ed9` (`fx-blue-hover` `#004cb3`): acento principal de Félix para botones primarios, subrayado del titular, opción recomendada de la etapa 1 e indicadores interactivos.
- `fx-blue-soft` `#e9f1fd`: superficie suave para la columna del recibo, hitos, burbuja de Félix y resplandor detrás del teléfono.
- `fx-night` `#111827` / `fx-night-2` `#1f2937` / `fx-night-text` `#c4c9d4`: contenedores oscuros redondeados (diagnóstico del código, tarjeta de saldo en la app, banner de cierre y carcasa del iPhone).
- `fx-sky` `#8ab8ff`: cifras y acentos sobre fondos oscuros (`fx-night`), donde garantiza contraste AA.
- `fx-green` `#15803d` (`fx-green-hover` `#116a32`): exclusivo para los botones y avisos de WhatsApp.

## Typography

- **Display**: `Inter Tight` 700 (Google Fonts), recta (sin cursivas en toda la página ni en las pantallas del teléfono). Usada en titulares, precios de etapas y saldos en bolivianos con `text-balance` y `tabular-nums`.
- **Body**: `Inter` 400/500/600 para lectura rápida, controles de interfaz, etiquetas de etapas, horas y fechas fuera del recibo (siempre con `tabular-nums`).
- **Mono**: `JetBrains Mono` 400/500 restringida exclusivamente al interior del recibo térmico (`Receipt.astro`) y al interior de las pantallas del teléfono (`Device.astro`, `ScreenInicio.astro`, `ScreenRegistrar.astro`).
- **Tracking por tamaño**: `>=32px` usa `-0.02em` (`tracking-[-0.02em]`), `20–31px` usa `-0.01em` (`tracking-[-0.01em]`), y `<=18px` usa `normal` (sin tracking negativo en `h3` pequeños ni en botones).
- **Escala**: titular fluido `clamp(2.6rem, 6.5vw, 4.75rem)` (por debajo del tope de `6rem`) con palabra clave en `fx-blue` recta y subrayado trazado a mano; secciones en `text-[32px] sm:text-5xl`; cuerpo en `16px–18px` para lectura en un minuto.

## Components

- **Header (`Page.astro`)**: barra superior fija con desenfoque suave, marca `Félix × Pedro Anze · 10 nov 2026`, anclas de navegación rápida y botón compacto de WhatsApp.
- **Botones (`Button.astro`) y áreas táctiles**: botones portados de `nible-landing` (`h-11` en `sm` con `rounded-[10px]`, `h-[52px]` en `lg` con `rounded-[14px]`, respuesta táctil `active:scale-[0.98]`). Tanto los enlaces `'Ver desglose en el recibo'` como las pestañas del teléfono (`'Inicio'`, `'Registrar un gasto'`) garantizan un área táctil mínima de `44px` de alto (`min-h-11`) sin ganar peso visual.
- **Iconos (`Icon.astro`)**: conjunto SVG de trazo continuo (`1.8px`, `aria-hidden="true"`) para categorías de gastos, navegación de la app, estados y el check de autor (`check-mark`) en la lista de hallazgos.
- **Mockup de iPhone y pantallas de Félix (`IPhone.astro`, `PhoneLayer.astro`, `Device.astro`, `ScreenInicio.astro`, `ScreenRegistrar.astro`, `PhonePreview.astro`)**:
  - Marco de `303×630` con pantalla de `281×608` que escala un lienzo de `390×844` (`scale(0.7256)`).
  - Dos pestañas interactivas arriba (`Inicio`, `Registrar un gasto`) y una única leyenda plana debajo del teléfono: **"Así podría verse Félix · inicio y registro, listos para el 20 de noviembre"**:
    1. **Inicio**: burbuja de confirmación en primera persona (_"Anoté tu almuerzo 🙌"_), tarjeta oscura con saldo mensual en bolivianos (`Bs 3.480`) y lista de movimientos cotidianos de Bolivia (_Almuerzo Bs 35_, _Micro Bs 2_, _Mercado Rodríguez Bs 145_).
    2. **Registrar un gasto**: flujo simplificado en tres toques (monto en `Bs`, categoría y cuenta) más recordatorio de registro vía WhatsApp.
  - El carrusel solo avanza automáticamente mientras el teléfono está en el viewport (`IntersectionObserver`) y la pestaña del navegador está visible (`visibilitychange`), y se detiene definitivamente tras el primer clic del usuario en una pestaña.
- **Diagnóstico del código (`#diagnostico`)**: lista tipográfica sobre el panel oscuro (`bg-fx-night`), con una fila por hallazgo separada por filetes sutiles (`divide-y divide-white/10`), gran marca o cifra a la izquierda (check SVG de autor en la primera fila, `32` y `0` en las siguientes) y titular `h3` + una línea a la derecha donde cada titular incluye su número (`La base está bien hecha`, `32 pantallas, no 17`, `0 pruebas antes de publicar`).
- **Tarjetas de etapa + Recibo térmico (`Receipt.astro`)**:
  - La **Etapa 1** (`12 nov – 4 dic`) presenta dos opciones claras: **Opción A · Solo UI** (`40 h` = `US$400`) y **Opción B · UI + base segura** (`64 h` = `US$640`, marcada como `Recomendada`: _"Cierra los riesgos de seguridad antes de vender"_). Las **Etapas 2 y 3** se mantienen en `27 h` (`US$270`) y `15 h` (`US$150`).
  - El recibo mantiene todas las etapas cerradas por defecto y conserva `ETAPA 1 · 40–64 h` en una sola línea en `390px` (`whitespace-nowrap`). Muestra `desde US$400` en la fila de la Etapa 1; al desplegarse detalla el desglose de la Opción A (`40 h`) seguido de `Opción B suma: Base segura +US$240` (`24 h`). En el bloque de totales compara **Con opción A** (`82 h · US$820`) y **Con opción B** (`106 h · US$1.060`) a `US$10/h`.

## Patrones adoptados de `nible-landing` (y destilados/descartados)

### Adoptados

1. **Estructura general y contenedor**: contenedor de `1200px` con gutter móvil de `16px`, paneles oscuros de gran radio (`rounded-[28px] sm:rounded-[36px]`) para diagnóstico y cierre, y tarjetas blancas de `rounded-[28px]` con sombras suaves tintadas.
2. **Header + Hero a dos columnas destilado**: fecha integrada en el header, titular directo y botones de acción a la izquierda (sin píldora superior ni fila de métricas redundante); demostración interactiva del producto en un iPhone a la derecha.
3. **Arquitectura `IPhone` + `PhoneLayer` + `Device` + `Screen*`**: pantallas reales dibujadas en HTML/Tailwind dentro del marco del teléfono, con pestañas de progreso (`.fx-tab-bar`), anillo de toque simulado (`.fx-tap`), chips flotantes de contexto y una única leyenda inferior.
4. **Acordeones `<details>` con rotación de chevron (`Faq.astro`)**: aplicados dentro del recibo térmico (cerrados por defecto, o abiertos al pulsar `'Ver desglose en el recibo'`) para mostrar el desglose hora por hora bajo demanda.
5. **Sección de alcance (`MoreList.astro` / `Rubros.astro`) y bloque de cierre (`Signup.astro`)**: píldoras escaneables para exclusiones y tarjeta oscura con resplandor radial para el llamado a la acción final.

### Descartados (y por qué)

1. **Marquesina infinita (`Rubros.astro`)**: no aporta información útil en una propuesta comercial para un único cliente y añadiría movimiento distractor.
2. **Simulador de chat animado por ticks + tarjeta QR (`Coming.astro`)**: la voz de Félix por WhatsApp ya se integra directamente dentro de las pantallas `Inicio` y `Registrar un gasto` del teléfono interactivo, manteniendo la lectura en un minuto.
3. **Tarjetas de planes con velo bloqueado (`Pricing.astro` "Próximamente")**: las tres etapas de la propuesta son entregables reales con precios abiertos y se complementan con el recibo térmico solicitado por el cliente.

## Motion & Layout

- **Motion**: aparición al hacer scroll (`data-reveal`, `0.65s`, `cubic-bezier(0.2, 0.7, 0.2, 1)`), subrayado a mano en el titular, impresión del recibo (`data-print`) y cambio automático/manual de pantallas en el teléfono. Todo se desactiva limpiamente con `prefers-reduced-motion: reduce`.
- **Layout**: mobile-first desde `320px`, gutter lateral de `16px` (`px-4`), escalado proporcional del teléfono en `<360px` y `overflow-x: clip` para garantizar cero scroll horizontal en `390px` y `320px`.
