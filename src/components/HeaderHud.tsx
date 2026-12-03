import {
  BookMarked,
  Download,
  Flame,
  Layers,
  Map as MapIcon,
  Music,
  Presentation,
  Scale,
  Sparkles,
  UserRound,
  Volume2,
  VolumeX,
  type LucideIcon,
} from 'lucide-react';
import { getPlayerRank } from '../engine';
import type { PlayerProfile } from '../types/game';
import type { TabId } from '../app/session';
import { useAudio } from '../hooks/useAudio';
import { useInstallPrompt } from '../hooks/useInstallPrompt';
import { cx, formatNumber } from '../ui/format';

interface TabDef {
  readonly id: TabId;
  readonly label: string;
  readonly icon: LucideIcon;
}

export const TABS: readonly TabDef[] = [
  { id: 'campaign', label: 'Campaña', icon: MapIcon },
  { id: 'mistakes', label: 'Mazo de Errores', icon: Layers },
  { id: 'study', label: 'Pizarrón y Guía Oral', icon: Presentation },
  { id: 'glossary', label: 'Glosario', icon: BookMarked },
  { id: 'profile', label: 'Perfil', icon: UserRound },
];

const HUD_ICON_BUTTON =
  'inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2.5 motion-safe:transition-colors';
const HUD_ON = 'border-inst bg-inst-soft text-inst hover:bg-surface';
const HUD_OFF = 'border-line bg-card text-muted hover:text-ink';

interface HeaderHudProps {
  readonly profile: PlayerProfile;
  readonly pendingMistakes: number;
  /** Pestaña resaltada; null mientras se juega o se ve un resumen. */
  readonly activeTab: TabId | null;
  readonly gameInProgress: boolean;
  readonly onNavigate: (tab: TabId) => void;
}

