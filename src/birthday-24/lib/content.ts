export const event = {
  name: "Birthday 24",
  age: 24,
  startsAt: "2026-11-01T22:00:00-04:00", // hora Bolivia (UTC-4, sin DST)
  startsAtMs: 1793584800000, // = Date.parse(startsAt); dom 22:00 La Paz = 2026-11-02T02:00Z
  rsvpClosesAt: "2026-11-02T10:00:00-04:00", // después de esto el API responde 410
  // Ubicación pública (decisión de Pedro, 18-oct): mapa embebido y link en la página
  location: {
    zone: "Barrio Alto Senac",
    reference: "Parada de la banderita azul",
    mapsUrl: "https://maps.app.goo.gl/ZqiDW9G24D8NezQb7",
    lat: -21.534201,
    lng: -64.777675,
  },
  whatsappPlusTwoUrl:
    "https://api.whatsapp.com/send?phone=59179288990&text=Hola%20Pedro%2C%20quiero%20ir%20con%20unos%20amigos%20mas!",
  whatsappQuestionUrl:
    "https://api.whatsapp.com/send?phone=59179288990&text=Hola%20Pedro%2C%20tengo%20una%20duda%20sobre%20el%20cumple",
  // Playlist colaborativa de Spotify (el link de invitación puede expirar: regenerarlo si hace falta)
  playlistUrl:
    "https://open.spotify.com/playlist/4pPHBF36njJmS3zVNspLYT?si=LhCiz-PjSH-5uH2JQKWoVg&utm_source=copy-link&pt=e1ee5271ad95ec6fa8b5999045284cd9&pi=tTNRP7wJT46ic" as
      string | null,
  // Reproductor embebido de la misma playlist (id del link de arriba)
  playlistEmbedUrl:
    "https://open.spotify.com/embed/playlist/4pPHBF36njJmS3zVNspLYT?utm_source=generator&theme=0",
  dynamic: null as { title: string; body: string } | null, // opcional, por definir
};

const WHATSAPP_URL = "https://api.whatsapp.com/send?phone=59179288990";

// Plan B del RSVP: si no se pudo guardar, el invitado le avisa a Pedro por WhatsApp
// con el mensaje ya armado (nombre y +1)
export const whatsappRsvpUrl = ({
  name,
  plusOne,
}: {
  name: string;
  plusOne: boolean;
}) => {
  const text = `Hola Pedro, no pude confirmar en la página. Soy ${name}, voy ${plusOne ? "con +1" : "sin +1"}.`;
  return `${WHATSAPP_URL}&text=${encodeURIComponent(text)}`;
};

export const copy = {
  kicker: "PEDRO CUMPLE",
  // Hero (el splash de entrada sigue con kicker/title/number de arriba)
  hero: {
    kicker: "PEDRO CUMPLE",
    title: "Anzefest",
    lines: ["ANZE", "FEST"],
  },
  title: "Birthday",
  number: "24",
  intro: {
    enter: "Entrar",
    skipMusic: "entrar sin música",
  },
  when: "Domingo 1 de noviembre · 22:00 · Alto Senac",
  ctaConfirm: "Confirmo que voy",
  ctaSeeLocation: "Ver la ubicación",
  countdownFallback: "1 DE NOVIEMBRE · 22:00",
  countdownLive: "Ya empezó. Te estamos esperando",
  countdownOver: "La fiesta ya fue. Gracias por venir",
  info: {
    date: "Domingo 1 de noviembre",
    time: "Desde las 22:00 hasta donde dure la fiesta",
    place: "Casa de Pedro, Barrio Alto Senac. Mapa más abajo",
  },
  location: {
    tag: "¿DÓNDE ES?",
    title: "Ubicación",
    mapsCta: "Abrir en Google Maps",
    mapTitle: "Mapa: casa de Pedro, Barrio Alto Senac",
  },
  traje: {
    title: "Es con traje",
    body: "Habrá trago, pero trae el tuyo para que dure toda la noche",
    note: "Si quieres traerle un regalo a Pedro, siempre bienvenido :)",
  },
  playlist: {
    title: "Pon tu música",
    body: "Suma tus temitas pa esa noche",
    cta: "Pon tu canción",
    embedTitle: "Playlist colaborativa de Spotify",
    pending: "Link pronto",
  },
  rsvp: {
    title: "¿Vas?",
    name: "Nombre y apellido",
    plusOne: "¿Irás con alguien más?",
    plusTwo: "¿Vas con más de una persona? Escríbele a Pedro",
    submit: "Confirmar",
    sending: "Enviando…",
    done: "Estás en la lista, {nombre}",
    seeLocation: "Ver ubicación",
    change: "Cambiar mi respuesta",
    changeHint:
      "Si confirmas de nuevo con el mismo nombre, se actualiza tu respuesta",
    errorGeneric: "Algo falló. Intenta de nuevo o escríbele a Pedro",
    fallbackTitle: "No se pudo mandar tu confirmación",
    fallbackBody:
      "Avísale a Pedro por WhatsApp que irás y ya. El mensaje sale armado con tus datos",
    fallbackCta: "Avisar por WhatsApp",
    errorName: "Pon tu nombre (mínimo 2 letras)",
    errorPlusOne: "Dinos si irás con alguien más",
    closed: "Las confirmaciones ya cerraron",
  },
  footer: "Cualquier duda, con Pedro",
};
