import { ArrowRight, Map as MapIcon, MessageCircleQuestion, Presentation, X } from 'lucide-react';
import {
  CHALKBOARD_TECHNIQUE,
  COURSE_THREAD,
  GENERAL_MAP_CAPTION,
  GENERAL_MAP_LEGEND,
  GENERAL_MAP_NODES,
  GENERAL_MAP_TIERS,
  type GeneralMapNode,
  type GeneralMapNodeId,
  type GeneralMapTier,
} from '../../data';
import type { UnitId } from '../../types/game';
import { BRANCH_THEME } from '../../ui/theme';
import { cx } from '../../ui/format';

export type OverviewPanelId = 'general-map' | 'chalk-technique';

export const OVERVIEW_PANEL_DOM_ID: Readonly<Record<OverviewPanelId, string>> = {
  'general-map': 'study-general-map',
  'chalk-technique': 'study-chalk-technique',
};

/** Columnas de cada nivel del mapa general según cuántas unidades tiene (literales completos para Tailwind). */
const TIER_GRID: Readonly<Record<GeneralMapTier, string>> = {
  0: 'grid-cols-1',
  1: 'sm:grid-cols-3',
  2: 'sm:grid-cols-2 lg:grid-cols-4',
  3: 'sm:grid-cols-2',
};

const NODE_TITLES: ReadonlyMap<GeneralMapNodeId, string> = new Map(GENERAL_MAP_NODES.map((node) => [node.id, node.title] as const));

