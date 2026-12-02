/**
 * Motor de sonido 100 % sintetizado con Web Audio API (sin archivos ni dependencias).
 *
 * Garantías:
 * - Perezoso: el `AudioContext` se crea recién al primer gesto o al primer efecto.
 * - Seguro: si no hay `AudioContext` (jsdom, navegadores restringidos) o algo falla,
 *   todos los métodos degradan a no-op y nunca lanzan excepciones.
 * - Suave: toda envolvente y todo cambio de volumen usa rampas (sin clics digitales);
 *   los efectos pasan por un pasa-bajos a 2.4 kHz y la música por uno a 650 Hz.
 */
import { DEFAULT_AUDIO_PREFERENCES, type AudioPreferences } from './preferences';

export type SfxCue = 'click' | 'select' | 'correct' | 'wrong' | 'fanfare';

// ---------------------------------------------------------------------------
// Constantes de mezcla
// ---------------------------------------------------------------------------

/** Ganancia del bus de efectos = sfxVolume × escala (0.6 → 0.3; los picos de nota quedan en ≈ 0.03–0.06). */
export const SFX_BUS_SCALE = 0.5;
/** Ganancia del bus de música = musicVolume × escala (0.35 → 0.0525: acompaña sin distraer). */
export const MUSIC_BUS_SCALE = 0.15;
/** Corte del pasa-bajos global de efectos: nada estridente por encima de ~2.5 kHz. */
export const SFX_MASTER_CUTOFF_HZ = 2400;
/** Corte del pasa-bajos de la música ambiental (pad cálido tipo lo-fi). */
export const MUSIC_CUTOFF_HZ = 650;

const SILENCE = 0.0001; // las rampas exponenciales no admiten 0
const PARAM_RAMP_S = 0.12;
const MUSIC_FADE_IN_S = 1.5;
const MUSIC_FADE_OUT_S = 0.4;

// ---------------------------------------------------------------------------
// Recetas de efectos (datos, no condicionales)
// ---------------------------------------------------------------------------

interface NoteSpec {
  readonly freq: number;
  /** Inicio relativo, en segundos. */
  readonly at: number;
  /** Duración total de la nota, en segundos. */
  readonly dur: number;
  readonly wave: OscillatorType;
  readonly peak: number;
  readonly attack: number;
  readonly detune?: number;
}

interface CueRecipe {
  /** Corte del pasa-bajos propio del efecto. */
  readonly cutoff: number;
  readonly notes: readonly NoteSpec[];
}

const C3 = 130.81;
const E3 = 164.81;
const C5 = 523.25;
const E5 = 659.25;
const G5 = 783.99;
const C6 = 1046.5;

/** Nota cálida: triángulo + seno levemente desafinados. */
function warm(freq: number, at: number, dur: number, peak: number): readonly NoteSpec[] {
  return [
    { freq, at, dur, wave: 'triangle', peak, attack: 0.012, detune: -4 },
    { freq, at, dur, wave: 'sine', peak: peak * 0.7, attack: 0.012, detune: 4 },
  ];
}

export const SFX_RECIPES: Readonly<Record<SfxCue, CueRecipe>> = {
  click: { cutoff: 1800, notes: [{ freq: 520, at: 0, dur: 0.018, wave: 'sine', peak: 0.1, attack: 0.003 }] },
  select: { cutoff: 2000, notes: [{ freq: 587.33, at: 0, dur: 0.03, wave: 'triangle', peak: 0.14, attack: 0.004 }] },
  correct: {
    cutoff: 2200,
    notes: [...warm(C5, 0, 0.16, 0.12), ...warm(E5, 0.06, 0.16, 0.11), ...warm(G5, 0.12, 0.16, 0.1)],
  },
  wrong: {
    cutoff: 450,
    notes: [
      { freq: E3, at: 0, dur: 0.12, wave: 'triangle', peak: 0.22, attack: 0.01 },
      { freq: C3, at: 0.1, dur: 0.12, wave: 'triangle', peak: 0.22, attack: 0.01 },
    ],
  },
  fanfare: {
    cutoff: SFX_MASTER_CUTOFF_HZ,
    notes: [...warm(C5, 0, 0.2, 0.1), ...warm(E5, 0.09, 0.2, 0.1), ...warm(G5, 0.18, 0.22, 0.1), ...warm(C6, 0.27, 0.4, 0.08)],
  },
};

