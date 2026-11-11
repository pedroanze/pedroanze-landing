// Toda la copy y los números de la propuesta (reunión del 9 nov 2026 + revisión del repo el 10 nov).
// Los montos no se escriben: salen de horas × rate en el recibo y en las tarjetas de etapa.
// Centralizar todo el texto aquí evita cadenas sueltas en los componentes Astro y garantiza consistencia.
const WHATSAPP_URL = "https://api.whatsapp.com/send?phone=59179288990";

export const meta = {
  title: "Propuesta para Félix AI · Pedro Anze",
  // Sale en el preview de WhatsApp: nunca precios aquí para cuidar la confidencialidad en chats grupales
  description:
    "Rediseño, seguridad y lanzamiento de Félix: fases, tiempos y entregables.",
  url: "https://pedroanze.com/p/felix-ai/",
  imageAlt: "Félix, listo para vender: propuesta de Pedro Anze para Félix AI",
};

export const header = {
  brand: "Félix",
  partner: "× Pedro Anze",
  date: "10 nov 2026",
  nav: [
    { label: "Vista previa", href: "#vista-previa" },
    { label: "Diagnóstico", href: "#diagnostico" },
    { label: "El plan", href: "#plan" },
    { label: "El recibo", href: "#recibo" },
    { label: "Alcance", href: "#alcance" },
  ],
  cta: {
    label: "Aceptar propuesta",
    href: `${WHATSAPP_URL}&text=${encodeURIComponent("Hola Pedro, aceptamos la propuesta de Félix.")}`,
  },
};

export const hero = {
  title: "Félix, listo para",
  mark: "vender.",
  lead: "Que cualquiera lo entienda sin ayuda, que se vea confiable y que sea seguro antes de abrir las ventas.",
  cta: "Ver el plan y recibo",
  secondaryCta: "Ver desglose de horas",
};

// Datos realistas de Bolivia para el teléfono interactivo (patrón IPhone/Device de nible-landing).
// Muestra las dos pantallas prometidas para el hito del 20 de noviembre: Inicio y Registrar un gasto.
export const preview = {
  label: "Así podría verse Félix",
  caption:
    "Así podría verse Félix · inicio y registro, listos para el 20 de noviembre",
  tabs: [
    {
      id: "inicio",
      label: "Inicio",
      tap: [195, 225] as const,
    },
    {
      id: "registrar",
      label: "Registrar un gasto",
      tap: [195, 720] as const,
    },
  ],
  chips: {
    whatsapp: {
      title: "Anoté tu almuerzo 🙌",
      subtitle: "WhatsApp · Comida · Bs 35",
    },
    balance: {
      text: "Noviembre · Bs 3.480 disponibles",
    },
  },
  device: {
    time: "9:41",
    signal: "LTE",
    greeting: "Hola, Camila",
    subtitle: "Así va tu dinero en noviembre",
    nav: [
      { id: "inicio", label: "Inicio", icon: "home" as const },
      { id: "registrar", label: "Registrar", icon: "plus" as const },
      { id: "presupuesto", label: "Presupuesto", icon: "pie" as const },
      { id: "billetera", label: "Cuentas", icon: "wallet" as const },
    ],
  },
  inicio: {
    felixBubble: {
      sender: "Félix · por WhatsApp",
      message: "Anoté tu almuerzo 🙌",
      detail: "Bs 35 en Comida. Vas al 62% de tu presupuesto del mes.",
    },
    balance: {
      label: "Saldo disponible · Noviembre",
      amount: "Bs 3.480",
      incomesLabel: "Ingresos",
      incomes: "+ Bs 5.600",
      expensesLabel: "Gastos",
      expenses: "− Bs 2.120",
    },
    movementsHeader: "Movimientos de hoy",
    movementsAction: "Ver mes",
    movements: [
      {
        title: "Almuerzo",
        meta: "Comida · Por WhatsApp",
        amount: "− Bs 35",
        icon: "utensils" as const,
        isNew: true,
        isIncome: false,
      },
      {
        title: "Micro",
        meta: "Transporte · Efectivo",
        amount: "− Bs 2",
        icon: "bus" as const,
        isNew: false,
        isIncome: false,
      },
      {
        title: "Mercado Rodríguez",
        meta: "Supermercado · QR Simple",
        amount: "− Bs 145",
        icon: "bag" as const,
        isNew: false,
        isIncome: false,
      },
      {
        title: "Adelanto consultoría",
        meta: "Ingreso · Banco Unión",
        amount: "+ Bs 1.200",
        icon: "trending" as const,
        isNew: false,
        isIncome: true,
      },
    ],
  },
  registrar: {
    headerTitle: "Añadir movimiento",
    headerSub: "En un toque o por WhatsApp",
    modes: [
      { label: "− Gasto", active: true },
      { label: "+ Ingreso", active: false },
    ],
    amountLabel: "¿Cuánto gastaste?",
    currency: "Bs",
    amountValue: "35",
    conceptLabel: "¿En qué?",
    conceptValue: "Almuerzo",
    categoryLabel: "Categoría",
    categories: [
      { name: "Comida", icon: "utensils" as const, active: true },
      { name: "Transporte", icon: "bus" as const, active: false },
      { name: "Supermercado", icon: "bag" as const, active: false },
      { name: "Hogar", icon: "home" as const, active: false },
    ],
    accountLabel: "¿De qué cuenta salió?",
    accounts: [
      { name: "Efectivo", active: true },
      { name: "QR Banco Unión", active: false },
      { name: "Tigo Money", active: false },
    ],
    felixTip: {
      title: "Anoté tu almuerzo 🙌",
      text: "También puedes escribirme «Almuerzo 35» por WhatsApp y lo guardo al instante.",
    },
    submit: "Guardar gasto · Bs 35",
  },
};

