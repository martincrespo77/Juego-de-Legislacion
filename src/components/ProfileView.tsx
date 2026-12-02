import { useEffect, useId, useRef, useState, type ChangeEvent } from 'react';
import { AlertTriangle, CheckCircle2, Download, Headphones, RotateCcw, Upload, UserRound, XCircle } from 'lucide-react';
import { MAX_IMPORT_CHARS, calculateAccuracy, createInitialProfile, exportProfileJson, getPlayerRank, importProfileJson } from '../engine';
import { QUESTIONS_BY_UNIT, UNITS_METADATA } from '../data';
import type { PlayerProfile } from '../types/game';
import { cx, formatNumber, formatPercent, stripDecorations } from '../ui/format';
import { useAudio } from '../hooks/useAudio';
import { Button, Card, StarRating, Switch } from './ui/primitives';

type Feedback = { readonly kind: 'ok' | 'error'; readonly text: string } | null;

/** Tope de bytes del archivo antes de leerlo (UTF-8 puede usar hasta 4 bytes por carácter). */
const MAX_FILE_BYTES = MAX_IMPORT_CHARS * 4;

interface ProfileViewProps {
  readonly profile: PlayerProfile;
  readonly pendingCount: number;
  readonly onReplaceProfile: (next: PlayerProfile) => void;
}

function backupFileName(now: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `ingeniero-legal-progreso-${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}.json`;
}

