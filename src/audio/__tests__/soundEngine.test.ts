import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_AUDIO_PREFERENCES, type AudioPreferences } from '../preferences';
import {
  CHORD_SECONDS,
  MUSIC_BUS_SCALE,
  MUSIC_CUTOFF_HZ,
  SFX_MASTER_CUTOFF_HZ,
  SFX_RECIPES,
  SoundEngine,
  createBrowserAudioContext,
  cueDuration,
  type SfxCue,
  type SoundEngineEnv,
} from '../soundEngine';
import { FakeAudioContext, asAudioContext, type FakeGain } from './fakeAudio';

const ALL_CUES: readonly SfxCue[] = ['click', 'select', 'correct', 'wrong', 'fanfare'];

let visibility: DocumentVisibilityState = 'visible';

function setVisibility(state: DocumentVisibilityState) {
  visibility = state;
  document.dispatchEvent(new Event('visibilitychange'));
}

function makeEngine(prefs: AudioPreferences = DEFAULT_AUDIO_PREFERENCES) {
  const contexts: FakeAudioContext[] = [];
  const env: SoundEngineEnv = {
    createContext: () => {
      const ctx = new FakeAudioContext();
      contexts.push(ctx);
      return asAudioContext(ctx);
    },
    gestureTarget: window,
    doc: document,
  };
  const engine = new SoundEngine(env, prefs);
  const ctx = () => {
    const c = contexts[0];
    if (!c) throw new Error('sin AudioContext');
    return c;
  };
  /** Buses creados por el motor (orden: filtro sfx, bus sfx, filtro música, bus música). */
  const sfxBus = () => ctx().gains[0] as FakeGain;
  const musicBus = () => ctx().gains[1] as FakeGain;
  return { engine, contexts, ctx, sfxBus, musicBus };
}

const flush = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