export const findings = {
  title: "Lo que encontré en el código",
  subtitle: "Revisé el código y las migraciones de la base el 10 de noviembre.",
  items: [
    {
      mark: "check" as const,
      title: "La base está bien hecha",
      text: "Control de acceso en cada tabla, verificación en dos pasos y WhatsApp oficial.",
    },
    {
      mark: "32",
      title: "32 pantallas, no 17",
      text: "20 del usuario y 12 del admin. Unificando las repetidas, el usuario queda en 14.",
    },
    {
      mark: "0",
      title: "0 pruebas antes de publicar",
      text: "Cada cambio sale directo a producción. Es lo primero que arreglo.",
    },
  ],
};

export const plan = {
  title: "El plan",
  subtitle:
    "Tres etapas independientes. Empezamos por lo que ve quien paga, con dos opciones para la Etapa 1; el resto avanza cuando ustedes lo aprueben.",
  badge: "Empezamos aquí",
  inspectLabel: "Ver desglose en el recibo",
  hoursUnit: "h",
};

export const rate = 10;

// Metadatos de las dos opciones de la Etapa 1; las horas salen de stages[0].items.
export const stage1Options = {
  fromPrefix: "desde",
  optionA: {
    code: "Opción A",
    title: "Solo UI",
    description: "Rediseño del panel del usuario",
    totalLabel: "Con opción A",
  },
  optionB: {
    code: "Opción B",
    title: "UI + base segura",
    badge: "Recomendada",
    why: "Cierra los riesgos de seguridad antes de vender",
    receiptAddPrefix: "Opción B suma:",
    totalLabel: "Con opción B",
  },
};

export const stages = [
  {
    label: "Etapa 1",
    name: "Panel del usuario + base segura",
    line: "Lo que ve quien paga, sobre una base que no se rompe.",
    when: "12 nov – 4 dic",
    milestone: "20 nov · inicio y registro listos para la charla",
    items: [
      {
        name: "Rediseño del usuario",
        breakdown: [
          {
            what: "Design system y componentes",
            hours: 6,
            why: "Hoy el mismo botón está copiado 27 veces.",
          },
          {
            what: "14 pantallas",
            hours: 22,
            why: "~1,6 h cada una, en celular y desktop.",
          },
          {
            what: "Textos y botón de ayuda",
            hours: 4,
            why: "Que se entienda sin que nadie lo guíe.",
          },
          {
            what: "Actualizar los tests",
            hours: 2,
            why: "Los 94 tests buscan por texto: el rediseño los rompe.",
          },
          {
            what: "Pruebas en dispositivos",
            hours: 2,
            why: "Que no se rompa en ningún equipo.",
          },
        ],
      },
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
            why: "Incluidas sin costo: eran parte del alcance original.",
            included: true,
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
  validUntilLabel: "válida hasta",
  validUntil: "24/11/2026",
  totalLabel: "TOTAL",
  rateLabel: "Tarifa",
  rateValue: "por hora",
  terms: [
    { label: "Pago", value: "50% al iniciar · 50% al entregar" },
    { label: "Ajustes", value: "2 rondas por etapa" },
    { label: "Extras", value: "se cotizan antes, misma tarifa" },
  ],
  thanks: "¡Gracias!",
};

export const excluded = {
  title: "Fuera de esta propuesta",
  notesTitle: "Condiciones y operación",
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
