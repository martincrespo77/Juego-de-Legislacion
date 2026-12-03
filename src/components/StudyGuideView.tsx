import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  CalendarClock,
  ChevronDown,
  GitBranch,
  Lightbulb,
  Map as MapIcon,
  ListChecks,
  MessageCircleQuestion,
  Network,
  Play,
  Presentation,
  Pyramid,
  Quote,
  StickyNote,
  Table2,
  Tags,
  Waypoints,
} from 'lucide-react';
import { UNITS_BY_ID } from '../data';
import { UNIT_IDS, type ComparisonTable, type SynopticBranch, type SynopticChart, type UnitId, type UnitMetadata } from '../types/game';
import { BRANCH_THEME } from '../ui/theme';
import { cx, stripDecorations } from '../ui/format';
import { BranchBadge, Button, Card, FirstMidtermBadge, Segmented } from './ui/primitives';
import { useAudio } from '../hooks/useAudio';
import { CourseOverviewPanel, OVERVIEW_PANEL_DOM_ID, OVERVIEW_PANEL_TITLES, type OverviewPanelId } from './study/CourseOverviewPanel';
import {
  ConceptMapView,
  LawProcessView,
  LawPyramidView,
  ProcurementTimelineView,
  SolvedExamplesView,
} from './study/UnitVisualBlocks';

const UNIT_OPTIONS = UNIT_IDS.map((id) => ({ value: id, label: id }));

interface StudyGuideViewProps {
  readonly unitId: UnitId;
  readonly onSelectUnit: (unitId: UnitId) => void;
  readonly onPractice: (unitId: UnitId) => void;
  readonly onPracticeConcepts: (unitId: UnitId) => void;
}

interface SectionLink {
  readonly id: string;
  readonly label: string;
}

/** Secciones navegables del resumen; una sección sólo aparece si la unidad tiene contenido para ella. */
function sectionLinks(unit: UnitMetadata): SectionLink[] {
  const links: SectionLink[] = [
    { id: 'study-board', label: 'Pizarrón' },
    { id: 'study-concept-map', label: 'Mapa conceptual' },
  ];
  if (unit.lawPyramid || unit.lawProcess) links.push({ id: 'study-law', label: 'Pirámide y ley' });
  if (unit.procurementTimeline) links.push({ id: 'study-timeline', label: 'Etapas y plazos' });
  if (unit.oralScript.length > 0 || unit.keyPhrases.length > 0) links.push({ id: 'study-oral', label: 'Guión oral' });
  if (unit.synopticCharts.length > 0) links.push({ id: 'study-synoptic', label: 'Cuadros sinópticos' });
  if (unit.comparisonTables.length > 0) links.push({ id: 'study-tables', label: 'Tablas comparativas' });
  if (unit.solvedExamples.length > 0) links.push({ id: 'study-examples', label: 'Ejemplos resueltos' });
  if (unit.classNotes.length > 0) links.push({ id: 'study-notes', label: 'Notas de clase' });
  links.push({ id: 'study-questions', label: 'Preguntas de examen oral' });
  return links;
}

function SectionTitle({ id, icon, children }: { readonly id: string; readonly icon: ReactNode; readonly children: ReactNode }) {
  return (
    <h3 id={id} className="flex items-center gap-2 text-lg font-bold text-ink">
      {icon}
      {children}
    </h3>
  );
}

