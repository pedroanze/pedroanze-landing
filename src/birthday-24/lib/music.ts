// Música de fondo de /birthday-24/. Un solo <audio> (en Music.astro), un solo
// AudioContext y un AnalyserNode. Lo usan Intro.astro (ENTRAR arranca la música),
// Music.astro (botón, pausa al ocultar la pestaña) y Sea.astro (ritmo del canvas).
// Estado a nivel de módulo. No hay persistencia: cada visita empieza en el splash.

// ---- Constantes de sensibilidad (afinar aquí) -------------------------------
const FFT_SIZE = 256; // 128 bins; con 44.1-48 kHz cada bin mide ~180 Hz
const SMOOTHING = 0.4; // suavizado interno del AnalyserNode (menor = responde antes)
// Ventana de dB del analizador. Por defecto (-100..-30) los graves de una canción
// fuerte saturan en 255 y no queda margen para notar los golpes.
const ANALYSER_MIN_DB = -75;
const ANALYSER_MAX_DB = -10;
const BASS_BINS = 6; // bins 0-5: graves (< ~1 kHz)
const MID_BIN_START = 6; // bins 6-29: medios (~1-5 kHz): voces, sintes, charles
const MID_BIN_END = 30;
const BASS_ATTACK_MS = 25; // la energía sube casi al instante con cada golpe
const BASS_RELEASE_MS = 120; // y vuelve al reposo en ~0,3 s, sin parpadear
const MID_ATTACK_MS = 40;
const MID_RELEASE_MS = 160;
const AGC_DECAY_MS = 3000; // el "máximo reciente" de cada banda baja con esta constante
const AGC_MIN_PEAK = 0.12; // por debajo de esto no se amplifica el ruido de fondo
const KICK_FLOOR_MS = 500; // promedio lento de graves: la referencia del golpe
const KICK_MARGIN = 0.07; // cuánto debe superar ese promedio (escala 0-1, normalizada)
const KICK_MIN_LEVEL = 0.25; // y además estar por encima de este nivel absoluto
const KICK_COOLDOWN_MS = 170; // tiempo mínimo entre dos golpes
const CONTRAST_KNEE = 0.45; // por debajo de esta fracción la banda queda en reposo (0 = sin recorte)
const KICK_PULSE_MS = 110; // el pulso del golpe decae a ~10% en ~250 ms
// -----------------------------------------------------------------------------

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

export interface Rhythm {
  bass: number; // 0..1, energía de graves normalizada y suavizada
  mid: number; // 0..1, energía de medios normalizada y suavizada
  pulse: number; // 1 en el golpe, decae a 0
  kick: boolean; // true solo en el frame del golpe
}

interface BandState {
  peak: number; // máximo reciente (AGC), decae con AGC_DECAY_MS
  smooth: number; // salida suavizada con ataque/caída
}

const rhythmState = {
  bass: { peak: 0, smooth: 0 } as BandState,
  mid: { peak: 0, smooth: 0 } as BandState,
  floor: 0, // promedio lento de graves normalizadas
  pulse: 0,
  lastKickAt: -Infinity,
  armed: true, // histéresis: un golpe solo cuenta si antes la energía volvió al promedio
  out: { bass: 0, mid: 0, pulse: 0, kick: false } as Rhythm,
  lastNow: null as number | null,
  kicks: 0,
  bassNorm: 0,
  bassRaw: 0,
  midRaw: 0,
};

export const SILENT_RHYTHM: Rhythm = { bass: 0, mid: 0, pulse: 0, kick: false };

export function getMusicEl(): HTMLAudioElement | null {
  if (!audioEl) {
    audioEl = document.querySelector<HTMLAudioElement>("#b24-music");
    if (audioEl) audioEl.volume = MUSIC_VOLUME; // respaldo hasta crear el grafo
  }
  return audioEl;
}

export function isPlaying(): boolean {
  const el = getMusicEl();
  return !!el && !el.paused;
}

// Intenta reproducir. Llamar solo desde un gesto del usuario (ENTRAR o el botón):
// si el navegador lo bloquea, no hay error visible. Siempre resuelve.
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
      analyser.smoothingTimeConstant = SMOOTHING;
      analyser.minDecibels = ANALYSER_MIN_DB;
      analyser.maxDecibels = ANALYSER_MAX_DB;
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