export function HeaderHud({ profile, pendingMistakes, activeTab, gameInProgress, onNavigate }: HeaderHudProps) {
  const rank = getPlayerRank(profile.xp);
  const progress = Math.round(rank.progressPercent);
  const { playClick } = useAudio();

  return (
    <header className="border-b border-line bg-card shadow-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-inst text-white">
            <Scale aria-hidden="true" className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-lg font-extrabold leading-tight text-ink sm:text-xl">Ingeniero Legal · FIE 5.º Año</h1>
            <p className="text-sm text-muted">Legislación · Derecho aplicado a la ingeniería</p>
          </div>
          <HudAudioControls />
        </div>

        <dl className="grid grid-cols-3 gap-2 text-sm sm:flex sm:items-center sm:gap-5" aria-label="Progreso del jugador">
          <div className="col-span-3 min-w-0 sm:col-span-1 sm:min-w-56">
            <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Rango actual</dt>
            <dd className="font-bold text-ink" data-testid="hud-rank">
              {rank.current.title}
            </dd>
            <dd className="mt-1">
              <div
                role="progressbar"
                aria-label={rank.next ? `Progreso hacia ${rank.next.title}` : 'Rango máximo alcanzado'}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                aria-valuetext={rank.next ? `${progress}%, faltan ${rank.xpToNext} XP` : 'Rango máximo'}
                className="h-2 overflow-hidden rounded-full bg-surface"
              >
                <div className="h-full rounded-full bg-publico motion-safe:transition-all" style={{ width: `${progress}%` }} />
              </div>
              <span className="text-xs text-muted">
                {rank.next ? `${formatNumber(rank.xpToNext)} XP para ${rank.next.title}` : 'Rango máximo alcanzado'}
              </span>
            </dd>
          </div>
          <div className="rounded-lg bg-surface px-3 py-1.5">
            <dt className="flex items-center gap-1 text-xs font-semibold text-muted">
              <Sparkles aria-hidden="true" className="h-4 w-4 text-publico" /> XP total
            </dt>
            <dd className="font-mono text-base font-semibold text-ink" data-testid="hud-xp">
              {profile.xp}
            </dd>
          </div>
          <div className="rounded-lg bg-surface px-3 py-1.5">
            <dt className="flex items-center gap-1 text-xs font-semibold text-muted">
              <Flame aria-hidden="true" className="h-4 w-4 text-laboral" /> Mejor racha
            </dt>
            <dd className="font-mono text-base font-semibold text-ink" data-testid="hud-best-streak">
              {profile.bestStreak}
            </dd>
          </div>
        </dl>
      </div>

      <nav aria-label="Secciones principales" className="border-t border-line bg-card">
        <ul className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-2 sm:flex-wrap sm:gap-0.5 sm:overflow-x-visible lg:gap-1 lg:px-4">
          {TABS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <li key={id} className="shrink-0">
                <button
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => {
                    playClick();
                    onNavigate(id);
                  }}
                  title={gameInProgress ? 'Hay una partida en curso: se pedirá confirmación' : undefined}
                  className={cx(
                    'flex min-h-12 cursor-pointer items-center gap-2 border-b-[3px] px-3 py-2 text-sm font-semibold motion-safe:transition-colors sm:px-2 lg:px-3',
                    active ? 'border-inst text-inst' : 'border-transparent text-muted hover:text-ink',
                  )}
                >
                  <Icon aria-hidden="true" className="h-5 w-5" />
                  <span>{label}</span>
                  {id === 'mistakes' && (
                    <span
                      data-testid="mistake-count"
                      className={cx(
                        'inline-flex min-w-6 items-center justify-center rounded-full px-1.5 py-0.5 font-mono text-xs font-medium',
                        pendingMistakes > 0 ? 'bg-parcial text-white' : 'bg-surface text-muted',
                      )}
                    >
                      {pendingMistakes}
                      <span className="sr-only">{pendingMistakes === 1 ? ' pendiente' : ' pendientes'}</span>
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

/** Controles compactos de sonido y, si el navegador lo ofrece, "Instalar app". */
function HudAudioControls() {
  const { prefs, toggleSfx, toggleMusic, playClick } = useAudio();
  const { canInstall, promptInstall } = useInstallPrompt();
  const SfxIcon = prefs.sfxEnabled ? Volume2 : VolumeX;
  return (
    <div role="group" aria-label="Sonido" className="ml-auto flex shrink-0 items-center gap-1.5 pl-2">
      <button
        type="button"
        aria-pressed={prefs.sfxEnabled}
        aria-label="Efectos de sonido"
        title={prefs.sfxEnabled ? 'Efectos de sonido: activados' : 'Efectos de sonido: silenciados'}
        onClick={() => {
          toggleSfx();
          // Confirmación audible sólo al activar (el motor ya tiene las preferencias nuevas).
          playClick();
        }}
        className={cx(HUD_ICON_BUTTON, prefs.sfxEnabled ? HUD_ON : HUD_OFF)}
      >
        <SfxIcon aria-hidden="true" className="h-5 w-5" />
        <span className="hidden text-xs font-semibold sm:inline">Efectos</span>
      </button>
      <button
        type="button"
        aria-pressed={prefs.musicEnabled}
        aria-label="Música de fondo"
        title={prefs.musicEnabled ? 'Música de fondo: activada' : 'Música de fondo: silenciada'}
        onClick={toggleMusic}
        className={cx(HUD_ICON_BUTTON, prefs.musicEnabled ? HUD_ON : cx(HUD_OFF, 'line-through'))}
      >
        <Music aria-hidden="true" className={cx('h-5 w-5', !prefs.musicEnabled && 'opacity-50')} />
        <span className="hidden text-xs font-semibold sm:inline">Música</span>
      </button>
      {canInstall && (
        <button
          type="button"
          onClick={() => void promptInstall()}
          className={cx(HUD_ICON_BUTTON, 'border-inst bg-inst text-white hover:bg-[#162c49]')}
        >
          <Download aria-hidden="true" className="h-5 w-5" />
          <span className="text-xs font-semibold">Instalar app</span>
        </button>
      )}
    </div>
  );
}
