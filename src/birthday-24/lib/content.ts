export const event = {
  name: "Birthday 24",
  age: 24,
  startsAt: "2026-11-01T22:00:00-04:00", // hora Bolivia (UTC-4, sin DST)
  startsAtMs: 1793584800000, // = Date.parse(startsAt); dom 22:00 La Paz = 2026-11-02T02:00Z
  rsvpClosesAt: "2026-11-02T10:00:00-04:00", // después de esto el API responde 410
  zone: "Barrio Alto Senac",
  whatsappPlusTwoUrl:
    "https://api.whatsapp.com/send?phone=59172988990&text=Hola%20Pedro%2C%20quiero%20ir%20con%20unos%20amigos%20mas!",
  whatsappQuestionUrl:
    "https://api.whatsapp.com/send?phone=59172988990&text=Hola%20Pedro%2C%20tengo%20una%20duda%20sobre%20el%20cumple",
  playlistUrl: null as string | null, // pendiente: link de invitación de la playlist colaborativa
  dynamic: null as { title: string; body: string } | null, // opcional, por definir
};

export const copy = {
  kicker: "PEDRO CUMPLE",
  title: "Birthday",
  number: "24",
  intro: {
    enter: "Entrar",
    skipMusic: "entrar sin música",
  },
  when: "Dom 01.11 · 22:00 · Alto Senac",
  ctaConfirm: "Confirmo que voy",
  ctaSeeLocation: "Ver la ubicación",
  countdownFallback: "DOM 01.11 · 22:00",
  countdownLive: "Ya empezó. Te estamos esperando",
  countdownOver: "La fiesta ya fue. Gracias por venir",
  info: {
    date: "Domingo 1-nov",
    time: "22:00, sin hora de cierre",
    place:
      "Casa de Pedro, Barrio Alto Senac. La ubicación exacta te llega al confirmar",
    dress: "Sin dress code. Es el finde de Halloween, pero no es de disfraces",
  },
  traje: {
    title: "Es con traje",
    body: "Habrá trago, pero trae el tuyo para que dure toda la noche",
  },
  notes: [
    "Llega puntual-ish",
    "No vengas disfrazado",
    "Sin hora de cierre",
    "Cualquier duda, con Pedro",
  ],
  playlist: {
    title: "Pon tu música",
    body: "Súmate a la playlist colaborativa y agrega tus temas",
    pending: "Link pronto",
  },
  rsvp: {
    title: "¿Vas?",
    name: "Nombre y apellido",
    plusOne: "¿Vas con +1?",
    plusTwo: "¿Vas con 2 o más? Escríbele a Pedro",
    song: "Tu canción para la noche",
    songOptional: "(opcional)",
    submit: "Confirmar",
    sending: "Enviando…",
    done: "Estás en la lista, {nombre}",
    mapsCta: "Abrir en Google Maps",
    change: "Cambiar mi respuesta",
    changeHint:
      "Si confirmas de nuevo con el mismo nombre, se actualiza tu respuesta",
    errorGeneric: "Algo falló. Intenta de nuevo o escríbele a Pedro",
    errorName: "Pon tu nombre (mínimo 2 letras)",
    errorPlusOne: "Dinos si vas con +1",
    closed: "Las confirmaciones ya cerraron",
  },
  footer: "Cualquier duda, con Pedro",
};