// Coeficiente de un filtro de primer orden que depende del tiempo real del frame,
// así el ritmo se siente igual a 60 y a 120 Hz.
function step(dtMs: number, tauMs: number): number {
  return 1 - Math.exp(-dtMs / tauMs);
}

function bandAverage(data: Uint8Array, from: number, to: number): number {
  let sum = 0;
  for (let i = from; i < to; i++) sum += data[i] ?? 0;
  return sum / ((to - from) * 255);
}

// AGC simple: divide por el máximo reciente de la banda (con caída lenta), así
// la sensibilidad no depende de si la canción está fuerte o bajita.
function normalize(band: BandState, raw: number, dtMs: number): number {
  band.peak = Math.max(raw, band.peak * Math.exp(-dtMs / AGC_DECAY_MS));
  return Math.min(1, raw / Math.max(band.peak, AGC_MIN_PEAK));
}

function smoothBand(
  band: BandState,
  target: number,
  dtMs: number,
  attackMs: number,
  releaseMs: number,
) {
  const tau = target > band.smooth ? attackMs : releaseMs;
  band.smooth += (target - band.smooth) * step(dtMs, tau);
}

// Recorte de contraste: entre golpes la banda vuelve cerca de 0, en los golpes llega a 1.
function contrast(v: number): number {
  return Math.max(0, (v - CONTRAST_KNEE) / (1 - CONTRAST_KNEE));
}

// Lee graves y medios de este frame y detecta golpes. Llamar una vez por frame,
// solo si el usuario no pidió movimiento reducido.
export function sampleRhythm(now: number): Rhythm {
  const s = rhythmState;
  const dt =
    s.lastNow === null ? 16 : Math.min(100, Math.max(0, now - s.lastNow));
  s.lastNow = now;

  let bassRaw = 0;
  let midRaw = 0;
  if (analyser && freqData && isPlaying()) {
    analyser.getByteFrequencyData(freqData);
    bassRaw = bandAverage(freqData, 0, BASS_BINS);
    midRaw = bandAverage(freqData, MID_BIN_START, MID_BIN_END);
  }

  const bassNorm = normalize(s.bass, bassRaw, dt);
  const midNorm = normalize(s.mid, midRaw, dt);
  smoothBand(s.bass, bassNorm, dt, BASS_ATTACK_MS, BASS_RELEASE_MS);
  smoothBand(s.mid, midNorm, dt, MID_ATTACK_MS, MID_RELEASE_MS);

  // Golpe: la banda suavizada sube por encima del promedio lento, con nivel
  // mínimo, cooldown y re-armado. La comparación usa el promedio de los frames
  // anteriores (antes de actualizarlo). Suavizar evita contar el ruido frame a frame.
  const level = s.bass.smooth;
  if (level - s.floor < KICK_MARGIN / 2) s.armed = true;
  const isKick =
    s.armed &&
    level - s.floor > KICK_MARGIN &&
    level > KICK_MIN_LEVEL &&
    now - s.lastKickAt > KICK_COOLDOWN_MS;
  s.floor += (level - s.floor) * step(dt, KICK_FLOOR_MS);
  s.bassNorm = bassNorm;
  s.bassRaw = bassRaw;
  s.midRaw = midRaw;

  if (isKick) {
    s.armed = false;
    s.lastKickAt = now;
    s.pulse = 1;
    s.kicks++;
  } else {
    s.pulse *= Math.exp(-dt / KICK_PULSE_MS);
  }

  s.out = {
    bass: contrast(s.bass.smooth),
    mid: contrast(s.mid.smooth),
    pulse: s.pulse,
    kick: isKick,
  };
  return s.out;
}

// Solo para depurar/verificar en el navegador: estado interno y contador de golpes.
export function rhythmDebug() {
  const s = rhythmState;
  return {
    bass: s.bass.smooth,
    mid: s.mid.smooth,
    bassRaw: s.bassRaw,
    midRaw: s.midRaw,
    bassNorm: s.bassNorm,
    floor: s.floor,
    pulse: s.pulse,
    kicks: s.kicks,
    out: s.out,
  };
}
