import { useCallback, useRef, useState } from 'react';
import { loadProfile, saveProfile } from '../engine';
import type { PlayerProfile } from '../types/game';

export interface ProfileStore {
  /** Perfil vigente para renderizar. */
  readonly profile: PlayerProfile;
  /**
   * Último perfil confirmado. Los manejadores de eventos leen de aquí para
   * encadenar actualizaciones sin depender de cierres (closures) desactualizados.
   */
  readonly read: () => PlayerProfile;
  /** Reemplaza el perfil y lo persiste de inmediato en localStorage. */
  readonly commit: (next: PlayerProfile) => void;
}

/**
 * Fuente única de verdad del perfil. `commit` se invoca sólo desde manejadores
 * de eventos (nunca dentro de updaters de estado ni efectos), de modo que en
 * StrictMode no se persiste ni se suma nada dos veces.
 */
export function useProfileStore(): ProfileStore {
  const [profile, setProfile] = useState<PlayerProfile>(() => loadProfile());
  const ref = useRef<PlayerProfile>(profile);

  const read = useCallback(() => ref.current, []);
  const commit = useCallback((next: PlayerProfile) => {
    ref.current = next;
    saveProfile(next);
    setProfile(next);
  }, []);

  return { profile, read, commit };
}