/** Duración total de un efecto (útil para tests y documentación). */
export function cueDuration(cue: SfxCue): number {
  return Math.max(...SFX_RECIPES[cue].notes.map((n) => n.at + n.dur));
}

// ---------------------------------------------------------------------------
// Música ambiental: Fmaj7 → Em7 → Dm7 → Cmaj7 a 68 BPM
// ---------------------------------------------------------------------------

export const MUSIC_BPM = 68;
const BEAT_S = 60 / MUSIC_BPM;
export const CHORD_SECONDS = BEAT_S * 4;
const LOOKAHEAD_S = 4;
const SCHEDULER_INTERVAL_MS = 1000;
const PAD_PEAK = 0.09;
const PAD_RELEASE_S = 0.9;
const PLUCK_PEAK = 0.05;
/** Pulsos (en tiempos) donde suena la tecla eléctrica: patrón relajado. */
const PLUCK_BEATS: readonly number[] = [0, 1.5, 3];

export const PROGRESSION: readonly (readonly number[])[] = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [164.81, 196.0, 246.94, 293.66], // Em7
  [146.83, 174.61, 220.0, 261.63], // Dm7
  [130.81, 164.81, 196.0, 246.94], // Cmaj7
];

// ---------------------------------------------------------------------------
// Entorno inyectable
// ---------------------------------------------------------------------------

type VisibilityDoc = Pick<Document, 'visibilityState' | 'addEventListener' | 'removeEventListener'>;

export interface SoundEngineEnv {
  readonly createContext: () => AudioContext | null;
  /** Destino de los gestos que desbloquean el audio (normalmente `window`). */
  readonly gestureTarget: EventTarget | null;
  readonly doc: VisibilityDoc | null;
}

type AudioContextCtor = new () => AudioContext;

export function createBrowserAudioContext(): AudioContext | null {
  try {
    const g = globalThis as { AudioContext?: AudioContextCtor; webkitAudioContext?: AudioContextCtor };
    const Ctor = g.AudioContext ?? g.webkitAudioContext;
    return typeof Ctor === 'function' ? new Ctor() : null;
  } catch {
    return null;
  }
}

export function browserSoundEnv(): SoundEngineEnv {
  return {
    createContext: createBrowserAudioContext,
    gestureTarget: typeof window === 'undefined' ? null : window,
    doc: typeof document === 'undefined' ? null : document,
  };
}

const GESTURE_EVENTS = ['pointerdown', 'keydown', 'touchend'] as const;

interface MusicSession {
  readonly gain: GainNode;
  readonly sources: Set<OscillatorNode>;
  timer: ReturnType<typeof setTimeout> | null;
  nextTime: number;
  index: number;
}

/** Ejecuta `fn` sin propagar nunca una excepción. */
function safely<T>(fn: () => T, fallback: T): T {
  try {
    return fn();
  } catch {
    return fallback;
  }
}

function rampTo(param: AudioParam, value: number, now: number, seconds = PARAM_RAMP_S): void {
  param.cancelScheduledValues(now);
  param.setValueAtTime(param.value, now);
  param.linearRampToValueAtTime(value, now + seconds);
}

export class SoundEngine {
  private prefs: AudioPreferences;
  private ctx: AudioContext | null = null;
  private contextUnavailable = false;
  private sfxBus: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private music: MusicSession | null = null;
  private unlocked = false;
  private attached = false;

  constructor(
    private readonly env: SoundEngineEnv = browserSoundEnv(),
    initial: AudioPreferences = DEFAULT_AUDIO_PREFERENCES,
  ) {
    this.prefs = initial;
  }

