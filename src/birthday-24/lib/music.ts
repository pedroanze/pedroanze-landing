// Música de fondo de /birthday-24/. Un solo <audio> (en Music.astro), un solo
// AudioContext y un AnalyserNode. Lo usan Music.astro (botón, autoplay,
// visibilidad) y Sea.astro (ritmo del canvas). Estado a nivel de módulo.

export const MUSIC_STORAGE_KEY = "birthday24:music";

const FFT_SIZE = 256; // 128 bins; los primeros BASS_BINS cubren graves (< ~1 kHz)
const BASS_BINS = 6;
const KICK_MARGIN = 0.12; // cuánto debe subir la energía de graves para contar como golpe
const KICK_COOLDOWN_MS = 220;

// Volumen de la música (~45% del original). Estrategia única, para no multiplicar:
// antes de crear el grafo, el <audio> usa MUSIC_VOLUME como respaldo (iOS ignora
// element.volume, así que ahí sí suena a todo volumen hasta que existe el grafo).
// Con el grafo creado, el GainNode manda el nivel y el <audio> pasa a volume 1.
// El AnalyserNode va antes del gain, así que el ritmo no depende del volumen.
export const MUSIC_VOLUME = 0.45;

let audioEl: HTMLAudioElement | null = null;
let ctx: AudioContext | null = null;
let analyser: AnalyserNode | null = null;
let freqData: Uint8Array<ArrayBuffer> | null = null;
let userOff: boolean | null = null;

export interface Rhythm {
  level: number; // 0..1, energía de graves suavizada
  pulse: number; // 1 en el golpe, decae a 0
  kick: boolean; // true solo en el frame del golpe
}

const rhythmState = {
  level: 0,
  floor: 0,
  pulse: 0,
  lastKickAt: -Infinity,
};

export const SILENT_RHYTHM: Rhythm = { level: 0, pulse: 0, kick: false };

export function getMusicEl(): HTMLAudioElement | null {
  if (!audioEl) {
    audioEl = document.querySelector<HTMLAudioElement>("#b24-music");
    if (audioEl) audioEl.volume = MUSIC_VOLUME; // respaldo hasta crear el grafo
  }
  return audioEl;
}

function readStoredOff(): boolean {
  try {
    return localStorage.getItem(MUSIC_STORAGE_KEY) === "off";
  } catch {
    return false;
  }
}

// El usuario apagó la música a propósito (persistido en localStorage)
export function isUserOff(): boolean {
  if (userOff === null) userOff = readStoredOff();
  return userOff;
}

export function setUserOff(off: boolean): void {
  userOff = off;
  try {
    if (off) localStorage.setItem(MUSIC_STORAGE_KEY, "off");
    else localStorage.removeItem(MUSIC_STORAGE_KEY);
  } catch {
    // Storage bloqueado: la preferencia dura solo esta visita
  }
}

export function isPlaying(): boolean {
  const el = getMusicEl();
  return !!el && !el.paused;
}

// Intenta reproducir. Si el navegador lo bloquea, no hay error visible:
// se espera al siguiente gesto. Siempre resuelve.
// No mira `paused` antes: un intento de autoplay al cargar puede seguir pendiente
// cuando llega el gesto, y play() sobre algo que ya suena no hace nada.
export function playMusic(): Promise<void> {
  const el = getMusicEl();
  if (!el) return Promise.resolve();
  return el.play().then(
    () => undefined,
    () => undefined,
  );
}

export function pauseMusic(): void {
  getMusicEl()?.pause();
}

// Crea el grafo Web Audio una sola vez. Llamar solo desde un gesto del usuario
// (un AudioContext creado fuera de gesto arranca suspendido y silenciaría el audio).
export function ensureAudioGraph(): void {
  const el = getMusicEl();
  if (!el) return;
  try {
    if (!ctx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctor) return;
      ctx = new Ctor();
      const source = ctx.createMediaElementSource(el);
      analyser = ctx.createAnalyser();
      analyser.fftSize = FFT_SIZE;
      analyser.smoothingTimeConstant = 0.5;
      const gain = ctx.createGain();
      gain.gain.value = MUSIC_VOLUME;
      // Rama 1: analizador (solo lectura, sin salida). Rama 2: gain -> altavoces.
      source.connect(analyser);
      source.connect(gain);
      gain.connect(ctx.destination);
      freqData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
      el.volume = 1; // el GainNode ya controla el nivel; evita multiplicar
    }
    if (ctx.state === "suspended") {
      void ctx.resume().catch(() => undefined);
    }
  } catch {
    // Sin Web Audio la música suena igual; el canvas simplemente no reacciona
  }
}

// Lee la energía de graves de este frame. Llamar una vez por frame, solo si
// el usuario no pidió movimiento reducido.
export function sampleRhythm(now: number): Rhythm {
  let bass = 0;
  if (analyser && freqData && isPlaying()) {
    analyser.getByteFrequencyData(freqData);
    let sum = 0;
    for (let i = 0; i < BASS_BINS; i++) sum += freqData[i] ?? 0;
    bass = sum / (BASS_BINS * 255);
  }

  const s = rhythmState;
  // Ataque rápido, caída lenta: se nota el ritmo sin parpadear
  s.level += (bass - s.level) * (bass > s.level ? 0.5 : 0.12);
  // Promedio lento de graves: referencia para detectar golpes
  s.floor += (bass - s.floor) * 0.03;

  let kick = false;
  if (bass - s.floor > KICK_MARGIN && now - s.lastKickAt > KICK_COOLDOWN_MS) {
    kick = true;
    s.lastKickAt = now;
    s.pulse = 1;
  } else {
    s.pulse *= 0.86;
  }

  return { level: s.level, pulse: s.pulse, kick };
}
