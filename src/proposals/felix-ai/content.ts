// Toda la copy y los números de la propuesta (reunión del 9 nov 2026 + revisión del repo el 10 nov).
// Los montos no se escriben: salen de horas × rate en el recibo.
const WHATSAPP_URL = "https://api.whatsapp.com/send?phone=59179288990";

export const meta = {
  title: "Propuesta para Félix AI · Pedro Anze",
  // Sale en el preview de WhatsApp: nunca precios aquí
  description:
    "Rediseño, seguridad y lanzamiento de Félix: fases, tiempos y entregables.",
  url: "https://pedroanze.com/p/felix-ai/",
};

export const hero = {
  kicker: "Propuesta para Félix AI",
  date: "10 nov 2026",
  title: "Félix, listo para",
  mark: "vender.",
  lead: "Que cualquiera lo entienda sin ayuda, que se vea confiable y que sea seguro antes de abrir las ventas.",
  facts: [
    { value: "3", label: "etapas" },
    { value: "20 nov", label: "pantallas para la charla" },
    { value: "4 sem.", label: "la etapa 1" },
  ],
  cta: "Ver el plan",
};

export const findings = {
  title: "Lo que encontré en el código",
  items: [
    {
      value: "✓",
      title: "La base está bien hecha",
      text: "Control de acceso en cada tabla, verificación en dos pasos y WhatsApp oficial.",
    },
    {
      value: "32",
      title: "pantallas, no 17",
      text: "20 del usuario y 12 del admin. Unificando las repetidas, el usuario queda en 14.",
    },
    {
      value: "0",
      title: "pruebas antes de publicar",
      text: "Cada cambio sale directo a producción. Es lo primero que arreglo.",
    },
  ],
};

export const plan = {
  title: "El plan",
  badge: "Empezamos aquí",
};

export const rate = 10;

export const stages = [
  {
    label: "Etapa 1",
    name: "Panel del usuario + base segura",
    line: "Lo que ve quien paga, sobre una base que no se rompe.",
    when: "12 nov – 11 dic",
    milestone: "20 nov · inicio y registro listos para la charla",
    items: [
      {
        name: "Base segura",
        breakdown: [
          {
            what: "Revisión de Supabase en producción",
            hours: 2,
            why: "Confirmar que producción es igual al código.",
          },
          {
            what: "Enlace de un solo uso",
            hours: 3,
            why: "Hoy la contraseña temporal no vence y queda en los chats.",
          },
          {
            what: "Código atado al número",
            hours: 2,
            why: "Hoy cualquier número que mande el código se queda con la cuenta.",
          },
          {
            what: "Contraseñas y bloqueos",
            hours: 2,
            why: "Mínimo de 8 caracteres y un bloqueo que no se use contra otro.",
          },
          {
            what: "Acceso del staff",
            hours: 3,
            why: "Ver la cuenta sin poder cambiar la clave, y quedar registrado.",
          },
          {
            what: "Entorno de pruebas",
            hours: 8,
            why: "Nada sale a producción sin probarse.",
          },
          {
            what: "Tests antes de publicar",
            hours: 4,
            why: "Corren solos en cada cambio.",
          },
        ],
      },
      {
        name: "Rediseño del usuario",
        breakdown: [
          {
            what: "Design system y componentes",
            hours: 10,
            why: "Hoy el mismo botón está copiado 27 veces.",
          },
          {
            what: "14 pantallas",
            hours: 35,
            why: "~2,5 h cada una, en celular y desktop.",
          },
          {
            what: "Textos y botón de ayuda",
            hours: 5,
            why: "Que se entienda sin que nadie lo guíe.",
          },
          {
            what: "Actualizar los tests",
            hours: 5,
            why: "Los 94 tests buscan por texto: el rediseño los rompe.",
          },
          {
            what: "Pruebas en dispositivos",
            hours: 3,
            why: "Que no se rompa en ningún equipo.",
          },
        ],
      },
    ],
  },
  {
    label: "Etapa 2",
    name: "Administrador + landing",
    line: "El mismo sistema para el equipo, y una página que vende.",
    when: "Cuando la aprueben",
    milestone: "La landing se puede adelantar para la charla",
    items: [
      {
        name: "Panel del administrador",
        breakdown: [
          {
            what: "9 pantallas del panel",
            hours: 13,
            why: "~1,5 h cada una: reutilizan el sistema.",
          },
          {
            what: "3 pantallas de entrada",
            hours: 3,
            why: "Login, dos pasos y contraseña.",
          },
          { what: "Tests del admin", hours: 3, why: "Ajustados al diseño." },
        ],
      },
      {
        name: "Landing",
        breakdown: [
          {
            what: "Landing de una página",
            hours: 8,
            why: "Sale en una semana porque usa el sistema de la etapa 1.",
          },
        ],
      },
    ],
  },
  {
    label: "Etapa 3",
    name: "Cobro y activación",
    line: "QR Bolivia: pagan y la cuenta se activa sola.",
    when: "Cuando tengan la pasarela",
    items: [
      {
        name: "Cobro y activación",
        breakdown: [
          {
            what: "Pasarela QR boliviana",
            hours: 7,
            why: "La que elijan.",
          },
          {
            what: "Activación automática",
            hours: 6,
            why: "Pagan y el enlace de acceso llega por WhatsApp.",
          },
          {
            what: "Pruebas con pagos reales",
            hours: 2,
            why: "Comprar, activar y entrar.",
          },
        ],
      },
    ],
  },
];

export const receipt = {
  title: "El detalle",
  hint: "Cada monto es horas × US$10. Toca una etapa para ver de dónde sale.",
  header: "Félix AI × Pedro Anze",
  number: "Propuesta N.º 001",
  date: "10/11/2026",
  validUntil: "24/11/2026",
  terms: [
    { label: "Pago", value: "50% al iniciar · 50% al entregar" },
    { label: "Ajustes", value: "2 rondas por etapa" },
    { label: "Extras", value: "se cotizan antes, misma tarifa" },
  ],
  thanks: "¡Gracias!",
};

export const excluded = {
  title: "Fuera de esta propuesta",
  items: [
    "Funciones nuevas",
    "Recordatorios automáticos",
    "Rol de contador o afiliado",
    "Tope de gasto de IA",
    "Sección de negocios",
    "Ilustración de Félix",
    "Pagos con Stripe",
  ],
  notes: [
    "Costos de terceros por cuenta de Félix: Supabase Pro (el plan gratis se pausa y no tiene backups diarios), pasarela, WhatsApp e IA.",
    "Después del lanzamiento: bolsa opcional de 20 h al mes por US$200.",
  ],
};

export const closing = {
  title: "¿Arrancamos el 12?",
  steps: [
    "Lo conversamos el miércoles",
    "Aprueban la etapa 1",
    "Anticipo del 50% y empiezo",
  ],
  cta: {
    label: "Aceptar la propuesta",
    href: `${WHATSAPP_URL}&text=${encodeURIComponent("Hola Pedro, aceptamos la propuesta de Félix.")}`,
  },
  secondary: {
    label: "Tengo dudas",
    href: `${WHATSAPP_URL}&text=${encodeURIComponent("Hola Pedro, tengo dudas sobre la propuesta de Félix.")}`,
  },
  note: "Esta propuesta también es una muestra: así de simple puede verse Félix.",
  signature: "Pedro Anze",
};