  // ------------------------------------------------------------------ ciclo de vida

  /** Escucha el primer gesto (política de autoplay) y los cambios de visibilidad. Idempotente. */
  attach(): void {
    safely(() => {
      if (this.attached) return;
      this.attached = true;
      if (!this.unlocked) this.addGestureListeners();
      this.env.doc?.addEventListener('visibilitychange', this.onVisibilityChange);
    }, undefined);
  }

  /** Quita listeners y detiene la música. El motor puede volver a `attach()`-earse (StrictMode). */
  detach(): void {
    safely(() => {
      this.attached = false;
      this.removeGestureListeners();
      this.env.doc?.removeEventListener('visibilitychange', this.onVisibilityChange);
      this.stopMusic();
    }, undefined);
  }

  get isUnlocked(): boolean {
    return this.unlocked;
  }

  get isMusicPlaying(): boolean {
    return this.music !== null;
  }

  get preferences(): AudioPreferences {
    return this.prefs;
  }

  /** Aplica preferencias en caliente: volúmenes con rampa, arranque/parada de la música. */
  setPreferences(next: AudioPreferences): void {
    safely(() => {
      this.prefs = next;
      const ctx = this.ctx;
      if (ctx && this.sfxBus && this.musicBus) {
        rampTo(this.sfxBus.gain, this.sfxTarget(), ctx.currentTime);
        rampTo(this.musicBus.gain, this.musicTarget(), ctx.currentTime);
      }
      if (next.musicEnabled) this.startMusic();
      else this.stopMusic();
    }, undefined);
  }