export function StudyGuideView({ unitId, onSelectUnit, onPractice, onPracticeConcepts }: StudyGuideViewProps) {
  const { playClick } = useAudio();
  const unit = UNITS_BY_ID[unitId];
  const theme = BRANCH_THEME[unit.branch];
  const links = sectionLinks(unit);
  const { oralScript, keyPhrases, synopticCharts: charts, comparisonTables: tables, classNotes: notes } = unit;
  const [overview, setOverview] = useState<OverviewPanelId | null>(null);
  // Al saltar desde el mapa general, el foco va al título de la unidad elegida una vez renderizada.
  const focusUnitTitle = useRef(false);

  useEffect(() => {
    if (!focusUnitTitle.current) return;
    focusUnitTitle.current = false;
    const title = document.getElementById('unit-study-title');
    title?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    title?.focus({ preventScroll: true });
  }, [unitId]);

  const toggleOverview = (panel: OverviewPanelId) => {
    playClick();
    setOverview((current) => (current === panel ? null : panel));
  };

  const selectFromMap = (target: UnitId) => {
    playClick();
    setOverview(null);
    focusUnitTitle.current = target !== unitId;
    if (target === unitId) {
      const title = document.getElementById('unit-study-title');
      title?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
      title?.focus({ preventScroll: true });
    }
    onSelectUnit(target);
  };

  const jumpTo = (id: string) => {
    playClick();
    const target = document.getElementById(id);
    target?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    target?.focus({ preventScroll: true });
  };

  return (
    <div className="space-y-5">
      <Card className="space-y-4" aria-labelledby="study-title">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h2 id="study-title" className="flex items-center gap-2 text-xl font-extrabold text-ink">
            <Presentation aria-hidden="true" className="h-6 w-6 text-inst" />
            Resumen de Cátedra y Pizarrón Oral
          </h2>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              onClick={() => {
                playClick();
                onPracticeConcepts(unitId);
              }}
              icon={<Network aria-hidden="true" className="h-4 w-4" />}
            >
              Practicar esquemas y conceptos
            </Button>
            <Button
              onClick={() => {
                playClick();
                onPractice(unitId);
              }}
              icon={<Play aria-hidden="true" className="h-4 w-4" />}
            >
              Practicar esta unidad (10 preguntas)
            </Button>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {(['general-map', 'chalk-technique'] as const).map((panel) => (
            <Button
              key={panel}
              variant={overview === panel ? 'primary' : 'secondary'}
              aria-expanded={overview === panel}
              aria-controls={OVERVIEW_PANEL_DOM_ID[panel]}
              onClick={() => toggleOverview(panel)}
              icon={
                panel === 'general-map' ? (
                  <MapIcon aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <Lightbulb aria-hidden="true" className="h-4 w-4" />
                )
              }
            >
              {OVERVIEW_PANEL_TITLES[panel]}
            </Button>
          ))}
        </div>
        <Segmented label="Elegir unidad" options={UNIT_OPTIONS} value={unitId} onChange={onSelectUnit} />
        <nav aria-label="Secciones del resumen" className="flex flex-wrap items-center gap-2 text-sm">
          <span className="font-semibold text-muted">Ir a:</span>
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => jumpTo(link.id)}
              className="cursor-pointer rounded-full border border-line bg-surface px-3 py-1 font-semibold text-inst hover:border-inst hover:bg-inst-soft"
            >
              {link.label}
            </button>
          ))}
        </nav>
      </Card>

      {overview && <CourseOverviewPanel panel={overview} onClose={() => toggleOverview(overview)} onSelectUnit={selectFromMap} />}

      <Card className={cx('space-y-4 border-t-4', theme.border)} aria-labelledby="unit-study-title">
        <header className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className={cx('rounded-md px-2 py-0.5 font-mono text-sm font-medium', theme.soft, theme.text)}>{unit.id}</span>
            <BranchBadge branch={unit.branch} />
            {unit.isFirstMidtermUnit && <FirstMidtermBadge />}
          </div>
          <h3 id="unit-study-title" tabIndex={-1} className="scroll-mt-4 text-2xl font-extrabold text-ink">
            {stripDecorations(unit.title)}
          </h3>
          <p className="text-muted">{stripDecorations(unit.subtitle)}</p>
        </header>
        <p className="font-serif text-lg leading-relaxed text-ink">{unit.summary}</p>
        <section aria-labelledby="keypoints-title">
          <h4 id="keypoints-title" className="mb-2 flex items-center gap-2 font-bold text-ink">
            <ListChecks aria-hidden="true" className="h-5 w-5 text-ok" />
            Puntos clave
          </h4>
          <ul className="space-y-1.5">
            {unit.keyPoints.map((point, i) => (
              <li key={i} className="flex gap-2 text-ink">
                <span aria-hidden="true" className={cx('mt-2 h-2 w-2 shrink-0 rounded-full', theme.solid)} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>
      </Card>

      <section
        id="study-board"
        tabIndex={-1}
        aria-labelledby="board-title"
        className="chalkboard scroll-mt-4 rounded-2xl border-[10px] border-board-wood bg-board p-4 shadow-lift sm:p-6"
      >
        <h3 id="board-title" className="mb-4 font-serif text-2xl font-semibold text-chalk-yellow">
          Pizarrón de examen oral · {unit.id}
        </h3>
        <div className="grid gap-5 md:grid-cols-3">
          {unit.chalkboard.map((column) => (
            <div key={column.title} className="space-y-2 md:border-l md:border-chalk/25 md:pl-4 md:first:border-l-0 md:first:pl-0">
              <h4 className="font-serif text-lg font-semibold text-chalk-yellow">{column.title}</h4>
              <ul className="space-y-2">
                {column.bullets.map((bullet, i) => (
                  <li key={i} className="font-mono text-sm leading-relaxed text-chalk">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Card id="study-concept-map" tabIndex={-1} aria-labelledby="concept-map-title" className="scroll-mt-4 space-y-4">
        <SectionTitle id="concept-map-title" icon={<Waypoints aria-hidden="true" className="h-5 w-5 text-inst" />}>
          Mapa conceptual · {unit.id}
        </SectionTitle>
        <ConceptMapView map={unit.conceptMap} branch={unit.branch} unitNumber={unit.number} />
      </Card>

      {(unit.lawPyramid || unit.lawProcess) && (
        <Card id="study-law" tabIndex={-1} aria-labelledby="law-title" className="scroll-mt-4 space-y-5">
          <SectionTitle id="law-title" icon={<Pyramid aria-hidden="true" className="h-5 w-5 text-inst" />}>
            Pirámide normativa y sanción de la ley
          </SectionTitle>
          {unit.lawPyramid && (
            <section aria-labelledby="pyramid-title" className="space-y-2">
              <h4 id="pyramid-title" className="font-bold text-ink">
                Jerarquía normativa
              </h4>
              <LawPyramidView pyramid={unit.lawPyramid} branch={unit.branch} />
            </section>
          )}
          {unit.lawProcess && (
            <section aria-labelledby="law-process-title" className="space-y-2">
              <h4 id="law-process-title" className="font-bold text-ink">
                Cómo se sanciona una ley
              </h4>
              <LawProcessView process={unit.lawProcess} branch={unit.branch} />
            </section>
          )}
        </Card>
      )}

      {unit.procurementTimeline && (
        <Card id="study-timeline" tabIndex={-1} aria-labelledby="timeline-title" className="scroll-mt-4 space-y-4">
          <SectionTitle id="timeline-title" icon={<CalendarClock aria-hidden="true" className="h-5 w-5 text-publico" />}>
            Ubicación temporal: etapas del procedimiento
          </SectionTitle>
          <ProcurementTimelineView phases={unit.procurementTimeline} />
        </Card>
      )}

      {(oralScript.length > 0 || keyPhrases.length > 0) && (
        <Card id="study-oral" tabIndex={-1} aria-labelledby="oral-title" className="scroll-mt-4 space-y-4">
          <SectionTitle id="oral-title" icon={<Quote aria-hidden="true" className="h-5 w-5 text-inst" />}>
            Qué decir, columna por columna
          </SectionTitle>
          {oralScript.length > 0 && (
            <ol className="space-y-3">
              {oralScript.map((script) => (
                <li key={script.column} className="rounded-xl border-l-4 border-inst bg-surface p-3 sm:p-4">
                  <p className="mb-1 text-sm font-bold uppercase tracking-wide text-inst">{script.column}</p>
                  <p className="font-serif leading-relaxed text-ink">«{script.speech}»</p>
                </li>
              ))}
            </ol>
          )}
          {keyPhrases.length > 0 && (
            <div className="space-y-2">
              <h4 id="phrases-title" className="flex items-center gap-2 font-bold text-ink">
                <Tags aria-hidden="true" className="h-5 w-5 text-parcial" />
                Palabras que suman
              </h4>
              <ul aria-labelledby="phrases-title" className="flex flex-wrap gap-2">
                {keyPhrases.map((phrase) => (
                  <li key={phrase} className="rounded-full border border-parcial bg-parcial-soft px-3 py-1 text-sm font-semibold text-parcial">
                    {phrase}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>
      )}

      {charts.length > 0 && (
        <Card id="study-synoptic" tabIndex={-1} aria-labelledby="synoptic-title" className="scroll-mt-4 space-y-4">
          <SectionTitle id="synoptic-title" icon={<GitBranch aria-hidden="true" className="h-5 w-5 text-inst" />}>
            Cuadros sinópticos
          </SectionTitle>
          <div className="space-y-4">
            {charts.map((chart) => (
              <SynopticChartView key={chart.title} chart={chart} />
            ))}
          </div>
        </Card>
      )}

      {tables.length > 0 && (
        <Card id="study-tables" tabIndex={-1} aria-labelledby="tables-title" className="scroll-mt-4 space-y-4">
          <SectionTitle id="tables-title" icon={<Table2 aria-hidden="true" className="h-5 w-5 text-inst" />}>
            Tablas comparativas
          </SectionTitle>
          {tables.map((table) => (
            <ComparisonTableView key={table.title} table={table} />
          ))}
        </Card>
      )}

      {unit.solvedExamples.length > 0 && (
        <Card id="study-examples" tabIndex={-1} aria-labelledby="examples-title" className="scroll-mt-4 space-y-4">
          <SectionTitle id="examples-title" icon={<Lightbulb aria-hidden="true" className="h-5 w-5 text-ok" />}>
            Ejemplos resueltos
          </SectionTitle>
          <SolvedExamplesView examples={unit.solvedExamples} branch={unit.branch} />
        </Card>
      )}

      {notes.length > 0 && (
        <Card id="study-notes" tabIndex={-1} aria-labelledby="notes-title" className="scroll-mt-4 space-y-3">
          <SectionTitle id="notes-title" icon={<StickyNote aria-hidden="true" className="h-5 w-5 text-laboral" />}>
            Notas de clase del profesor
          </SectionTitle>
          <ul className="space-y-2">
            {notes.map((note, i) => (
              <li key={i} className="flex gap-2 rounded-lg bg-laboral-soft/50 p-3 leading-relaxed text-ink">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-laboral" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <Card id="study-questions" tabIndex={-1} aria-labelledby="prof-title" className="scroll-mt-4 space-y-3">
        <h3 id="prof-title" className="flex items-center gap-2 text-lg font-bold text-ink">
          <MessageCircleQuestion aria-hidden="true" className="h-5 w-5 text-publico" />
          Preguntas de Examen Oral del Profesor
        </h3>
        <p className="text-sm text-muted">Respondé en voz alta y después revelá la respuesta para autoevaluarte.</p>
        <ul className="space-y-2">
          {unit.professorQuestions.map((pq, i) => (
            <ProfessorQuestionItem key={`${unit.id}-${i}`} id={`${unit.id}-pq-${i}`} question={pq.question} answer={pq.answer} />
          ))}
        </ul>
      </Card>
    </div>
  );
}

/** Llave sinóptica `{`: borde curvo a la izquierda con un pico al medio. */
function Brace() {
  return (
    <span
      aria-hidden="true"
      className={cx(
        'relative w-3 shrink-0 rounded-l-xl border-y-2 border-l-2 border-inst/60',
        'before:absolute before:top-1/2 before:-left-2 before:h-0.5 before:w-2 before:-translate-y-1/2 before:bg-inst/60',
      )}
    />
  );
}

function BranchText({ branch }: { readonly branch: SynopticBranch }) {
  return (
    <span className="leading-snug text-ink">
      <strong className="font-bold">{branch.label}</strong>
      {branch.detail && <span className="text-ink"> · {branch.detail}</span>}
      {branch.example && <em className="block text-sm text-muted">Ej.: {branch.example}</em>}
    </span>
  );
}

function BraceGroup({ branches }: { readonly branches: readonly SynopticBranch[] }) {
  return (
    <div className="flex min-w-0 flex-1 items-stretch gap-3 pl-2">
      <Brace />
      <ul className="min-w-0 flex-1 space-y-2 py-1">
        {branches.map((branch, i) => {
          const children = branch.children ?? [];
          return (
            <li key={`${branch.label}-${i}`}>
              {children.length > 0 ? (
                <div className="flex flex-col gap-2 md:flex-row md:items-center">
                  <span className="md:w-48 md:shrink-0">
                    <BranchText branch={branch} />
                  </span>
                  <BraceGroup branches={children} />
                </div>
              ) : (
                <BranchText branch={branch} />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function SynopticChartView({ chart }: { readonly chart: SynopticChart }) {
  return (
    <figure aria-label={`Cuadro sinóptico: ${chart.title}`} className="space-y-3 rounded-xl border border-line bg-surface p-3 sm:p-4">
      <figcaption className="text-sm font-bold uppercase tracking-wide text-inst">{chart.title}</figcaption>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="rounded-lg bg-inst px-3 py-2 text-white sm:w-44 sm:shrink-0">
          <p className="font-extrabold">{chart.rootLabel}</p>
          {chart.rootDetail && <p className="text-sm text-white/90">{chart.rootDetail}</p>}
        </div>
        <BraceGroup branches={chart.branches} />
      </div>
    </figure>
  );
}

function ComparisonTableView({ table }: { readonly table: ComparisonTable }) {
  const [, ...valueHeaders] = table.headers;
  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
        <caption className="bg-surface px-3 py-2 text-left font-bold text-ink">{table.title}</caption>
        <thead className="bg-inst text-white">
          <tr>
            <th scope="col" className="px-3 py-2 font-semibold">
              {table.headers[0]}
            </th>
            {valueHeaders.map((header, i) => (
              <th key={`${i}-${header}`} scope="col" className="px-3 py-2 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => {
            const [rowHeader, ...cells] = row;
            return (
              <tr key={r} className="border-t border-line even:bg-surface">
                <th scope="row" className="px-3 py-2 align-top font-semibold text-ink">
                  {rowHeader}
                </th>
                {cells.map((cell, c) => (
                  <td key={c} className="px-3 py-2 align-top text-ink">
                    {cell}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function ProfessorQuestionItem({ id, question, answer }: { readonly id: string; readonly question: string; readonly answer: string }) {
  const [open, setOpen] = useState(false);
  const { playClick } = useAudio();
  const panelId = `${id}-answer`;
  return (
    <li className="rounded-xl border border-line bg-card">
      <h4>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => {
            playClick();
            setOpen((v) => !v);
          }}
          className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl p-3 text-left font-semibold text-ink hover:bg-surface"
        >
          <span>{question}</span>
          <ChevronDown aria-hidden="true" className={cx('h-5 w-5 shrink-0 text-muted motion-safe:transition-transform', open && 'rotate-180')} />
        </button>
      </h4>
      <div id={panelId} hidden={!open} className="border-t border-line p-3 font-serif leading-relaxed text-ink">
        {answer}
      </div>
    </li>
  );
}
