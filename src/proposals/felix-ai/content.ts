// Toda la copy y los números de la propuesta (reunión del 9 nov 2026 + revisión del repo el 10 nov).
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
    "Félix ya funciona: registra ingresos y gastos por WhatsApp y en la web, arma el presupuesto de cada persona con IA, lleva metas y deudas con el método bola de nieve, y tiene un panel para administrar clientes.",
    "Revisé el código y la base está bien hecha: control de acceso en todas las tablas, verificación en dos pasos en el admin y la API oficial de WhatsApp. Lo que falta es lo que hace que alguien pague y siga pagando: que se entienda sin que nadie lo guíe y que se vea profesional.",
    "También encontré lo que cambia el tamaño del trabajo: son 32 pantallas (20 del usuario y 12 del administrador), no 17, y cada cambio sale directo a producción sin un entorno de pruebas.",
  ],
  goals: [
    "Que alguien sin cultura financiera registre un gasto en segundos, sin leer instrucciones.",
    "Llegar a la charla del 20 de noviembre en Tarija con algo que se pueda mostrar.",
    "Cerrar los riesgos de seguridad antes de abrir las ventas.",
    "Que comprar y activar una cuenta no dependa de que alguien lo haga a mano.",
  ],
};

export const solution = {
  title: "La propuesta",
  body: [
    "Primero, la base: corrijo los riesgos que encontré y armo un entorno de pruebas para que nada salga a producción sin probarse.",
    "Después, el panel del usuario, que es lo que ve quien paga: un design system propio de Félix, menos texto, una acción principal por pantalla y ayuda justo donde la gente se traba. Unifico las pantallas repetidas: de 20 quedan 14.",
    "Luego, el panel del administrador con el mismo sistema, la landing y el cobro con QR para Bolivia, con la cuenta activándose sola después del pago.",
    "Sebastián sigue con las funciones nuevas y yo con interfaz, experiencia y producción, cada uno en su rama.",
  ],
};