  /** Desbloqueo explícito (lo invocan los listeners de gesto). */
  unlock(): void {
    safely(() => {
      this.unlocked = true;
      // Con todo silenciado no se crea el contexto; se hará al reactivar algún canal.
      if (!this.prefs.sfxEnabled && !this.prefs.musicEnabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      this.resumeContext(ctx).then(
        () => {
          if (ctx.state === 'running') this.removeGestureListeners();
        },
        () => undefined,
      );
      this.startMusic();
    }, undefined);
  }

  // ------------------------------------------------------------------ efectos

  playClick(): void {
    this.play('click');
  }

  playSelect(): void {
    this.play('select');
  }

  playCorrect(): void {
    this.play('correct');
  }

  playWrong(): void {
    this.play('wrong');
  }

  playFanfare(): void {
    this.play('fanfare');
  }

  play(cue: SfxCue): void {
    safely(() => {
      if (!this.prefs.sfxEnabled || this.prefs.sfxVolume <= 0) return;
      const ctx = this.ensureContext();
      const bus = this.sfxBus;
      if (!ctx || !bus) return;
      if (ctx.state === 'suspended') void this.resumeContext(ctx).catch(() => undefined);

      const recipe = SFX_RECIPES[cue];
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(recipe.cutoff, ctx.currentTime);
      filter.Q.setValueAtTime(0.7, ctx.currentTime);
      filter.connect(bus);

      const t0 = ctx.currentTime + 0.005;
      let pending = recipe.notes.length;
      const release = () => {
        pending -= 1;
        if (pending === 0) safely(() => filter.disconnect(), undefined);
      };
      for (const note of recipe.notes) this.scheduleNote(ctx, filter, note, t0, release);
    }, undefined);
  }

  // ------------------------------------------------------------------ música

  startMusic(): void {
    safely(() => {
      if (this.music || !this.unlocked || !this.prefs.musicEnabled || this.isHidden()) return;
      const ctx = this.ensureContext();
      const bus = this.musicBus;
      if (!ctx || !bus || ctx.state === 'closed') return;
      if (ctx.state === 'suspended') void this.resumeContext(ctx).catch(() => undefined);
      const now = ctx.currentTime;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(SILENCE, now);
      gain.gain.linearRampToValueAtTime(1, now + MUSIC_FADE_IN_S);
      gain.connect(bus);
      this.music = { gain, sources: new Set(), timer: null, nextTime: now + 0.1, index: 0 };
      this.tick();
    }, undefined);
  }

  /** Detiene la música con un fundido corto y libera osciladores y timers. */
  stopMusic(): void {
    safely(() => {
      const session = this.music;
      if (!session) return;
      this.music = null;
      if (session.timer !== null) clearTimeout(session.timer);
      session.timer = null;
      const ctx = this.ctx;
      if (!ctx) return;
      const now = ctx.currentTime;
      rampTo(session.gain.gain, SILENCE, now, MUSIC_FADE_OUT_S);
      for (const osc of session.sources) safely(() => osc.stop(now + MUSIC_FADE_OUT_S + 0.05), undefined);
      session.sources.clear();
      setTimeout(() => safely(() => session.gain.disconnect(), undefined), (MUSIC_FADE_OUT_S + 0.2) * 1000);
    }, undefined);
  }

  private tick = (): void => {
    safely(() => {
      const session = this.music;
      const ctx = this.ctx;
      if (!session || !ctx) return;
      // Si el timer se atrasó (pestaña ocupada), retoma desde "ahora" en vez de amontonar acordes.
      if (session.nextTime < ctx.currentTime) session.nextTime = ctx.currentTime + 0.05;
      while (session.nextTime < ctx.currentTime + LOOKAHEAD_S) {
        const chord = PROGRESSION[session.index % PROGRESSION.length] ?? [];
        this.scheduleChord(ctx, session, chord, session.nextTime);
        session.nextTime += CHORD_SECONDS;
        session.index = (session.index + 1) % PROGRESSION.length;
      }
      session.timer = setTimeout(this.tick, SCHEDULER_INTERVAL_MS);
    }, undefined);
  };

  private scheduleChord(ctx: AudioContext, session: MusicSession, chord: readonly number[], t: number): void {
    const end = t + CHORD_SECONDS;
    // Pad: cada nota con seno + triángulo desafinados ±5 cents; se solapa con el acorde siguiente.
    for (const freq of chord) {
      const env = ctx.createGain();
      env.gain.setValueAtTime(SILENCE, t);
      env.gain.linearRampToValueAtTime(PAD_PEAK, t + 1.2);
      env.gain.setValueAtTime(PAD_PEAK, end - 0.2);
      env.gain.exponentialRampToValueAtTime(SILENCE, end + PAD_RELEASE_S);
      env.connect(session.gain);
      for (const [wave, detune] of [['sine', -5], ['triangle', 5]] as const) {
        this.startMusicOsc(ctx, session, env, wave, freq, detune, t, end + PAD_RELEASE_S + 0.05);
      }
    }
    // Teclas eléctricas suaves: una nota del acorde, una octava arriba, en pulsos relajados.
    PLUCK_BEATS.forEach((beat, i) => {
      const freq = (chord[(i + 1) % chord.length] ?? 0) * 2;
      if (freq <= 0) return;
      const at = t + beat * BEAT_S;
      const env = ctx.createGain();
      env.gain.setValueAtTime(SILENCE, at);
      env.gain.linearRampToValueAtTime(PLUCK_PEAK, at + 0.02);
      env.gain.exponentialRampToValueAtTime(SILENCE, at + BEAT_S * 1.6);
      env.connect(session.gain);
      this.startMusicOsc(ctx, session, env, 'sine', freq, 0, at, at + BEAT_S * 1.6 + 0.05);
    });
  }

  private startMusicOsc(
    ctx: AudioContext,
    session: MusicSession,
    env: GainNode,
    wave: OscillatorType,
    freq: number,
    detune: number,
    start: number,
    stop: number,
  ): void {
    const osc = ctx.createOscillator();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, start);
    osc.detune.setValueAtTime(detune, start);
    osc.connect(env);
    session.sources.add(osc);
    osc.onended = () => {
      session.sources.delete(osc);
      safely(() => {
        osc.disconnect();
        env.disconnect();
      }, undefined);
    };
    osc.start(start);
    osc.stop(stop);
  }