beforeEach(() => {
  visibility = 'visible';
  vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => visibility);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('SoundEngine sin AudioContext (jsdom / navegador restringido)', () => {
  it('jsdom no expone AudioContext y la fábrica devuelve null sin lanzar', () => {
    expect(createBrowserAudioContext()).toBeNull();
  });

  it('todas las operaciones son no-op seguras', () => {
    const engine = new SoundEngine();
    expect(() => {
      engine.attach();
      window.dispatchEvent(new Event('pointerdown'));
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
      for (const cue of ALL_CUES) engine.play(cue);
      engine.playClick();
      engine.playFanfare();
      engine.setPreferences({ ...DEFAULT_AUDIO_PREFERENCES, musicVolume: 0.9 });
      engine.startMusic();
      setVisibility('hidden');
      setVisibility('visible');
      engine.stopMusic();
      engine.detach();
    }).not.toThrow();
    expect(engine.isMusicPlaying).toBe(false);
  });

  it('si el constructor de AudioContext lanza, degrada a no-op', () => {
    const engine = new SoundEngine({
      createContext: () => {
        throw new Error('NotAllowedError');
      },
      gestureTarget: window,
      doc: document,
    });
    expect(() => {
      engine.unlock();
      engine.playCorrect();
    }).not.toThrow();
  });

  it('si el navegador expone un constructor que falla, createBrowserAudioContext devuelve null', () => {
    vi.stubGlobal('AudioContext', function Broken() {
      throw new Error('boom');
    });
    expect(createBrowserAudioContext()).toBeNull();
    vi.unstubAllGlobals();
  });

  it('usa webkitAudioContext como alternativa', () => {
    vi.stubGlobal('webkitAudioContext', FakeAudioContext);
    expect(createBrowserAudioContext()).toBeInstanceOf(FakeAudioContext);
    vi.unstubAllGlobals();
  });
});

describe('recetas de efectos', () => {
  it('respetan duraciones y frecuencias pedidas (sin estridencias)', () => {
    expect(cueDuration('click')).toBeCloseTo(0.018, 3);
    expect(cueDuration('select')).toBeCloseTo(0.03, 3);
    expect(cueDuration('correct')).toBeCloseTo(0.28, 2);
    expect(cueDuration('wrong')).toBeCloseTo(0.22, 2);
    expect(SFX_RECIPES.wrong.cutoff).toBe(450);
    for (const cue of ALL_CUES) {
      const recipe = SFX_RECIPES[cue];
      expect(recipe.cutoff).toBeLessThanOrEqual(2500);
      for (const note of recipe.notes) {
        expect(note.freq).toBeLessThan(2500);
        expect(note.peak).toBeLessThanOrEqual(0.25);
        expect(note.attack).toBeGreaterThan(0);
        expect(['sine', 'triangle']).toContain(note.wave);
      }
    }
  });

  it('wrong desciende de E3 a C3 y fanfare arpegia C5-E5-G5-C6', () => {
    expect(SFX_RECIPES.wrong.notes.map((n) => Math.round(n.freq))).toEqual([165, 131]);
    const fanfareRoots = [...new Set(SFX_RECIPES.fanfare.notes.map((n) => Math.round(n.freq)))];
    expect(fanfareRoots).toEqual([523, 659, 784, 1047]);
  });
});

describe('SoundEngine con AudioContext simulado', () => {
  it('no crea el AudioContext hasta que hace falta (perezoso)', () => {
    const { engine, contexts } = makeEngine();
    engine.attach();
    expect(contexts).toHaveLength(0);
    engine.detach();
  });

  it('arma los buses con pasa-bajos y la ganancia de música queda en 0.04–0.06 con volumen 0.35', () => {
    const { engine, ctx, musicBus, sfxBus } = makeEngine();
    engine.playClick();
    const [sfxFilter, musicFilter] = ctx().filters;
    expect(sfxFilter?.frequency.target).toBe(SFX_MASTER_CUTOFF_HZ);
    expect(musicFilter?.frequency.target).toBe(MUSIC_CUTOFF_HZ);
    expect(sfxBus().gain.target).toBeCloseTo(0.3, 5);
    const musicGain = musicBus().gain.target;
    expect(musicGain).toBeCloseTo(0.35 * MUSIC_BUS_SCALE, 5);
    expect(musicGain).toBeGreaterThanOrEqual(0.04);
    expect(musicGain).toBeLessThanOrEqual(0.06);
  });

  it.each(ALL_CUES)('play(%s) dispara osciladores con envolvente en rampa y sin clics', (cue) => {
    const { engine, ctx } = makeEngine();
    engine.play(cue);
    const oscillators = ctx().oscillators;
    expect(oscillators).toHaveLength(SFX_RECIPES[cue].notes.length);
    for (const osc of oscillators) {
      expect(osc.startTime).not.toBeNull();
      expect(osc.stopTime).toBeGreaterThan(osc.startTime ?? 0);
    }
    // Envolventes: arrancan casi en silencio, suben linealmente y bajan exponencialmente.
    const envelopes = ctx().gains.slice(2);
    expect(envelopes).toHaveLength(oscillators.length);
    for (const env of envelopes) {
      const kinds = env.gain.events.map((e) => e.kind);
      expect(kinds).toEqual(['set', 'linear', 'exp']);
      expect(env.gain.events[0]).toMatchObject({ value: 0.0001 });
    }
    // Al terminar, libera los nodos.
    for (const osc of oscillators) osc.end();
    expect(oscillators.every((o) => o.disconnected)).toBe(true);
    expect(ctx().filters[2]?.disconnected).toBe(true);
  });

  it('no suena con efectos silenciados o volumen 0', () => {
    const muted = makeEngine({ ...DEFAULT_AUDIO_PREFERENCES, sfxEnabled: false });
    muted.engine.playCorrect();
    expect(muted.contexts).toHaveLength(0);

    const silent = makeEngine({ ...DEFAULT_AUDIO_PREFERENCES, sfxVolume: 0 });
    silent.engine.playWrong();
    expect(silent.contexts).toHaveLength(0);
  });

  it('desbloquea con el primer gesto, reanuda el contexto y arranca la música', async () => {
    vi.useFakeTimers();
    const { engine, ctx } = makeEngine();
    engine.attach();
    window.dispatchEvent(new Event('pointerdown'));
    expect(engine.isUnlocked).toBe(true);
    expect(ctx().resumeCalls).toBe(1);
    expect(engine.isMusicPlaying).toBe(true);
    // Agenda al menos un acorde (4 notas × 2 osciladores + 3 teclas).
    expect(ctx().oscillators.length).toBeGreaterThanOrEqual(11);
    await vi.advanceTimersByTimeAsync(0);
    // Tras reanudar, los listeners de gesto se quitan: otro gesto no vuelve a llamar resume().
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'x' }));
    expect(ctx().resumeCalls).toBe(1);
    engine.detach();
  });

  it('no arranca la música si musicEnabled es false', () => {
    const { engine } = makeEngine({ ...DEFAULT_AUDIO_PREFERENCES, musicEnabled: false });
    engine.attach();
    window.dispatchEvent(new Event('pointerdown'));
    expect(engine.isUnlocked).toBe(true);
    expect(engine.isMusicPlaying).toBe(false);
    engine.detach();
  });

  it('con todo silenciado el gesto no crea contexto; al activar la música se crea y suena', () => {
    vi.useFakeTimers();
    const { engine, contexts } = makeEngine({ ...DEFAULT_AUDIO_PREFERENCES, sfxEnabled: false, musicEnabled: false });
    engine.attach();
    window.dispatchEvent(new Event('pointerdown'));
    expect(contexts).toHaveLength(0);
    engine.setPreferences({ ...DEFAULT_AUDIO_PREFERENCES, sfxEnabled: false, musicEnabled: true });
    expect(contexts).toHaveLength(1);
    expect(contexts[0]?.resumeCalls).toBe(1);
    expect(engine.isMusicPlaying).toBe(true);
    engine.detach();
    expect(engine.isMusicPlaying).toBe(false);
  });

  it('el programador encadena acordes y stopMusic limpia osciladores y timers', () => {
    vi.useFakeTimers();
    const { engine, ctx } = makeEngine();
    engine.unlock();
    const c = ctx();
    const initial = c.oscillators.length;
    c.currentTime = CHORD_SECONDS * 2;
    vi.advanceTimersByTime(1000);
    expect(c.oscillators.length).toBeGreaterThan(initial);

    const pending = c.oscillators.filter((o) => o.stopTime !== null && o.stopTime > c.currentTime + 1);
    engine.stopMusic();
    expect(engine.isMusicPlaying).toBe(false);
    // Los osciladores pendientes se reprograman para detenerse tras el fundido corto.
    for (const osc of pending) expect(osc.stopTime).toBeLessThanOrEqual(c.currentTime + 0.5);
    // El fundido de salida es una rampa, no un corte.
    const sessionGain = c.gains[2] as FakeGain;
    expect(sessionGain.gain.events.at(-1)).toMatchObject({ kind: 'linear', value: 0.0001 });

    const count = c.oscillators.length;
    vi.advanceTimersByTime(5000);
    expect(c.oscillators.length).toBe(count);
    expect(sessionGain.disconnected).toBe(true);
  });

  it('respeta cambios en caliente de musicEnabled y volúmenes con rampas', () => {
    vi.useFakeTimers();
    const { engine, musicBus, sfxBus } = makeEngine();
    engine.unlock();
    expect(engine.isMusicPlaying).toBe(true);

    engine.setPreferences({ ...DEFAULT_AUDIO_PREFERENCES, musicEnabled: false });
    expect(engine.isMusicPlaying).toBe(false);

    engine.setPreferences({ ...DEFAULT_AUDIO_PREFERENCES, musicVolume: 0.2, sfxVolume: 1 });
    expect(engine.isMusicPlaying).toBe(true);
    expect(musicBus().gain.events.at(-1)).toMatchObject({ kind: 'linear' });
    expect(musicBus().gain.target).toBeCloseTo(0.2 * MUSIC_BUS_SCALE, 5);
    expect(sfxBus().gain.events.at(-1)).toMatchObject({ kind: 'linear', value: 0.5 });
    engine.stopMusic();
  });

  it('se pausa con la pestaña oculta y se reanuda al volver si la música sigue activa', () => {
    vi.useFakeTimers();
    const { engine } = makeEngine();
    engine.attach();
    engine.unlock();
    expect(engine.isMusicPlaying).toBe(true);

    setVisibility('hidden');
    expect(engine.isMusicPlaying).toBe(false);
    // Mientras está oculta, ni siquiera un cambio de preferencias la arranca.
    engine.setPreferences({ ...DEFAULT_AUDIO_PREFERENCES });
    expect(engine.isMusicPlaying).toBe(false);

    setVisibility('visible');
    expect(engine.isMusicPlaying).toBe(true);

    engine.setPreferences({ ...DEFAULT_AUDIO_PREFERENCES, musicEnabled: false });
    setVisibility('hidden');
    setVisibility('visible');
    expect(engine.isMusicPlaying).toBe(false);
    engine.detach();
  });

  it('no arranca la música antes del primer gesto (política de autoplay)', () => {
    const { engine } = makeEngine();
    engine.attach();
    engine.playClick();
    engine.startMusic();
    setVisibility('visible');
    expect(engine.isMusicPlaying).toBe(false);
    engine.detach();
  });

  it('detach quita los listeners: los gestos posteriores no desbloquean', async () => {
    const { engine, contexts } = makeEngine();
    engine.attach();
    engine.detach();
    window.dispatchEvent(new Event('pointerdown'));
    await flush();
    expect(contexts).toHaveLength(0);
    expect(engine.isUnlocked).toBe(false);
  });
});