function GeneralMapCard({ node, onSelectUnit }: { readonly node: GeneralMapNode; readonly onSelectUnit: (unitId: UnitId) => void }) {
  const theme = BRANCH_THEME[node.branch];
  return (
    <li className={cx('flex flex-col rounded-xl border-2 bg-card', theme.border)}>
      <button
        type="button"
        onClick={() => onSelectUnit(node.unitId)}
        aria-label={`Ir a ${node.title} en la Pizarra`}
        className={cx('cursor-pointer rounded-t-[10px] px-3 py-2 text-left hover:brightness-95', theme.soft)}
      >
        <span className={cx('block font-extrabold leading-snug', theme.text)}>{node.title}</span>
        <span className="block text-sm leading-snug text-ink">{node.subtitle}</span>
      </button>
      {node.relations.length > 0 && (
        <ul aria-label={`Relaciones de ${node.title}`} className="space-y-1 px-3 py-2 text-sm">
          {node.relations.map((relation) => (
            <li key={relation.to} className="flex items-start gap-1.5 leading-snug text-ink">
              <ArrowRight aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted" />
              <span>
                <em className="text-muted">{relation.label}</em> {NODE_TITLES.get(relation.to)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

function GeneralMapPanel({ onSelectUnit }: { readonly onSelectUnit: (unitId: UnitId) => void }) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">Cada tarjeta es una unidad; cada flecha dice cómo se relaciona con otra. Tocá una tarjeta para ir a esa unidad.</p>
      <ol aria-label="Niveles del mapa general" className="space-y-2">
        {GENERAL_MAP_TIERS.map(({ tier, title }, i) => (
          <li key={tier} className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wide text-muted">
              {i + 1}. {title}
            </h4>
            <ul className={cx('grid gap-2', TIER_GRID[tier])}>
              {GENERAL_MAP_NODES.filter((node) => node.tier === tier).map((node) => (
                <GeneralMapCard key={node.id} node={node} onSelectUnit={onSelectUnit} />
              ))}
            </ul>
            {i < GENERAL_MAP_TIERS.length - 1 && (
              <ArrowRight aria-hidden="true" className="mx-auto h-5 w-5 rotate-90 text-muted" />
            )}
          </li>
        ))}
      </ol>
      <ul aria-label="Leyenda de colores por rama del Derecho" className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink">
        {GENERAL_MAP_LEGEND.map(({ branch, label }) => (
          <li key={branch} className="flex items-center gap-1.5">
            <span aria-hidden="true" className={cx('h-3 w-3 rounded-sm', BRANCH_THEME[branch].solid)} />
            {label}
          </li>
        ))}
      </ul>
      <p className="text-sm text-muted">{GENERAL_MAP_CAPTION}</p>
      <div className="rounded-xl border-l-4 border-inst bg-surface p-3 sm:p-4">
        <h4 className="mb-1 text-sm font-bold uppercase tracking-wide text-inst">Hilo conductor</h4>
        <p className="font-serif leading-relaxed text-ink">{COURSE_THREAD}</p>
      </div>
    </div>
  );
}

function ChalkTechniquePanel() {
  const { intro, rules, templateTitle, template, questions } = CHALKBOARD_TECHNIQUE;
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">{intro}</p>
      <ol aria-label="Reglas para pasar al pizarrón" className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {rules.map((rule, i) => (
          <li key={rule.title} className="flex gap-3 rounded-xl border border-line bg-surface p-3">
            <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-inst text-sm font-bold text-white">
              {i + 1}
            </span>
            <div>
              <h4 className="font-bold text-ink">{rule.title}</h4>
              <p className="text-sm leading-snug text-ink">{rule.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <section aria-labelledby="chalk-template-title" className="chalkboard rounded-2xl border-[8px] border-board-wood bg-board p-4">
        <h4 id="chalk-template-title" className="sr-only">
          La plantilla de siempre
        </h4>
        <p className="mb-3 text-center font-serif text-lg font-semibold tracking-wide text-chalk-yellow">{templateTitle}</p>
        <div className="grid gap-4 md:grid-cols-3">
          {template.map((column, i) => (
            <div key={column.title} className="space-y-2 md:border-l md:border-chalk/25 md:pl-4 md:first:border-l-0 md:first:pl-0">
              <p className="font-serif font-semibold text-chalk-yellow">
                {i + 1}. {column.title}
              </p>
              {column.blocks.map((block) => (
                <div key={block.heading}>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wide text-chalk-yellow/90">{block.heading}</p>
                  <ul>
                    {block.lines.map((line) => (
                      <li key={line} className="font-mono text-sm text-chalk">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
      <div className="space-y-2">
        <h4 className="flex items-center gap-2 font-bold text-ink">
          <MessageCircleQuestion aria-hidden="true" className="h-5 w-5 text-publico" />
          Preguntas que ya hizo el profesor
        </h4>
        <ul className="space-y-2">
          {questions.map((q) => (
            <li key={q.question} className="rounded-lg border border-line bg-card p-3 leading-snug text-ink">
              <span className="font-semibold">{q.question}</span> {q.answer}{' '}
              <span className="rounded-md bg-inst-soft px-1.5 py-0.5 font-mono text-xs text-inst">{q.unitId}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

interface CourseOverviewPanelProps {
  readonly panel: OverviewPanelId;
  readonly onClose: () => void;
  readonly onSelectUnit: (unitId: UnitId) => void;
}

export const OVERVIEW_PANEL_TITLES: Readonly<Record<OverviewPanelId, string>> = {
  'general-map': 'Mapa general de las 8 unidades',
  'chalk-technique': 'Cómo pasar al pizarrón (técnica oral)',
};

/** Panel de visión de conjunto (mapa general o técnica de pizarrón) que se abre arriba de la Pizarra. */
export function CourseOverviewPanel({ panel, onClose, onSelectUnit }: CourseOverviewPanelProps) {
  const titleId = `${OVERVIEW_PANEL_DOM_ID[panel]}-title`;
  return (
    <section
      id={OVERVIEW_PANEL_DOM_ID[panel]}
      aria-labelledby={titleId}
      className="space-y-4 rounded-2xl border border-line border-t-4 border-t-inst bg-card p-4 shadow-card sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 id={titleId} className="flex items-center gap-2 text-lg font-bold text-ink">
          {panel === 'general-map' ? (
            <MapIcon aria-hidden="true" className="h-5 w-5 text-inst" />
          ) : (
            <Presentation aria-hidden="true" className="h-5 w-5 text-inst" />
          )}
          {OVERVIEW_PANEL_TITLES[panel]}
        </h3>
        <button
          type="button"
          onClick={onClose}
          aria-label={`Cerrar ${OVERVIEW_PANEL_TITLES[panel]}`}
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted hover:bg-surface hover:text-ink"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
      {panel === 'general-map' ? <GeneralMapPanel onSelectUnit={onSelectUnit} /> : <ChalkTechniquePanel />}
    </section>
  );
}
