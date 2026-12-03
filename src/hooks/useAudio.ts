import { useContext } from 'react';
import { AudioContextReact, type AudioApi } from '../audio/AudioProvider';
import { DEFAULT_AUDIO_PREFERENCES } from '../audio/preferences';

const noop = () => undefined;

/** API muda para componentes montados fuera de `AudioProvider` (tests aislados). */
const SILENT_AUDIO: AudioApi = Object.freeze({
  prefs: DEFAULT_AUDIO_PREFERENCES,
  toggleSfx: noop,
  toggleMusic: noop,
  setSfxVolume: noop,
  setMusicVolume: noop,
  playClick: noop,
  playSelect: noop,
  playCorrect: noop,
  playWrong: noop,
  playFanfare: noop,
});

export function useAudio(): AudioApi {
  return useContext(AudioContextReact) ?? SILENT_AUDIO;
}