  // ------------------------------------------------------------------ internos

  private scheduleNote(ctx: AudioContext, out: AudioNode, note: NoteSpec, t0: number, onDone: () => void): void {
    const start = t0 + note.at;
    const end = start + note.dur;
    const env = ctx.createGain();
    env.gain.setValueAtTime(SILENCE, start);
    env.gain.linearRampToValueAtTime(note.peak, start + note.attack);
    env.gain.exponentialRampToValueAtTime(SILENCE, end);
    env.connect(out);
    const osc = ctx.createOscillator();
    osc.type = note.wave;
    osc.frequency.setValueAtTime(note.freq, start);
    if (note.detune) osc.detune.setValueAtTime(note.detune, start);
    osc.connect(env);
    osc.onended = () => {
      safely(() => {
        osc.disconnect();
        env.disconnect();
      }, undefined);
      onDone();
    };
    osc.start(start);
    osc.stop(end + 0.02);
  }

  private ensureContext(): AudioContext | null {
    if (this.ctx) return this.ctx;
    if (this.contextUnavailable) return null;
    const ctx = safely(() => this.env.createContext(), null);
    if (!ctx) {
      this.contextUnavailable = true;
      return null;
    }
    try {
      const now = ctx.currentTime;
      const sfxFilter = ctx.createBiquadFilter();
      sfxFilter.type = 'lowpass';
      sfxFilter.frequency.setValueAtTime(SFX_MASTER_CUTOFF_HZ, now);
      sfxFilter.connect(ctx.destination);
      const sfxBus = ctx.createGain();
      sfxBus.gain.setValueAtTime(this.sfxTarget(), now);
      sfxBus.connect(sfxFilter);

      const musicFilter = ctx.createBiquadFilter();
      musicFilter.type = 'lowpass';
      musicFilter.frequency.setValueAtTime(MUSIC_CUTOFF_HZ, now);
      musicFilter.Q.setValueAtTime(0.5, now);
      musicFilter.connect(ctx.destination);
      const musicBus = ctx.createGain();
      musicBus.gain.setValueAtTime(this.musicTarget(), now);
      musicBus.connect(musicFilter);

      this.ctx = ctx;
      this.sfxBus = sfxBus;
      this.musicBus = musicBus;
      return ctx;
    } catch {
      this.contextUnavailable = true;
      safely(() => ctx.close().catch(() => undefined), undefined);
      return null;
    }
  }

  private resumeContext(ctx: AudioContext): Promise<void> {
    try {
      return ctx.state === 'suspended' ? Promise.resolve(ctx.resume()) : Promise.resolve();
    } catch (error) {
      return Promise.reject(error);
    }
  }

  private sfxTarget(): number {
    return this.prefs.sfxVolume * SFX_BUS_SCALE;
  }

  private musicTarget(): number {
    // Nunca 0 exacto: el bus sólo se silencia por rampa; la música se detiene aparte.
    return Math.max(this.prefs.musicVolume * MUSIC_BUS_SCALE, SILENCE);
  }

  private isHidden(): boolean {
    return this.env.doc?.visibilityState === 'hidden';
  }

  private onGesture = (): void => {
    this.unlock();
  };

  private onVisibilityChange = (): void => {
    safely(() => {
      if (this.isHidden()) this.stopMusic();
      else this.startMusic();
    }, undefined);
  };

  private addGestureListeners(): void {
    const target = this.env.gestureTarget;
    if (!target) return;
    for (const type of GESTURE_EVENTS) target.addEventListener(type, this.onGesture, { capture: true, passive: true });
  }

  private removeGestureListeners(): void {
    const target = this.env.gestureTarget;
    if (!target) return;
    for (const type of GESTURE_EVENTS) target.removeEventListener(type, this.onGesture, { capture: true });
  }
}
