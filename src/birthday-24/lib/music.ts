// Música de fondo de /birthday-24/. Un solo <audio> (en Music.astro), un solo
// AudioContext y un AnalyserNode. Lo usan Intro.astro (ENTRAR arranca la música y el
// opening late con ella), Music.astro (botón, pausa al ocultar) y Sea.astro (ritmo del canvas).
// Estado a nivel de módulo. No hay persistencia: cada visita empieza en el splash.

// ---- Constantes de sensibilidad (afinar aquí) -------------------------------
const FFT_SIZE = 2048; // 1024 bins; con 48 kHz cada bin mide ~23 Hz (los rangos se calculan con sampleRate)
const SMOOTHING = 0.3; // suavizado interno del AnalyserNode (menor = responde antes)
// Ventana de dB del analizador. Por defecto (-100..-30) los graves de una canción
// fuerte saturan en 255 y no queda margen para notar los golpes.
const ANALYSER_MIN_DB = -75;
const ANALYSER_MAX_DB = -10;
// Bandas en Hz. Cada una se convierte a bins con el sampleRate real del contexto.
const KICK_LOW_HZ = 40; // bombo: SOLO esta banda decide los golpes
const KICK_HIGH_HZ = 120;
const BASS_LOW_HZ = 40; // graves: amplitud de las ondas y tamaño de las partículas
const BASS_HIGH_HZ = 250;
const MID_LOW_HZ = 1000; // medios: voces, sintes, charles
const MID_HIGH_HZ = 5500;
const KICK_ATTACK_MS = 10; // el bombo sube en el mismo frame en que llega
const KICK_RELEASE_MS = 60;
const BASS_ATTACK_MS = 25; // la energía sube casi al instante con cada golpe
const BASS_RELEASE_MS = 120; // y vuelve al reposo en ~0,3 s, sin parpadear
const MID_ATTACK_MS = 40;
const MID_RELEASE_MS = 160;
const AGC_DECAY_MS = 3000; // el "máximo reciente" de cada banda baja con esta constante
const AGC_MIN_PEAK = 0.12; // por debajo de esto no se amplifica el ruido de fondo
// Onset del bombo (solo banda kick): subida positiva frame a frame (flujo) por encima de un
// mínimo. Un promedio de corto plazo no sirve aquí: el bajo sostenido de la canción mantiene
// la banda alta entre golpes y la subida contra el promedio desaparece.
const KICK_FLUX_MIN = 0.12; // subida mínima de la banda entre dos frames (escala 0-1, normalizada)
const KICK_MIN_LEVEL = 0.3; // y nivel absoluto mínimo de la banda
// Histéresis relativa: tras un golpe, el bombo solo vuelve a contar cuando la banda ha
// bajado esta distancia desde su pico (el bajo entre golpes no baja hasta 0,5 en esta canción).
const KICK_REARM_DROP = 0.25;
const KICK_COOLDOWN_MS = 170; // absorbe los rebotes del mismo golpe (~120-150 ms)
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

interface BinRange {
  from: number; // primer bin (incluido)
  to: number; // último bin (excluido)
}

// Rangos de bins de cada banda, calculados al crear el grafo con el sampleRate real
let bands: Record<"kick" | "bass" | "mid", BinRange> = {
  kick: { from: 0, to: 1 },
  bass: { from: 0, to: 1 },
  mid: { from: 1, to: 2 },
};

export interface Rhythm {
  bass: number; // 0..1, energía de graves (40-250 Hz) normalizada y suavizada
  mid: number; // 0..1, energía de medios (1-5,5 kHz) normalizada y suavizada
  pulse: number; // 1 en el golpe del bombo, decae a 0
  kick: boolean; // true solo en el frame del golpe
}

interface BandState {
  peak: number; // máximo reciente (AGC), decae con AGC_DECAY_MS
  smooth: number; // salida suavizada con ataque/caída
}

