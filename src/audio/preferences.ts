/**
 * Preferencias de audio persistidas en localStorage, con saneamiento defensivo:
 * cualquier valor corrupto, fuera de rango o no numérico cae al valor por defecto
 * de ese campo (los campos válidos se conservan).
 */

export const AUDIO_STORAGE_KEY = 'legislacion_fie_audio_v1';

/** Tope de caracteres aceptado al leer el JSON persistido (el válido ocupa < 120). */
const MAX_STORED_CHARS = 1024;

export interface AudioPreferences {
  readonly sfxEnabled: boolean;
  readonly musicEnabled: boolean;
  /** Volumen de efectos, 0..1. */
  readonly sfxVolume: number;
  /** Volumen de la música ambiental, 0..1. */
  readonly musicVolume: number;
}

export const DEFAULT_AUDIO_PREFERENCES: AudioPreferences = Object.freeze({
  sfxEnabled: true,
  musicEnabled: true,
  sfxVolume: 0.6,
  musicVolume: 0.35,
});

function sanitizeBoolean(value: unknown, fallback: boolean): boolean {
  return typeof value === 'boolean' ? value : fallback;
}

/** Acepta sólo números finitos en [0, 1]; redondea a centésimas para estabilidad. */
export function sanitizeVolume(value: unknown, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 1) return fallback;
  return Math.round(value * 100) / 100;
}

export function sanitizeAudioPreferences(raw: unknown): AudioPreferences {
  const d = DEFAULT_AUDIO_PREFERENCES;
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return d;
  const r = raw as Record<string, unknown>;
  return Object.freeze({
    sfxEnabled: sanitizeBoolean(r.sfxEnabled, d.sfxEnabled),
    musicEnabled: sanitizeBoolean(r.musicEnabled, d.musicEnabled),
    sfxVolume: sanitizeVolume(r.sfxVolume, d.sfxVolume),
    musicVolume: sanitizeVolume(r.musicVolume, d.musicVolume),
  });
}

function getStorage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    // Acceso bloqueado (p. ej. cookies deshabilitadas en Safari).
    return null;
  }
}

export function loadAudioPreferences(storage: Storage | null = getStorage()): AudioPreferences {
  if (!storage) return DEFAULT_AUDIO_PREFERENCES;
  try {
    const raw = storage.getItem(AUDIO_STORAGE_KEY);
    if (raw === null || raw.length > MAX_STORED_CHARS) return DEFAULT_AUDIO_PREFERENCES;
    return sanitizeAudioPreferences(JSON.parse(raw));
  } catch {
    return DEFAULT_AUDIO_PREFERENCES;
  }
}

/** Persiste las preferencias ya saneadas. Devuelve `false` si el almacenamiento falla (cuota, modo privado). */
export function saveAudioPreferences(prefs: AudioPreferences, storage: Storage | null = getStorage()): boolean {
  if (!storage) return false;
  try {
    storage.setItem(AUDIO_STORAGE_KEY, JSON.stringify(sanitizeAudioPreferences(prefs)));
    return true;
  } catch {
    return false;
  }
}
