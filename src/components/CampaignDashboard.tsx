import { useMemo } from 'react';
import { AlertCircle, ClipboardCheck, GraduationCap, Layers, Network, Play, Presentation, Rocket, Target } from 'lucide-react';
import {
  CONCEPTUAL_ORAL_SIZE,
  FINAL_SIM_SIZE,
  FIRST_MIDTERM_SIM_SIZE,
  UNIT_CAMPAIGN_SIZE,
  selectSessionQuestions,
  type SessionOptions,
} from '../engine';
import { ALL_QUESTIONS, QUESTIONS_BY_UNIT, UNITS_METADATA } from '../data';
import type { PlayerProfile, UnitId, UnitMetadata } from '../types/game';
import { countPendingByUnit, type PendingMistake } from '../app/deck';
import { BRANCH_THEME } from '../ui/theme';
import { cx, formatPercent, stripDecorations } from '../ui/format';
import { useAudio } from '../hooks/useAudio';
import { BranchBadge, Button, Card, FirstMidtermBadge, StarRating, Switch } from './ui/primitives';

interface CampaignDashboardProps {
  readonly profile: PlayerProfile;
  readonly pending: readonly PendingMistake[];
  readonly onToggleFirstMidterm: (next: boolean) => void;
  readonly onStart: (options: SessionOptions) => void;
  readonly onOpenStudy: (unitId: UnitId) => void;
}

interface QuickAction {
  readonly title: string;
  readonly description: string;
  readonly icon: typeof Target;
  readonly options: SessionOptions;
  readonly accent: string;
}

const SIMULATIONS: readonly QuickAction[] = [
  {
    title: 'Simulacro Primer Parcial',
    description: `${FIRST_MIDTERM_SIM_SIZE} preguntas equilibradas de U1 a U5.`,
    icon: ClipboardCheck,
    options: { mode: 'first-midterm-sim' },
    accent: 'border-parcial text-parcial bg-parcial-soft',
  },
  {
    title: 'Simulacro Final Integrador',
    description: `${FINAL_SIM_SIZE} preguntas equilibradas de U1 a U8.`,
    icon: GraduationCap,
    options: { mode: 'final-sim' },
    accent: 'border-publico text-publico bg-publico-soft',
  },
  {
    title: 'Práctica Conceptual y Esquemas (Oral)',
    description: `Definiciones, elementos y esquemas gráficos para el examen oral (${CONCEPTUAL_ORAL_SIZE} preguntas).`,
    icon: Network,
    options: { mode: 'conceptual-oral' },
    accent: 'border-inst text-inst bg-inst-soft',
  },
];

