// Toda la copy y los números de la propuesta (reunión del 9 nov 2026 con Sebastián y Félix).
const WHATSAPP_URL = "https://api.whatsapp.com/send?phone=59179288990";

export const meta = {
  title: "Propuesta para Félix AI · Pedro Anze",
  // Sale en el preview de WhatsApp: nunca precios aquí
  description:
    "Rediseño, seguridad y lanzamiento de Félix: fases, tiempos y entregables.",
  url: "https://pedroanze.com/p/felix-ai/",
};

export const hero = {
  kicker: "Propuesta · Félix AI",
  title: "Félix, listo para vender",
  lead: "Que cualquier persona entienda Félix sin ayuda, que se vea confiable y que la base sea segura antes de abrir las ventas.",
  date: "10 de noviembre de 2026",
  validUntil: "24 de noviembre de 2026",
};

export const context = {
  title: "Lo que entendimos",
  body: [
    "Félix ya funciona: registra ingresos y gastos por WhatsApp y en la web, arma el presupuesto de cada persona con IA, lleva metas y deudas con el método bola de nieve, y tiene un panel para administrar clientes y afiliados.",
    "Lo que falta es lo que hace que alguien pague y siga pagando: que se entienda sin que nadie lo guíe, que se vea profesional y que sus datos financieros estén protegidos.",
  ],
  goals: [
    "Que alguien sin cultura financiera registre un gasto en segundos, sin leer instrucciones.",
    "Llegar a la charla del 20 de noviembre en Tarija con algo que se pueda mostrar.",
    "Proteger los datos de cada usuario antes de abrir las ventas.",
    "Que comprar y activar una cuenta no dependa de que alguien lo haga a mano.",
  ],
};

export const solution = {
  title: "La propuesta",
  body: [
    "Primero, la base: reviso el repositorio y Supabase, corrijo lo crítico de seguridad y cambio la contraseña temporal por WhatsApp por un link de invitación.",
    "Después, el rediseño de las 17 pantallas sobre un design system propio de Félix: menos texto, una acción principal por pantalla y ayuda justo donde la gente se traba.",
    "Con eso, la landing y el cobro con QR para Bolivia, con la cuenta activándose sola después del pago.",
    "Sebastián sigue con las funciones nuevas y yo con interfaz, experiencia y producción. Trabajamos en ramas separadas y con un entorno de prueba para no pisarnos.",
  ],
};

export const scope = {
  title: "Qué vamos a hacer",
  items: [
    {
      title: "Diagnóstico técnico",
      detail:
        "Repositorio, Supabase (políticas de acceso, autenticación, llaves), integración de WhatsApp y costo de IA por usuario. Informe con bugs y riesgos priorizados.",
    },
    {
      title: "Seguridad y producción",
      detail:
        "Corrección de los hallazgos críticos, accesos por link de invitación, backups y entorno de pruebas.",
    },
    {
      title: "Design system de Félix",
      detail:
        "Colores, tipografía, componentes y tono, para que todo se sienta de la misma familia.",
    },
    {
      title: "10 pantallas del usuario",
      detail:
        "Rediseñadas para celular y desktop, con textos más cortos y un botón de ayuda en cada una.",
    },
    {
      title: "7 pantallas del administrador",
      detail:
        "Resumen, clientes, chats, contactos, equipo y afiliados con el mismo sistema.",
    },
    {
      title: "Landing",
      detail:
        "Una página que explica Félix en pocos segundos y lleva a comprar.",
    },
    {
      title: "Cobro con QR + activación automática",
      detail:
        "Integración con la pasarela boliviana que elijan. Al pagar, la cuenta se crea y la invitación llega por correo y WhatsApp.",
    },
  ],
  excludedTitle: "Qué no incluye",
  excluded: [
    "Funciones nuevas (deudas, categorización con IA, ventana de chat, recomendaciones de ahorro): siguen con Sebastián o van a la bolsa de horas.",
    "La sección de negocios, que acordamos dejar para después.",
    "La ilustración del personaje de Félix, si todavía no existe.",
    "Trámites con bancos o pasarelas, y pagos internacionales con Stripe (opcional, aparte).",
  ],
};

export const phases = {
  title: "Cómo y cuándo",
  items: [
    {
      name: "Semana 1 · Base segura y primeras pantallas",
      duration: "12 – 19 nov",
      deliverables: [
        "Informe de diagnóstico y correcciones críticas",
        "Accesos por link de invitación",
        "Design system de Félix",
        "Inicio y registro de movimientos rediseñados, listos para la charla del 20",
      ],
    },
    {
      name: "Semanas 2 y 3 · Resto del rediseño",
      duration: "23 nov – 4 dic",
      deliverables: [
        "Las 10 pantallas del usuario",
        "Las 7 pantallas del administrador",
        "Pruebas en celular y desktop",
      ],
    },
    {
      name: "Etapa 2 · Landing y cobro",
      duration: "cuando la aprueben",
      deliverables: [
        "Landing en una semana",
        "Cobro con QR cuando tengan la cuenta en la pasarela",
      ],
    },
  ],
};

