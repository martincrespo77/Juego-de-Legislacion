import { ArrowRight } from 'lucide-react';
import type {
  ConceptMapBranch,
  LawBranch,
  LawProcess,
  LawPyramid,
  ProcurementPhase,
  SolvedExample,
  UnitConceptMap,
} from '../../types/game';
import { BRANCH_THEME } from '../../ui/theme';
import { cx } from '../../ui/format';

/**
 * Bloques visuales del Plan de Estudio por unidad: mapa conceptual de 3 niveles,
 * pirámide normativa y flujo de sanción de la ley (U1), línea de tiempo de la
 * contratación pública (U5) y ejemplos prácticos resueltos. Sólo HTML/CSS
 * semántico (listas anidadas) para que lectores de pantalla recorran la jerarquía.
 */

/** Pastilla con la etiqueta de una flecha del mapa («se apoya en», «se divide en»…). */
function RelationPill({ children, className }: { readonly children: string; readonly className?: string }) {
  return (
    <span
      className={cx(
        'inline-block rounded-full border border-line bg-card px-2.5 py-0.5 text-xs font-medium italic leading-tight text-muted',
        className,
      )}
    >
      {children}
    </span>
  );
}

function ConceptBranchItem({ branch, branchColor }: { readonly branch: ConceptMapBranch; readonly branchColor: LawBranch }) {
  const theme = BRANCH_THEME[branchColor];
  return (
    <li className="relative pl-5 before:absolute before:top-6 before:left-0 before:h-0.5 before:w-5 before:bg-line">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-start">
        <div className={cx('rounded-lg border-2 bg-card px-3 py-2 lg:w-52 lg:shrink-0', theme.border)}>
          <p className={cx('font-bold', theme.text)}>{branch.label}</p>
          {branch.detail && <p className="text-sm leading-snug text-ink">{branch.detail}</p>}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5 lg:flex-row lg:items-start lg:gap-2">
          <span className="flex items-center gap-1 lg:mt-2 lg:shrink-0">
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-muted" />
            {branch.relation && <RelationPill>{branch.relation}</RelationPill>}
          </span>
          <ul className="grid min-w-0 flex-1 gap-1.5 border-l-2 border-line pl-3 sm:grid-cols-2">
            {branch.children.map((child) => (
              <li key={child.label} className={cx('rounded-md px-2.5 py-1.5', theme.soft)}>
                <span className="block font-semibold leading-snug text-ink">{child.label}</span>
                {child.detail && <span className="block text-sm leading-snug text-ink">{child.detail}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

export function ConceptMapView({
  map,
  branch,
  unitNumber,
}: {
  readonly map: UnitConceptMap;
  readonly branch: LawBranch;
  readonly unitNumber: number;
}) {
  const theme = BRANCH_THEME[branch];
  return (
    <figure aria-label={`Mapa conceptual de la Unidad ${unitNumber}`} className="space-y-3">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch">
        <div className="flex flex-col gap-2 lg:w-56 lg:shrink-0 lg:justify-center">
          <div className={cx('rounded-xl px-4 py-3 text-white shadow-card', theme.solid)}>
            <p className="text-lg font-extrabold">{map.rootLabel}</p>
            {map.rootDetail && <p className="text-sm leading-snug text-white/90">{map.rootDetail}</p>}
          </div>
          {map.rootRelation && (
            <span className="flex items-center gap-1 self-start lg:self-center">
              <ArrowRight aria-hidden="true" className="h-4 w-4 rotate-90 text-muted lg:rotate-0" />
              <RelationPill>{map.rootRelation}</RelationPill>
            </span>
          )}
        </div>
        <ul className="min-w-0 flex-1 space-y-3 border-l-2 border-line py-1">
          {map.branches.map((item) => (
            <ConceptBranchItem key={item.label} branch={item} branchColor={branch} />
          ))}
        </ul>
      </div>
      <figcaption className="rounded-lg bg-surface px-3 py-2 text-sm leading-relaxed text-ink">{map.caption}</figcaption>
    </figure>
  );
}

/** Anchos escalonados de la pirámide, del vértice a la base (literales completos para Tailwind). */
const PYRAMID_WIDTHS = ['w-[60%]', 'w-[70%]', 'w-[80%]', 'w-[90%]', 'w-full'] as const;

export function LawPyramidView({ pyramid, branch }: { readonly pyramid: LawPyramid; readonly branch: LawBranch }) {
  const theme = BRANCH_THEME[branch];
  return (
    <figure className="space-y-3">
      <ol aria-label="Pirámide normativa, de mayor a menor jerarquía" className="flex flex-col items-center gap-1.5">
        {pyramid.levels.map((level, i) => (
          <li
            key={level.title}
            className={cx(
              'rounded-lg border-2 px-3 py-2 text-center',
              PYRAMID_WIDTHS[Math.min(i, PYRAMID_WIDTHS.length - 1)],
              theme.border,
              i === 0 ? cx(theme.solid, 'text-white') : cx(theme.soft, 'text-ink'),
            )}
          >
            <span className="block font-bold leading-snug">{level.title}</span>
            <span className={cx('block text-sm leading-snug', i === 0 ? 'text-white/90' : 'text-muted')}>{level.detail}</span>
          </li>
        ))}
      </ol>
      <figcaption className="text-sm leading-relaxed text-ink">{pyramid.note}</figcaption>
    </figure>
  );
}

export function LawProcessView({ process, branch }: { readonly process: LawProcess; readonly branch: LawBranch }) {
  const theme = BRANCH_THEME[branch];
  return (
    <figure className="space-y-3">
      <ol aria-label="Pasos de la sanción de una ley" className="flex flex-col gap-2 md:flex-row md:items-stretch">
        {process.steps.map((step, i) => (
          <li key={step.title} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row">
            <div className={cx('w-full flex-1 rounded-lg border-t-4 bg-surface p-3', theme.border)}>
              <p className={cx('font-bold', theme.text)}>
                {i + 1} · {step.title}
              </p>
              <p className="text-sm leading-snug text-ink">{step.detail}</p>
            </div>
            {i < process.steps.length - 1 && (
              <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 rotate-90 text-muted md:rotate-0" />
            )}
          </li>
        ))}
      </ol>
      <figcaption className="text-sm leading-relaxed text-ink">{process.note}</figcaption>
    </figure>
  );
}

export function ProcurementTimelineView({ phases }: { readonly phases: readonly ProcurementPhase[] }) {
  // Numeración corrida 1..N a través de las cuatro fases, como en el Plan de Estudio.
  let stepsBefore = 0;
  const numbered = phases.map((phase) => {
    const first = stepsBefore + 1;
    stepsBefore += phase.steps.length;
    return { phase, first };
  });
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {numbered.map(({ phase, first }) => (
        <section key={phase.name} aria-label={`Fase ${phase.name}`} className="rounded-xl border border-line border-t-4 border-t-publico bg-surface p-3">
          <h5 className="mb-2 text-sm font-extrabold uppercase tracking-wide text-publico">{phase.name}</h5>
          <ol start={first} className="space-y-2.5">
            {phase.steps.map((step, s) => (
              <li key={step.title} className="flex gap-2">
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-publico text-xs font-bold text-white"
                >
                  {first + s}
                </span>
                <div className="min-w-0 space-y-1">
                  <p className="font-bold leading-snug text-ink">{step.title}</p>
                  <p className="text-sm leading-snug text-ink">{step.detail}</p>
                  {step.badge && (
                    <span className="inline-block rounded-md border border-publico/40 bg-publico-soft px-1.5 py-0.5 font-mono text-xs text-publico">
                      {step.badge}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

export function SolvedExamplesView({ examples, branch }: { readonly examples: readonly SolvedExample[]; readonly branch: LawBranch }) {
  const theme = BRANCH_THEME[branch];
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {examples.map((example) => (
        <article key={example.title} className={cx('space-y-2 rounded-xl border border-line border-l-4 bg-card p-3 sm:p-4', theme.border)}>
          <h4 className={cx('font-bold', theme.text)}>{example.title}</h4>
          <p className="leading-relaxed text-ink">
            <span className="font-semibold">Situación: </span>
            {example.situation}
          </p>
          <div className="border-t-2 border-dashed border-line pt-2">
            <p className="text-xs font-bold uppercase tracking-wide text-ok">Cómo se resuelve</p>
            <p className="font-serif leading-relaxed text-ink">{example.solution}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