export function CampaignDashboard({ profile, pending, onToggleFirstMidterm, onStart: startSession, onOpenStudy: openStudy }: CampaignDashboardProps) {
  const { playClick } = useAudio();
  const onStart = (options: SessionOptions) => {
    playClick();
    startSession(options);
  };
  const onOpenStudy = (unitId: UnitId) => {
    playClick();
    openStudy(unitId);
  };
  const filterOn = profile.onlyFirstMidtermFilter;

  /** Preguntas aplicables por unidad según el filtro (misma regla que el motor). */
  const applicable = useMemo(() => {
    const counts = {} as Record<UnitId, number>;
    for (const unit of UNITS_METADATA) {
      counts[unit.id] = selectSessionQuestions(ALL_QUESTIONS, profile, {
        mode: 'unit-full',
        unitId: unit.id,
        onlyFirstMidterm: filterOn,
      }).length;
    }
    return counts;
  }, [profile, filterOn]);

  return (
    <div className="space-y-6">
      <Card className="space-y-5" aria-labelledby="control-title">
        <h2 id="control-title" className="text-xl font-extrabold text-ink">
          Panel de entrenamiento
        </h2>
        <div className={cx('rounded-xl border p-4', filterOn ? 'border-parcial bg-parcial-soft' : 'border-line bg-surface')}>
          <Switch
            checked={filterOn}
            onChange={onToggleFirstMidterm}
            label="Modo Primer Parcial (U1–U5)"
            description={
              filterOn
                ? 'Activo: las partidas y el repaso se concentran en los temas centrales del Primer Parcial. U6–U8 quedan para el tramo final.'
                : 'Desactivado: se juegan todos los temas de cada unidad.'
            }
          />
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {SIMULATIONS.map(({ title, description, icon: Icon, options, accent }) => (
            <button
              key={title}
              type="button"
              onClick={() => onStart(options)}
              className={cx(
                'flex cursor-pointer items-start gap-3 rounded-xl border-2 p-4 text-left shadow-card motion-safe:transition-shadow hover:shadow-lift',
                accent,
              )}
            >
              <Icon aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0" />
              <span>
                <span className="block font-bold">{title}</span>
                <span className="block text-sm text-ink">{description}</span>
              </span>
            </button>
          ))}
          <button
            type="button"
            disabled={pending.length === 0}
            onClick={() => onStart({ mode: 'mistake-review' })}
            className={cx(
              'flex items-start gap-3 rounded-xl border-2 p-4 text-left shadow-card motion-safe:transition-shadow',
              pending.length > 0
                ? 'cursor-pointer border-laboral bg-laboral-soft text-laboral ring-2 ring-laboral/40 hover:shadow-lift'
                : 'cursor-not-allowed border-line bg-card text-muted',
            )}
          >
            <Layers aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0" />
            <span>
              <span className="block font-bold">Practicar Mazo de Errores</span>
              <span className="block text-sm text-ink">
                {pending.length > 0
                  ? `${pending.length} ${pending.length === 1 ? 'pregunta pendiente' : 'preguntas pendientes'} de dominar.`
                  : 'Sin errores pendientes: el mazo está vacío. ¡Seguí así!'}
              </span>
            </span>
          </button>
        </div>
      </Card>

      <section aria-labelledby="units-title" className="space-y-3">
        <h2 id="units-title" className="flex items-center gap-2 text-xl font-extrabold text-ink">
          <Target aria-hidden="true" className="h-6 w-6 text-inst" />
          Mapa de las 8 unidades
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {UNITS_METADATA.map((unit) => (
            <li key={unit.id}>
              <UnitCard
                unit={unit}
                profile={profile}
                filterOn={filterOn}
                applicableCount={applicable[unit.id]}
                pendingCount={countPendingByUnit(pending, unit.id)}
                onStart={onStart}
                onOpenStudy={onOpenStudy}
                onDisableFilter={() => {
                  playClick();
                  onToggleFirstMidterm(false);
                }}
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

interface UnitCardProps {
  readonly unit: UnitMetadata;
  readonly profile: PlayerProfile;
  readonly filterOn: boolean;
  readonly applicableCount: number;
  readonly pendingCount: number;
  readonly onStart: (options: SessionOptions) => void;
  readonly onOpenStudy: (unitId: UnitId) => void;
  readonly onDisableFilter: () => void;
}

function UnitCard({ unit, profile, filterOn, applicableCount, pendingCount, onStart, onOpenStudy, onDisableFilter }: UnitCardProps) {
  const theme = BRANCH_THEME[unit.branch];
  const progress = profile.units[unit.id];
  const bank = QUESTIONS_BY_UNIT[unit.id];
  const bankIds = new Set(bank.map((q) => q.id));
  const mastered = progress.correctIds.filter((id) => bankIds.has(id)).length;
  const coverage = bank.length > 0 ? (mastered / bank.length) * 100 : 0;
  const highlighted = filterOn && unit.isFirstMidtermUnit;
  const outOfScope = filterOn && !unit.isFirstMidtermUnit;
  const campaignSize = Math.min(UNIT_CAMPAIGN_SIZE, applicableCount);
  const titleId = `unit-${unit.id}-title`;

  return (
    <article
      aria-labelledby={titleId}
      data-testid={`unit-card-${unit.id}`}
      className={cx(
        'flex h-full flex-col gap-3 rounded-2xl border bg-card p-4 shadow-card',
        highlighted ? 'border-parcial ring-2 ring-parcial' : 'border-line',
        outOfScope && 'bg-surface',
      )}
    >
      <div className={cx('-mx-4 -mt-4 h-1.5 rounded-t-2xl', theme.solid)} aria-hidden="true" />
      <header className="flex flex-wrap items-center gap-2">
        <span className={cx('rounded-md px-2 py-0.5 font-mono text-sm font-medium', theme.soft, theme.text)}>{unit.id}</span>
        <BranchBadge branch={unit.branch} />
        {unit.isFirstMidtermUnit && <FirstMidtermBadge />}
      </header>
      <div>
        <h3 id={titleId} className="font-bold leading-snug text-ink">
          <span className="sr-only">{unit.id}: </span>
          {stripDecorations(unit.title)}
        </h3>
        <p className="mt-1 text-sm text-muted">{stripDecorations(unit.subtitle)}</p>
      </div>

      <dl className="grid grid-cols-2 gap-2 text-sm">
        <div>
          <dt className="text-xs text-muted">Estrellas</dt>
          <dd>
            <StarRating stars={progress.bestStars} />
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted">Mejor precisión</dt>
          <dd className="font-mono font-medium text-ink">{formatPercent(progress.bestAccuracy)}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-xs text-muted">
            Cobertura: {mastered} de {bank.length} preguntas respondidas bien
          </dt>
          <dd className="flex items-center gap-2">
            <span
              role="progressbar"
              aria-label={`Cobertura de ${unit.id}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(coverage)}
              className="h-2 flex-1 overflow-hidden rounded-full bg-surface"
            >
              <span className={cx('block h-full rounded-full', theme.solid)} style={{ width: `${coverage}%` }} />
            </span>
            <span className="font-mono text-xs font-medium text-ink">{formatPercent(coverage)}</span>
          </dd>
        </div>
      </dl>

      {pendingCount > 0 && (
        <p className="flex items-center gap-1.5 rounded-lg bg-laboral-soft px-2.5 py-1.5 text-sm font-semibold text-laboral">
          <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
          {pendingCount} {pendingCount === 1 ? 'error pendiente' : 'errores pendientes'} en el mazo
        </p>
      )}

      {outOfScope && (
        <div className="rounded-lg border border-line bg-card p-2.5 text-sm text-ink">
          <p>Tramo final (segundo tramo): no entra en el Primer Parcial.</p>
          <button type="button" onClick={onDisableFilter} className="mt-1 cursor-pointer font-semibold text-publico underline underline-offset-2">
            Desactivar filtro Primer Parcial
          </button>
        </div>
      )}

      <div className="mt-auto grid gap-2">
        <Button
          onClick={() => onStart({ mode: 'unit-campaign', unitId: unit.id })}
          disabled={campaignSize === 0}
          aria-label={`Partida (${campaignSize}) — ${unit.id}`}
          icon={<Play aria-hidden="true" className="h-4 w-4" />}
        >
          Partida ({campaignSize})
        </Button>
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onStart({ mode: 'unit-full', unitId: unit.id })}
            disabled={applicableCount === 0}
            aria-label={`Unidad completa (${applicableCount}) — ${unit.id}`}
            icon={<Rocket aria-hidden="true" className="h-4 w-4" />}
          >
            Unidad completa ({applicableCount})
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onOpenStudy(unit.id)}
            aria-label={`Pizarrón — ${unit.id}`}
            icon={<Presentation aria-hidden="true" className="h-4 w-4" />}
          >
            Pizarrón
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="col-span-2"
            onClick={() => onStart({ mode: 'conceptual-oral', unitId: unit.id })}
            disabled={applicableCount === 0}
            aria-label={`Conceptos y esquemas — ${unit.id}`}
            icon={<Network aria-hidden="true" className="h-4 w-4" />}
          >
            Conceptos y esquemas (oral)
          </Button>
        </div>
      </div>
    </article>
  );
}