export function ProfileView({ profile, pendingCount, onReplaceProfile }: ProfileViewProps) {
  const [importText, setImportText] = useState('');
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const resetButtonRef = useRef<HTMLButtonElement>(null);
  const textareaId = useId();
  const fileId = useId();
  const rank = getPlayerRank(profile.xp);
  const wasConfirmingRef = useRef(false);

  // Foco: al abrir la confirmación va al botón de confirmar; al cerrarla vuelve a "Reiniciar progreso".
  useEffect(() => {
    if (confirmingReset) confirmRef.current?.focus();
    else if (wasConfirmingRef.current) resetButtonRef.current?.focus();
    wasConfirmingRef.current = confirmingReset;
  }, [confirmingReset]);

  const exportBackup = () => {
    const json = exportProfileJson(profile);
    if (typeof URL.createObjectURL !== 'function') {
      setFeedback({ kind: 'error', text: 'Este navegador no permite descargar archivos. Copiá el respaldo manualmente.' });
      setImportText(json);
      return;
    }
    const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = backupFileName(new Date());
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
    setFeedback({ kind: 'ok', text: 'Respaldo exportado. Guardá el archivo .json en un lugar seguro.' });
  };

  const applyImport = (raw: string) => {
    const result = importProfileJson(raw);
    if (result.ok) {
      onReplaceProfile(result.profile);
      setImportText('');
      setFeedback({ kind: 'ok', text: 'Progreso importado correctamente.' });
    } else {
      setFeedback({ kind: 'error', text: `No se pudo importar el progreso. ${result.error}` });
    }
  };

  const onFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) {
      setFeedback({ kind: 'error', text: 'No se pudo importar el progreso. El archivo supera el tamaño máximo permitido.' });
      return;
    }
    try {
      applyImport(await file.text());
    } catch {
      setFeedback({ kind: 'error', text: 'No se pudo leer el archivo seleccionado.' });
    }
  };

  const confirmReset = () => {
    onReplaceProfile(createInitialProfile());
    setConfirmingReset(false);
    setFeedback({ kind: 'ok', text: 'Progreso reiniciado. Empezás de cero como Cadete de Ingeniería.' });
  };

  const cancelReset = () => setConfirmingReset(false);

  return (
    <div className="space-y-5">
      <Card className="space-y-4" aria-labelledby="profile-title">
        <h2 id="profile-title" className="flex items-center gap-2 text-xl font-extrabold text-ink">
          <UserRound aria-hidden="true" className="h-6 w-6 text-inst" />
          Perfil y estadísticas
        </h2>
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <Stat label="Rango" value={rank.current.title} testId="profile-rank" wide />
          <Stat label="XP total" value={formatNumber(profile.xp)} testId="profile-xp" />
          <Stat label="Mejor racha" value={String(profile.bestStreak)} testId="profile-best-streak" />
          <Stat
            label="Respondidas"
            value={`${profile.totalCorrect}/${profile.totalAnswered}`}
            testId="profile-answered"
          />
          <Stat
            label="Precisión global"
            value={formatPercent(calculateAccuracy(profile.totalCorrect, profile.totalAnswered))}
            testId="profile-accuracy"
          />
          <Stat label="Errores pendientes" value={String(pendingCount)} testId="profile-pending" />
          <Stat label="Conceptos dominados" value={String(profile.totalMistakesMastered)} testId="profile-mastered" />
        </dl>
      </Card>

      <Card aria-labelledby="units-progress-title" className="space-y-3">
        <h3 id="units-progress-title" className="text-lg font-bold text-ink">
          Progreso por unidad
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-muted">
                <th scope="col" className="py-2 pr-3 font-semibold">Unidad</th>
                <th scope="col" className="py-2 pr-3 font-semibold">Estrellas</th>
                <th scope="col" className="py-2 pr-3 font-semibold">Mejor precisión</th>
                <th scope="col" className="py-2 pr-3 font-semibold">Partidas</th>
                <th scope="col" className="py-2 font-semibold">Correctas / banco</th>
              </tr>
            </thead>
            <tbody>
              {UNITS_METADATA.map((unit) => {
                const progress = profile.units[unit.id];
                const bank = QUESTIONS_BY_UNIT[unit.id];
                const bankIds = new Set(bank.map((q) => q.id));
                const correct = progress.correctIds.filter((id) => bankIds.has(id)).length;
                return (
                  <tr key={unit.id} className="border-b border-line last:border-0">
                    <th scope="row" className="py-2 pr-3 font-semibold text-ink">
                      <span className="font-mono">{unit.id}</span> · {stripDecorations(unit.title)}
                    </th>
                    <td className="py-2 pr-3">
                      <StarRating stars={progress.bestStars} />
                    </td>
                    <td className="py-2 pr-3 font-mono text-ink">{formatPercent(progress.bestAccuracy)}</td>
                    <td className="py-2 pr-3 font-mono text-ink">{progress.attempts}</td>
                    <td className="py-2 font-mono text-ink">
                      {correct}/{bank.length}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <AudioSettingsCard />

      <Card aria-labelledby="backup-title" className="space-y-4">
        <h3 id="backup-title" className="text-lg font-bold text-ink">
          Respaldo del progreso
        </h3>
        <p className="text-sm text-muted">
          El progreso se guarda en este navegador. Exportalo para no perderlo o para pasarlo a otra computadora.
        </p>

        {feedback && (
          <p
            role={feedback.kind === 'error' ? 'alert' : 'status'}
            data-testid="profile-feedback"
            className={cx(
              'flex items-start gap-2 rounded-lg border px-3 py-2 text-sm font-semibold',
              feedback.kind === 'ok' ? 'border-ok bg-ok-soft text-ok' : 'border-bad bg-bad-soft text-bad',
            )}
          >
            {feedback.kind === 'ok' ? (
              <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <XCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          <Button onClick={exportBackup} icon={<Download aria-hidden="true" className="h-4 w-4" />}>
            Exportar progreso (.json)
          </Button>
          <label
            htmlFor={fileId}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-line bg-card px-4 py-2 text-sm font-semibold text-ink hover:bg-surface has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-publico"
          >
            <Upload aria-hidden="true" className="h-4 w-4" />
            Elegir archivo de respaldo
            <input id={fileId} type="file" accept=".json,application/json" className="sr-only" onChange={(e) => void onFileChange(e)} />
          </label>
        </div>

        <div className="space-y-2">
          <label htmlFor={textareaId} className="block text-sm font-semibold text-ink">
            O pegá el contenido del respaldo JSON
          </label>
          <textarea
            id={textareaId}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            rows={5}
            spellCheck={false}
            className="w-full rounded-lg border border-line bg-card p-3 font-mono text-xs text-ink"
          />
          <Button
            variant="secondary"
            onClick={() => applyImport(importText)}
            disabled={importText.trim() === ''}
            icon={<Upload aria-hidden="true" className="h-4 w-4" />}
          >
            Importar progreso (.json)
          </Button>
        </div>
      </Card>

      <Card aria-labelledby="reset-title" className="space-y-3 border-bad">
        <h3 id="reset-title" className="flex items-center gap-2 text-lg font-bold text-bad">
          <AlertTriangle aria-hidden="true" className="h-5 w-5" />
          Zona de reinicio
        </h3>
        <p className="text-sm text-muted">Borra XP, estrellas, estadísticas y el Mazo de Errores. No se puede deshacer.</p>
        {!confirmingReset ? (
          <Button ref={resetButtonRef} variant="danger" onClick={() => setConfirmingReset(true)} icon={<RotateCcw aria-hidden="true" className="h-4 w-4" />}>
            Reiniciar progreso
          </Button>
        ) : (
          <div role="alertdialog" aria-labelledby="reset-confirm-title" aria-describedby="reset-confirm-desc" className="space-y-3 rounded-xl border-2 border-bad bg-bad-soft p-4">
            <p id="reset-confirm-title" className="font-bold text-bad">
              ¿Seguro que querés borrar todo tu progreso?
            </p>
            <p id="reset-confirm-desc" className="text-sm text-ink">
              Te recomendamos exportar un respaldo antes de continuar.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button ref={confirmRef} variant="danger" onClick={confirmReset}>
                Sí, borrar todo mi progreso
              </Button>
              <Button variant="secondary" onClick={cancelReset}>
                Cancelar
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}

function Stat({ label, value, testId, wide = false }: { readonly label: string; readonly value: string; readonly testId: string; readonly wide?: boolean }) {
  return (
    <div className={cx('rounded-xl bg-surface p-3', wide && 'col-span-2')}>
      <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</dt>
      <dd className="mt-1 font-mono text-lg font-semibold text-ink" data-testid={testId}>
        {value}
      </dd>
    </div>
  );
}

/** Sección "Sonido y ambiente de estudio": switches y volúmenes, aplicados en caliente. */
function AudioSettingsCard() {
  const { prefs, toggleSfx, toggleMusic, setSfxVolume, setMusicVolume, playSelect } = useAudio();
  return (
    <Card aria-labelledby="audio-title" className="space-y-4">
      <h3 id="audio-title" className="flex items-center gap-2 text-lg font-bold text-ink">
        <Headphones aria-hidden="true" className="h-5 w-5 text-inst" />
        Sonido y ambiente de estudio
      </h3>
      <p className="text-sm text-muted">
        Todo el sonido se sintetiza en el navegador y funciona sin conexión. La música arranca con tu primera interacción y se
        pausa sola cuando la pestaña queda en segundo plano.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3 rounded-xl bg-surface p-4">
          <Switch
            checked={prefs.sfxEnabled}
            onChange={toggleSfx}
            label="Efectos de sonido"
            description="Clics suaves, acierto, error y fanfarria al completar."
          />
          <VolumeSlider label="Volumen de efectos" value={prefs.sfxVolume} onChange={setSfxVolume} onCommit={playSelect} />
        </div>
        <div className="space-y-3 rounded-xl bg-surface p-4">
          <Switch
            checked={prefs.musicEnabled}
            onChange={toggleMusic}
            label="Música de fondo"
            description="Pad cálido tipo lo-fi a 68 BPM, pensado para acompañar la lectura."
          />
          <VolumeSlider label="Volumen ambiental" value={prefs.musicVolume} onChange={setMusicVolume} />
        </div>
      </div>
    </Card>
  );
}

function VolumeSlider({
  label,
  value,
  onChange,
  onCommit,
}: {
  readonly label: string;
  readonly value: number;
  readonly onChange: (volume: number) => void;
  /** Se invoca al soltar el control (vista previa audible). */
  readonly onCommit?: () => void;
}) {
  const id = useId();
  const percent = Math.round(value * 100);
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-sm">
        <label htmlFor={id} className="font-semibold text-ink">
          {label}
        </label>
        <span className="font-mono text-muted" aria-hidden="true">
          {percent}%
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        step={5}
        value={percent}
        aria-valuetext={`${percent}%`}
        onChange={(e) => onChange(Number(e.target.value) / 100)}
        onPointerUp={onCommit}
        onKeyUp={onCommit}
        className="h-11 w-full cursor-pointer accent-[#1E3A5F]"
      />
    </div>
  );
}