export const scope = {
  title: "Qué vamos a hacer",
  items: [
    {
      title: "Base segura",
      detail:
        "Enlace de un solo uso en vez de contraseña temporal, código de activación atado al número, contraseñas más fuertes y acceso del staff sin poder cambiar la clave del cliente.",
    },
    {
      title: "Entorno de pruebas",
      detail:
        "Supabase de prueba, vista previa de cada cambio y número de prueba de WhatsApp. Los tests corren solos antes de publicar.",
    },
    {
      title: "Design system de Félix",
      detail:
        "Colores, tipografía y los componentes base que hoy faltan (botones, campos, tarjetas), para que todo se vea de la misma familia.",
    },
    {
      title: "Panel del usuario",
      detail:
        "14 pantallas rediseñadas para celular y desktop, con textos más cortos y un botón de ayuda.",
    },
    {
      title: "Panel del administrador",
      detail: "Las 12 pantallas con el mismo sistema.",
    },
    {
      title: "Landing",
      detail:
        "Una página que explica Félix en pocos segundos y lleva a comprar.",
    },
    {
      title: "Cobro con QR + activación automática",
      detail:
        "Integración con la pasarela boliviana que elijan. Al pagar, la cuenta se crea y el enlace de acceso llega por WhatsApp.",
    },
  ],
  excludedTitle: "Qué no incluye",
  excluded: [
    "Funciones nuevas (deudas, categorización con IA, ventana de chat, recomendaciones de ahorro, recordatorios automáticos, rol de contador o afiliado): siguen con Sebastián o se cotizan aparte.",
    "Un tope de gasto de IA por usuario: hoy no existe y lo recomiendo, pero se cotiza aparte.",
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
        "Riesgos de seguridad corregidos",
        "Entorno de pruebas",
        "Design system de Félix",
        "Inicio y registro de movimientos, listos para la charla del 20",
      ],
    },
    {
      name: "Semanas 2 a 4 · Resto del panel del usuario",
      duration: "23 nov – 11 dic",
      deliverables: [
        "Las 14 pantallas del usuario",
        "Tests actualizados",
        "Pruebas en celular y desktop",
      ],
    },
    {
      name: "Etapa 2 · Administrador y landing",
      duration: "cuando la aprueben",
      deliverables: [
        "Landing en una semana (se puede adelantar para la charla)",
        "Panel del administrador en dos semanas",
      ],
    },
    {
      name: "Etapa 3 · Cobro y activación",
      duration: "cuando tengan la cuenta en la pasarela",
      deliverables: ["QR Bolivia integrado", "Cuenta activada al pagar"],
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
      name: "Etapa 1 · Panel del usuario + base segura",
      note: "Lo que decidimos ahora.",
      items: [
        {
          name: "Base segura",
          breakdown: [
            {
              what: "Revisión de Supabase en producción",
              hours: 2,
              why: "Confirmar que lo que corre en producción es igual al código revisado.",
            },
            {
              what: "Enlace de un solo uso en vez de contraseña temporal",
              hours: 3,
              why: "Hoy la contraseña temporal no vence y queda guardada en los chats.",
            },
            {
              what: "Código de activación atado al número",
              hours: 2,
              why: "Hoy cualquier número que mande el código primero se queda con la cuenta.",
            },
            {
              what: "Contraseñas y bloqueos",
              hours: 2,
              why: "Mínimo de 8 caracteres en el servidor y un bloqueo que no se pueda usar contra otra persona.",
            },
            {
              what: "Acceso del staff a una cuenta",
              hours: 3,
              why: "Que el staff pueda ver la cuenta sin cambiar la contraseña y que quede registrado como staff.",
            },
            {
              what: "Entorno de pruebas",
              hours: 8,
              why: "Supabase de prueba, vista previa y número de prueba de WhatsApp: nada sale a producción sin probarse.",
            },
            {
              what: "Tests antes de publicar",
              hours: 4,
              why: "Los tests corren solos en cada cambio.",
            },
          ],
        },
        {
          name: "Rediseño del panel del usuario",
          breakdown: [
            {
              what: "Design system y componentes base",
              hours: 10,
              why: "Hoy no hay botones ni campos reutilizables: el mismo botón está copiado 27 veces.",
            },
            {
              what: "14 pantallas del usuario",
              hours: 35,
              why: "~2,5 h cada una: diseño, implementación, celular y desktop. Unifico las repetidas: de 20 quedan 14.",
            },
            {
              what: "Textos más cortos y botón de ayuda",
              hours: 5,
              why: "Que se entienda sin que nadie lo guíe.",
            },
            {
              what: "Actualizar los tests automáticos",
              hours: 5,
              why: "Los 94 tests buscan por texto: el rediseño los rompe y hay que ajustarlos.",
            },
            {
              what: "Pruebas en celular y desktop",
              hours: 3,
              why: "Que no se rompa en ningún equipo.",
            },
          ],
        },
      ],
    },
    {
      name: "Etapa 2 · Administrador + landing",
      note: "Se decide después. La landing se puede adelantar para la charla.",
      items: [
        {
          name: "Panel del administrador",
          breakdown: [
            {
              what: "9 pantallas del panel",
              hours: 13,
              why: "~1,5 h cada una: usan el design system de la etapa 1.",
            },
            {
              what: "3 pantallas de entrada",
              hours: 3,
              why: "Login, verificación en dos pasos y contraseña: más simples.",
            },
            {
              what: "Tests del administrador",
              hours: 3,
              why: "Ajustarlos al nuevo diseño.",
            },
          ],
        },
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
      ],
    },
    {
      name: "Etapa 3 · Cobro y activación",
      note: "Cuando tengan la cuenta en la pasarela.",
      items: [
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
              why: "Al pagar se crea la cuenta y llega el enlace por WhatsApp, sin trabajo manual.",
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
    "Aprueban la etapa 1. Si quieren la landing para la charla del 20, la adelantamos.",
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
