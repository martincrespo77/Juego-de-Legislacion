import { describe, expect, it } from 'vitest';
import {
  AUDIO_STORAGE_KEY,
  DEFAULT_AUDIO_PREFERENCES,
  loadAudioPreferences,
  sanitizeAudioPreferences,
  saveAudioPreferences,
} from '../preferences';

describe('preferencias de audio', () => {
  it('usa los valores por defecto especificados', () => {
    expect(DEFAULT_AUDIO_PREFERENCES).toEqual({ sfxEnabled: true, musicEnabled: true, sfxVolume: 0.6, musicVolume: 0.35 });
    expect(Object.isFrozen(DEFAULT_AUDIO_PREFERENCES)).toBe(true);
    expect(loadAudioPreferences()).toEqual(DEFAULT_AUDIO_PREFERENCES);
  });

  it('guarda y recupera preferencias válidas con la clave v1', () => {
    const prefs = { sfxEnabled: false, musicEnabled: true, sfxVolume: 0.25, musicVolume: 0.8 };
    expect(saveAudioPreferences(prefs)).toBe(true);
    expect(JSON.parse(localStorage.getItem(AUDIO_STORAGE_KEY) ?? 'null')).toEqual(prefs);
    expect(loadAudioPreferences()).toEqual(prefs);
  });

  it.each([
    ['JSON corrupto', '{corrupto'],
    ['null', 'null'],
    ['arreglo', '[1,2,3]'],
    ['número suelto', '42'],
    ['texto demasiado largo', JSON.stringify({ sfxEnabled: false, pad: 'x'.repeat(5000) })],
  ])('cae a los valores por defecto ante %s', (_label, raw) => {
    localStorage.setItem(AUDIO_STORAGE_KEY, raw);
    expect(loadAudioPreferences()).toEqual(DEFAULT_AUDIO_PREFERENCES);
  });

  it('sanea campo por campo: NaN, fuera de rango y tipos incorrectos caen al defecto', () => {
    expect(
      sanitizeAudioPreferences({ sfxEnabled: 'sí', musicEnabled: false, sfxVolume: Number.NaN, musicVolume: 1.5 }),
    ).toEqual({ sfxEnabled: true, musicEnabled: false, sfxVolume: 0.6, musicVolume: 0.35 });
    expect(sanitizeAudioPreferences({ sfxVolume: -0.1, musicVolume: '0.2' })).toEqual(DEFAULT_AUDIO_PREFERENCES);
    expect(sanitizeAudioPreferences({ sfxVolume: Infinity, musicVolume: 0 })).toMatchObject({ sfxVolume: 0.6, musicVolume: 0 });
    expect(sanitizeAudioPreferences({ sfxVolume: 0.333333 }).sfxVolume).toBe(0.33);
  });

  it('el resultado saneado es inmutable', () => {
    const prefs = sanitizeAudioPreferences({ sfxEnabled: false });
    expect(Object.isFrozen(prefs)).toBe(true);
  });

  it('no lanza si el almacenamiento falla al leer o escribir', () => {
    const broken = {
      getItem: () => {
        throw new Error('SecurityError');
      },
      setItem: () => {
        throw new Error('QuotaExceededError');
      },
    } as unknown as Storage;
    expect(loadAudioPreferences(broken)).toEqual(DEFAULT_AUDIO_PREFERENCES);
    expect(saveAudioPreferences(DEFAULT_AUDIO_PREFERENCES, broken)).toBe(false);
    expect(loadAudioPreferences(null)).toEqual(DEFAULT_AUDIO_PREFERENCES);
    expect(saveAudioPreferences(DEFAULT_AUDIO_PREFERENCES, null)).toBe(false);
  });
});
