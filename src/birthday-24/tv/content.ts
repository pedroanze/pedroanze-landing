// Data editable de la pantalla TV (/birthday-24/tv/). Sin build aparte: se edita y se redespliega.
// - phrases: frases del ticker de abajo (se muestran en mayúsculas por CSS).
// - gifs: rutas públicas. Pon los archivos en public/birthday-24/ y listalos aquí.
// - palettes: se rotan solas cada paletteEveryMs. Naranja es el protagonista. Nada de rosado ni magenta.

export const tv = {
  kicker: "PEDRO CUMPLE",
  title: "ANZEFEST",
  number: "24",

  // Ritmo simulado: golpe = 60 / bpm (0.6316 s a 95). El golpe fuerte cae cada accentEveryBars compases.
  bpm: 95,
  beatsPerBar: 4,
  accentEveryBars: 4,

  // Reloj maestro: cada cycleMs empieza un ciclo. En el segundo 0 de cada ciclo cambian la frase y la paleta.
  // Por eso phraseEveryMs y paletteEveryMs van iguales a cycleMs: si los separas, dejan de cambiar juntas.
  cycleMs: 20_000,
  phraseEveryMs: 20_000, // = cycleMs
  paletteEveryMs: 20_000, // = cycleMs

  // Spotlight: en el segundo spotlightAtMs de cada ciclo, un clip de `gifs` pasa al centro durante spotlightMs.
  // Requisito: spotlightAtMs + spotlightMs <= cycleMs.
  spotlightAtMs: 7_000,
  spotlightMs: 12_000,

  // Frases del carrusel: tamaño base en vh; si no entra en una línea, baja hasta phraseMinVh.
  phraseVh: 4.2,
  phraseMinVh: 2.8,

  phrases: [
    "OJITO CON EL JAGGER",
    "MOLLES, QUIÉN TE CONOCE?",
    "CLAUDE CODE PATROCINÓ ESTA CHUPA",
    "EL LARA MÁS QUE VOILE",
    "EN EL CUMPLE DE PEDRO SE INICIARON VARIAS PAREJITAS",
  ],

  // Clips del centro (spotlight): GIF (.gif/.webp) o .mp4 (video mudo en loop; pesa ~10x menos que un GIF)
  gifs: [
    "/birthday-24/tv/randy.mp4",
    "/birthday-24/tv/gato-perro.mp4",
    "/birthday-24/gif-fin.webp",
    "/birthday-24/tv/pkxd.mp4",
  ],
  // Flotantes: WebP animados chicos (~200 px). Se animan como imagen, sin ocupar
  // decodificadores de video (el Fire TV se trababa con varios videos a la vez).
  floaters: [
    "/birthday-24/tv/randy.webp",
    "/birthday-24/tv/gato-perro.webp",
    "/birthday-24/gif-fin.webp",
    "/birthday-24/tv/pkxd.webp",
  ],
  gifSlots: 4, // instancias flotando a la vez (2 a 4; si hay pocos GIFs se repiten)

  palettes: [
    {
      bg: "#040a06",
      accent: "#ff7a1a",
      accent2: "#d97757",
      glow: "#ffa35c",
    }, // naranja neón
    {
      bg: "#040a06",
      accent: "#39ff14",
      accent2: "#c6ff00",
      glow: "#a6ff8a",
    }, // verde neón + lima
    {
      bg: "#07050a",
      accent: "#ff7a1a",
      accent2: "#ffc21a",
      glow: "#ffb35c",
    }, // naranja + amarillo
    {
      bg: "#07050a",
      accent: "#7b2bff",
      accent2: "#ff7a1a",
      glow: "#a46bff",
    }, // violeta + naranja
    {
      bg: "#040a06",
      accent: "#d97757",
      accent2: "#ff7a1a",
      glow: "#f0a070",
    }, // naranja Claude
    {
      bg: "#040a06",
      accent: "#c6ff00",
      accent2: "#39ff14",
      glow: "#e4ff6a",
    }, // lima + verde
  ],
};
