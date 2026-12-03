import { useState } from 'react';
import { useAudio } from '../hooks/useAudio';
import { Award, Layers, PlayCircle, Repeat } from 'lucide-react';
import { MASTERY_REQUIRED_STREAK, type SessionOptions } from '../engine';
import { UNITS_BY_ID } from '../data';
import { UNIT_IDS, type PlayerProfile, type UnitId } from '../types/game';
import type { PendingMistake } from '../app/deck';
import { BRANCH_THEME } from '../ui/theme';
import { cx } from '../ui/format';
import { Button, Card, Segmented, Switch } from './ui/primitives';

type UnitFilter = 'all' | UnitId;

const UNIT_FILTER_OPTIONS: readonly { readonly value: UnitFilter; readonly label: string }[] = [
  { value: 'all', label: 'Todas' },
  ...UNIT_IDS.map((id) => ({ value: id, label: id })),
];

interface MistakeDeckViewProps {
  readonly profile: PlayerProfile;
  readonly pending: readonly PendingMistake[];
  readonly onToggleFirstMidterm: (next: boolean) => void;
  readonly onStart: (options: SessionOptions) => void;
}

export function MistakeDeckView({ profile, pending, onToggleFirstMidterm, onStart }: MistakeDeckViewProps) {
  const [unitFilter, setUnitFilter] = useState<UnitFilter>('all');
  const filterOn = profile.onlyFirstMidtermFilter;

  // Mismos criterios que el motor al armar la sesión de repaso.
  const visible = pending.filter(
    ({ question }) => (unitFilter === 'all' || question.unitId === unitFilter) && (!filterOn || question.isFirstMidterm),
  );

  const { playClick } = useAudio();
  const start = () => {
    playClick();
    onStart(unitFilter === 'all' ? { mode: 'mistake-review' } : { mode: 'mistake-review', unitId: unitFilter });
  };

  return (
    <div className="space-y-5">
      <Card className="space-y-4" aria-labelledby="deck-title">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 id="deck-title" className="flex items-center gap-2 text-xl font-extrabold text-ink">
              <Layers aria-hidden="true" className="h-6 w-6 text-laboral" />
              Mazo de Repaso de Errores
            </h2>
            <p className="text-sm text-muted">
              Cada pregunta fallada entra al mazo. Sale cuando la acertás {MASTERY_REQUIRED_STREAK} veces seguidas en sesiones de repaso.
            </p>
          </div>
          <dl className="flex gap-3">
            <div className="rounded-xl bg-laboral-soft px-4 py-2">
              <dt className="text-xs font-semibold uppercase text-laboral">Pendientes</dt>
              <dd className="font-mono text-2xl font-semibold text-ink" data-testid="deck-pending">
                {pending.length}
              </dd>
            </div>
            <div className="rounded-xl bg-ok-soft px-4 py-2">
              <dt className="text-xs font-semibold uppercase text-ok">Dominados</dt>
              <dd className="font-mono text-2xl font-semibold text-ink" data-testid="deck-mastered">
                {profile.totalMistakesMastered}
              </dd>
            </div>
          </dl>
        </div>

        <div className="space-y-3 rounded-xl bg-surface p-3">
          <p className="text-sm font-semibold text-ink">Filtrar por unidad</p>
          <Segmented label="Filtrar errores por unidad" options={UNIT_FILTER_OPTIONS} value={unitFilter} onChange={setUnitFilter} />
          <Switch
            checked={filterOn}
            onChange={onToggleFirstMidterm}
            label="Modo Primer Parcial (U1–U5)"
            description="Limita el repaso a los temas centrales del Primer Parcial."
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted" aria-live="polite">
            {visible.length === 0
              ? pending.length === 0
                ? 'El mazo está vacío: no tenés errores pendientes.'
                : 'No hay errores pendientes con los filtros actuales.'
              : `${visible.length} ${visible.length === 1 ? 'pregunta lista' : 'preguntas listas'} para repasar.`}
          </p>
          <Button size="lg" onClick={start} disabled={visible.length === 0} icon={<PlayCircle aria-hidden="true" className="h-5 w-5" />}>
            Iniciar Sesión de Repaso
          </Button>
        </div>
      </Card>

      {visible.length > 0 && (
        <ul className="grid gap-3 md:grid-cols-2" aria-label="Preguntas pendientes en el mazo">
          {visible.map(({ entry, question }) => {
            const unit = UNITS_BY_ID[question.unitId];
            const theme = BRANCH_THEME[unit.branch];
            return (
              <li key={question.id} data-testid="deck-entry" className={cx('space-y-2 rounded-2xl border border-line border-l-4 bg-card p-4 shadow-card', theme.border)}>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className={cx('rounded-md px-2 py-0.5 font-mono font-medium', theme.soft, theme.text)}>{question.unitId}</span>
                  <span className="font-semibold text-muted">{question.topic}</span>
                </div>
                <p className="font-serif leading-relaxed text-ink">
                  {question.type === 'true-false' ? question.statement : question.prompt}
                </p>
                <div className="flex flex-wrap gap-3 text-sm">
                  <span className="flex items-center gap-1 text-bad">
                    <Repeat aria-hidden="true" className="h-4 w-4" />
                    {entry.failCount} {entry.failCount === 1 ? 'fallo' : 'fallos'}
                  </span>
                  <span className="flex items-center gap-1 text-ok">
                    <Award aria-hidden="true" className="h-4 w-4" />
                    {entry.consecutiveReviewSuccesses}/{MASTERY_REQUIRED_STREAK} aciertos consecutivos
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
