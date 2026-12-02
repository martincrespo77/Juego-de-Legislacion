import { useState } from 'react';
import { ChevronDown, ListChecks, MessageCircleQuestion, Play, Presentation } from 'lucide-react';
import { UNITS_BY_ID } from '../data';
import { UNIT_IDS, type UnitId } from '../types/game';
import { BRANCH_THEME } from '../ui/theme';
import { cx, stripDecorations } from '../ui/format';
import { BranchBadge, Button, Card, FirstMidtermBadge, Segmented } from './ui/primitives';
import { useAudio } from '../hooks/useAudio';

const UNIT_OPTIONS = UNIT_IDS.map((id) => ({ value: id, label: id }));

interface StudyGuideViewProps {
  readonly unitId: UnitId;
  readonly onSelectUnit: (unitId: UnitId) => void;
  readonly onPractice: (unitId: UnitId) => void;
}

export function StudyGuideView({ unitId, onSelectUnit, onPractice }: StudyGuideViewProps) {
  const { playClick } = useAudio();
  const unit = UNITS_BY_ID[unitId];
  const theme = BRANCH_THEME[unit.branch];

  return (
    <div className="space-y-5">
      <Card className="space-y-4" aria-labelledby="study-title">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h2 id="study-title" className="flex items-center gap-2 text-xl font-extrabold text-ink">
            <Presentation aria-hidden="true" className="h-6 w-6 text-inst" />
            Pizarrón y Guía Oral
          </h2>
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
        <Segmented label="Elegir unidad" options={UNIT_OPTIONS} value={unitId} onChange={onSelectUnit} />
      </Card>

      <Card className={cx('space-y-4 border-t-4', theme.border)} aria-labelledby="unit-study-title">
        <header className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className={cx('rounded-md px-2 py-0.5 font-mono text-sm font-medium', theme.soft, theme.text)}>{unit.id}</span>
            <BranchBadge branch={unit.branch} />
            {unit.isFirstMidtermUnit && <FirstMidtermBadge />}
          </div>
          <h3 id="unit-study-title" className="text-2xl font-extrabold text-ink">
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
        aria-labelledby="board-title"
        className="chalkboard rounded-2xl border-[10px] border-board-wood bg-board p-4 shadow-lift sm:p-6"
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

      <Card aria-labelledby="prof-title" className="space-y-3">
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