// Cada monto sale de horas × tarifa: el desglose es la justificación
export const investment = {
  title: "Inversión",
  currency: "USD",
  rate: 10,
  stages: [
    {
      name: "Etapa 1 · Rediseño + base segura",
      note: "Lo que decidimos ahora.",
      items: [
        {
          name: "Rediseño UX/UI",
          breakdown: [
            {
              what: "Design system de Félix",
              hours: 6,
              why: "La base para que las 17 pantallas salgan rápido y de la misma familia.",
            },
            {
              what: "10 pantallas del usuario",
              hours: 25,
              why: "~2,5 h cada una: diseño, implementación, celular y desktop.",
            },
            {
              what: "7 pantallas del administrador",
              hours: 10,
              why: "~1,5 h cada una: reutilizan los componentes del sistema.",
            },
            {
              what: "Textos más cortos y botón de ayuda",
              hours: 4,
              why: "Que se entienda sin que nadie lo guíe.",
            },
            {
              what: "Pruebas en celular y desktop",
              hours: 3,
              why: "Que no se rompa en ningún equipo.",
            },
          ],
        },
        {
          name: "Base segura",
          breakdown: [
            {
              what: "Revisión del repositorio y Supabase",
              hours: 6,
              why: "Quién puede ver qué datos, login y llaves: son datos financieros de personas.",
            },
            {
              what: "Lista de bugs priorizada",
              hours: 2,
              why: "Ordenada por gravedad, para corregir primero lo que más importa.",
            },
            {
              what: "Corrección de lo crítico",
              hours: 8,
              why: "Con tope: si aparece algo más grande, lo cotizo antes de tocarlo.",
            },
            {
              what: "Accesos por link de invitación",
              hours: 3,
              why: "Reemplaza la contraseña temporal que hoy se manda por WhatsApp.",
            },
            {
              what: "Ramas y entorno de pruebas",
              hours: 1,
              why: "Para que Sebastián siga programando sin que nos pisemos.",
            },
          ],
        },
      ],
    },
    {
      name: "Etapa 2 · Landing + cobro",
      note: "Se decide después.",
      items: [
        {
          name: "Landing",
          breakdown: [
            {
              what: "Landing de una página",
              hours: 8,
              why: "Usa el design system de la etapa 1, por eso sale en una semana.",
            },
          ],
        },
        {
          name: "Cobro y activación",
          breakdown: [
            {
              what: "Pasarela QR boliviana",
              hours: 7,
              why: "Integración con la pasarela que elijan.",
            },
            {
              what: "Activación automática",
              hours: 6,
              why: "Al pagar se crea la cuenta y llega la invitación, sin trabajo manual.",
            },
            {
              what: "Pruebas con pagos reales",
              hours: 2,
              why: "Comprar, activar y entrar de punta a punta.",
            },
          ],
        },
      ],
    },
  ],
  payment: [
    "50% al iniciar cada etapa y 50% al entregarla.",
    "Cada etapa incluye 2 rondas de ajustes.",
  ],
  notes: [
    "Lo que salga del alcance se cotiza antes de hacerlo, a la misma tarifa.",
    "Costos de terceros a cargo de Félix: Supabase Pro (necesario para vender, porque el plan gratis se pausa por inactividad y no incluye backups diarios), dominio, comisión de la pasarela, mensajes de WhatsApp y consumo de IA.",
    "Después del lanzamiento: bolsa opcional de 20 horas al mes por US$200 para mejoras, soporte y optimizar el costo de IA.",
  ],
};

export const nextSteps = {
  title: "Próximos pasos",
  steps: [
    "Revisan la propuesta y la conversamos el miércoles.",
    "Aprueban la etapa 1. Si quieren la landing para la charla del 20, también la etapa 2.",
    "Anticipo del 50% y empiezo al día siguiente.",
  ],
  cta: {
    label: "Aceptar la propuesta",
    href: `${WHATSAPP_URL}&text=${encodeURIComponent("Hola Pedro, aceptamos la propuesta de Félix.")}`,
  },
  secondary: {
    label: "Tengo dudas",
    href: `${WHATSAPP_URL}&text=${encodeURIComponent("Hola Pedro, tengo dudas sobre la propuesta de Félix.")}`,
  },
};