const rhythmState = {
  kick: { peak: 0, smooth: 0 } as BandState,
  bass: { peak: 0, smooth: 0 } as BandState,
  mid: { peak: 0, smooth: 0 } as BandState,
  prevKick: 0, // energía del bombo en el frame anterior (flujo)
  pulse: 0,
  lastKickAt: -Infinity,
  armed: true, // histéresis: un golpe solo cuenta si antes la energía volvió a bajar
  kickPeak: 0, // pico de la banda kick desde el último golpe (para la histéresis)
  out: { bass: 0, mid: 0, pulse: 0, kick: false } as Rhythm,
  lastNow: null as number | null,
  kicks: 0,
  kickRaw: 0,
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

// La canción arranca en este segundo (se salta el silencio/intro del archivo).
// Solo aplica a la primera reproducción; el loop vuelve al segundo 0.
const START_OFFSET_S = 1;
let startApplied = false;

// Carga los metadatos del audio sin reproducir (llamar al abrir el splash). Con
// preload="none" iOS Safari ignora currentTime hasta tener metadatos, y el salto
// al segundo START_OFFSET_S se oiría como un tropiezo al darle a ENTRAR.
export function preloadMusic(): void {
  const el = getMusicEl();
  if (!el || el.preload === "auto") return;
  el.preload = "auto";
  el.load();
}

function applyStartOffset(el: HTMLAudioElement): void {
  if (startApplied || el.readyState < 1) return;
  startApplied = true;
  el.currentTime = START_OFFSET_S;
}

// Intenta reproducir. Llamar solo desde un gesto del usuario (ENTRAR o el botón):
// si el navegador lo bloquea, no hay error visible. Siempre resuelve.
export function playMusic(): Promise<void> {
  const el = getMusicEl();
  if (!el) return Promise.resolve();
  applyStartOffset(el);
  return el.play().then(
    () => {
      // Sin metadatos al pulsar (conexión lenta): se aplica en cuanto arranca
      applyStartOffset(el);
    },
    () => undefined,
  );
}

export function pauseMusic(): void {
  getMusicEl()?.pause();
}

// Bins que cubren [lowHz, highHz] con la resolución del analizador
function binRange(
  lowHz: number,
  highHz: number,
  binHz: number,
  binCount: number,
): BinRange {
  const from = Math.min(binCount - 1, Math.max(0, Math.floor(lowHz / binHz)));
  const to = Math.min(binCount, Math.max(from + 1, Math.ceil(highHz / binHz)));
  return { from, to };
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
      const binHz = ctx.sampleRate / analyser.fftSize;
      const n = analyser.frequencyBinCount;
      bands = {
        kick: binRange(KICK_LOW_HZ, KICK_HIGH_HZ, binHz, n),
        bass: binRange(BASS_LOW_HZ, BASS_HIGH_HZ, binHz, n),
        mid: binRange(MID_LOW_HZ, MID_HIGH_HZ, binHz, n),
      };
      el.volume = 1; // el GainNode ya controla el nivel; evita multiplicar
    }
    // iOS deja el contexto en "suspended" o "interrupted" (llamadas, segundo plano, silencio):
    // cualquier estado distinto de "running" se reanuda dentro del gesto.
    if (ctx.state !== "running") {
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

function bandAverage(data: Uint8Array, range: BinRange): number {
  let sum = 0;
  for (let i = range.from; i < range.to; i++) sum += data[i] ?? 0;
  return sum / ((range.to - range.from) * 255);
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

// Lee bombo, graves y medios de este frame y detecta golpes. Llamar una vez por frame
// (varios llamadores en el mismo frame reciben la misma muestra), solo si el usuario
// no pidió movimiento reducido.
export function sampleRhythm(now: number): Rhythm {
  const s = rhythmState;
  if (s.lastNow === now) return s.out;
  const dt =
    s.lastNow === null ? 16 : Math.min(100, Math.max(0, now - s.lastNow));
  s.lastNow = now;

  let kickRaw = 0;
  let bassRaw = 0;
  let midRaw = 0;
  if (analyser && freqData && isPlaying()) {
    analyser.getByteFrequencyData(freqData);
    kickRaw = bandAverage(freqData, bands.kick);
    bassRaw = bandAverage(freqData, bands.bass);
    midRaw = bandAverage(freqData, bands.mid);
  }

  const kickNorm = normalize(s.kick, kickRaw, dt);
  const bassNorm = normalize(s.bass, bassRaw, dt);
  const midNorm = normalize(s.mid, midRaw, dt);
  smoothBand(s.kick, kickNorm, dt, KICK_ATTACK_MS, KICK_RELEASE_MS);
  smoothBand(s.bass, bassNorm, dt, BASS_ATTACK_MS, BASS_RELEASE_MS);
  smoothBand(s.mid, midNorm, dt, MID_ATTACK_MS, MID_RELEASE_MS);

  // Onset del bombo: solo la banda kick. Cuenta si sube por encima de su promedio de
  // corto plazo, sube de golpe frame a frame y supera un nivel mínimo, con histéresis
  // y cooldown. El promedio se actualiza después de medir (usa los frames anteriores).
  const level = s.kick.smooth;
  const flux = level - s.prevKick;
  if (!s.armed) s.kickPeak = Math.max(s.kickPeak, level);
  if (level < s.kickPeak - KICK_REARM_DROP) s.armed = true;
  const isKick =
    s.armed &&
    flux > KICK_FLUX_MIN &&
    level > KICK_MIN_LEVEL &&
    now - s.lastKickAt > KICK_COOLDOWN_MS;
  s.prevKick = level;
  s.kickRaw = kickRaw;
  s.bassRaw = bassRaw;
  s.midRaw = midRaw;

  if (isKick) {
    s.armed = false;
    s.kickPeak = level;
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

// Solo para el medidor de ?beatdebug (Beat.astro): estado del AudioContext y si el
// analizador recibe algún dato distinto de cero ahora mismo.
export function audioStatus(): {
  state: string;
  graph: boolean;
  data: boolean;
  playing: boolean;
} {
  const playing = isPlaying();
  if (!ctx || !analyser || !freqData) {
    return {
      state: ctx ? ctx.state : "sin grafo",
      graph: false,
      data: false,
      playing,
    };
  }
  analyser.getByteFrequencyData(freqData);
  let max = 0;
  for (let i = 0; i < freqData.length; i++) {
    if ((freqData[i] ?? 0) > max) max = freqData[i] ?? 0;
  }
  return { state: ctx.state, graph: true, data: max > 0, playing };
}

// Solo para depurar/verificar en el navegador: estado interno y contador de golpes.
export function rhythmDebug() {
  const s = rhythmState;
  return {
    kick: s.kick.smooth,
    kickRaw: s.kickRaw,
    bass: s.bass.smooth,
    mid: s.mid.smooth,
    bassRaw: s.bassRaw,
    midRaw: s.midRaw,
    pulse: s.pulse,
    kicks: s.kicks,
    out: s.out,
    bands,
  };
}
