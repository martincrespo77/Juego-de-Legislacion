import { createContext, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { loadAudioPreferences, sanitizeVolume, saveAudioPreferences, type AudioPreferences } from './preferences';
import { SoundEngine } from './soundEngine';

export interface AudioApi {
  readonly prefs: AudioPreferences;
  readonly toggleSfx: () => void;
  readonly toggleMusic: () => void;
  readonly setSfxVolume: (volume: number) => void;
  readonly setMusicVolume: (volume: number) => void;
  readonly playClick: () => void;
  readonly playSelect: () => void;
  readonly playCorrect: () => void;
  readonly playWrong: () => void;
  readonly playFanfare: () => void;
}

export const AudioContextReact = createContext<AudioApi | null>(null);

interface AudioProviderProps {
  readonly children: ReactNode;
  /** Inyectable para tests; por defecto, un motor sobre el navegador real. */
  readonly engine?: SoundEngine;
}

/**
 * Fuente única de las preferencias de audio. Como en `useProfileStore`, los
 * cambios se persisten desde manejadores de eventos (nunca dentro de updaters),
 * así StrictMode no duplica efectos secundarios.
 */
export function AudioProvider({ children, engine: injected }: AudioProviderProps) {
  const [prefs, setPrefs] = useState<AudioPreferences>(() => loadAudioPreferences());
  const prefsRef = useRef(prefs);
  const [engine] = useState<SoundEngine>(() => injected ?? new SoundEngine(undefined, prefs));

  useEffect(() => {
    engine.setPreferences(prefsRef.current);
    engine.attach();
    return () => engine.detach();
  }, [engine]);

  const update = useCallback(
    (change: (current: AudioPreferences) => AudioPreferences) => {
      const next = change(prefsRef.current);
      prefsRef.current = next;
      saveAudioPreferences(next);
      engine.setPreferences(next);
      setPrefs(next);
    },
    [engine],
  );

  const api = useMemo<AudioApi>(
    () => ({
      prefs,
      toggleSfx: () => update((p) => ({ ...p, sfxEnabled: !p.sfxEnabled })),
      toggleMusic: () => update((p) => ({ ...p, musicEnabled: !p.musicEnabled })),
      setSfxVolume: (v) => update((p) => ({ ...p, sfxVolume: sanitizeVolume(v, p.sfxVolume) })),
      setMusicVolume: (v) => update((p) => ({ ...p, musicVolume: sanitizeVolume(v, p.musicVolume) })),
      playClick: () => engine.playClick(),
      playSelect: () => engine.playSelect(),
      playCorrect: () => engine.playCorrect(),
      playWrong: () => engine.playWrong(),
      playFanfare: () => engine.playFanfare(),
    }),
    [prefs, update, engine],
  );

  return <AudioContextReact.Provider value={api}>{children}</AudioContextReact.Provider>;
}
