import { Check, HelpCircle, Network, X } from 'lucide-react';
import type { DiagramCompleteQuestion, DiagramNode } from '../../types/game';
import { UNITS_BY_ID } from '../../data';
import { cx } from '../../ui/format';
import { BRANCH_THEME } from '../../ui/theme';
import { ChoiceOptions, useOptionSelection } from './ChoiceOptions';
import { PromptText, type QuestionViewProps } from './shared';

/** Columnas de la grilla según la cantidad de nodos (literales completos para Tailwind). */
function gridColumns(count: number): string {
  if (count <= 3) return 'sm:grid-cols-3';
  if (count === 4 || count >= 7) return 'sm:grid-cols-2 lg:grid-cols-4';
  return 'sm:grid-cols-2 lg:grid-cols-3';
}

type MissingState = 'pending' | 'preview' | 'correct' | 'revealed';

const MISSING_STATE_CLASSES: Readonly<Record<MissingState, string>> = {
  pending: 'border-2 border-dashed border-publico bg-publico-soft/60',
  preview: 'border-2 border-dashed border-publico bg-publico-soft ring-2 ring-publico/40',
  correct: 'border-2 border-ok bg-ok-soft ring-2 ring-ok',
  revealed: 'border-2 border-ok bg-ok-soft',
};

interface MissingNodeCardProps {
  readonly node: DiagramNode;
  readonly index: number;
  readonly state: MissingState;
  /** Texto a mostrar en el hueco: vista previa, respuesta correcta o vacío. */
  readonly fill: string | undefined;
  /** Respuesta incorrecta del alumno (sólo en estado `revealed`). */
  readonly wrongChoice: string | undefined;
}

function MissingNodeCard({ node, index, state, fill, wrongChoice }: MissingNodeCardProps) {
  const target = node.missingTarget ?? 'label';
  const answered = state === 'correct' || state === 'revealed';
  const placeholder = target === 'detail' ? 'Definición a completar (?)' : 'Elemento faltante (?)';

  const slot = (
    <span
      data-testid="diagram-missing-slot"
      className={cx(
        'block rounded-md px-2 py-1',
        answered && (target === 'label' ? 'text-base font-bold text-ok' : 'font-semibold text-ok'),
        !answered && (fill ? 'italic text-publico' : 'bg-card/70 font-semibold text-publico'),
      )}
    >
      {fill ?? placeholder}
    </span>
  );

  return (
    <div
      data-testid="diagram-missing-node"
      data-state={state}
      aria-live="polite"
      className={cx('flex h-full flex-col gap-1.5 rounded-xl p-3 motion-safe:transition-colors', MISSING_STATE_CLASSES[state])}
    >
      <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-muted">
        <span aria-hidden="true" className="font-mono">
          {index + 1}.
        </span>
        {answered ? (
          <Check aria-hidden="true" className="h-4 w-4 text-ok" />
        ) : (
          <HelpCircle aria-hidden="true" className="h-4 w-4 text-publico" />
        )}
        {answered ? 'Completado' : state === 'preview' ? 'Vista previa' : 'A completar'}
      </span>
      {target === 'detail' ? (
        <>
          <span className="font-bold text-ink">{node.label}</span>
          {slot}
        </>
      ) : (
        <>
          {slot}
          {node.detail && <span className="text-sm text-muted">{node.detail}</span>}
        </>
      )}
      {wrongChoice && (
        <span className="flex items-center gap-1 text-sm text-bad">
          <X aria-hidden="true" className="h-4 w-4 shrink-0" />
          <span>
            Tu respuesta: <span className="line-through">{wrongChoice}</span>
          </span>
        </span>
      )}
    </div>
  );
}

function NodeCard({ node, index }: { readonly node: DiagramNode; readonly index: number }) {
  return (
    <div className="flex h-full flex-col gap-1 rounded-xl border border-line bg-card p-3 shadow-card">
      <span className="flex items-baseline gap-1.5">
        <span aria-hidden="true" className="font-mono text-xs font-medium text-muted">
          {index + 1}.
        </span>
        <span className="font-bold text-ink">{node.label}</span>
      </span>
      {node.detail && <span className="text-sm leading-snug text-muted">{node.detail}</span>}
    </div>
  );
}

/**
 * Esquema conceptual con un nodo faltante. Las opciones se presentan según
 * `displayOrder`; la elegida se previsualiza dentro del esquema y, al corregir,
 * el nodo se completa con la respuesta correcta para fijar la imagen mental.
 */
export function DiagramQuestionView({ question, displayOrder, record, onSubmit }: QuestionViewProps<DiagramCompleteQuestion>) {
  const answered = record !== undefined;
  const answeredIndex = record?.answer.type === 'diagram-complete' ? record.answer.selectedIndex : undefined;
  const selection = useOptionSelection({
    displayOrder,
    answered,
    onConfirm: (selectedIndex) => onSubmit({ type: 'diagram-complete', selectedIndex }),
  });

  const theme = BRANCH_THEME[UNITS_BY_ID[question.unitId].branch];
  const correctText = question.options[question.correctIndex];
  const isCorrect = answered && answeredIndex === question.correctIndex;

  let missingState: MissingState = 'pending';
  let fill: string | undefined;
  if (answered) {
    missingState = isCorrect ? 'correct' : 'revealed';
    fill = correctText;
  } else if (selection.selectedCanonical !== undefined) {
    missingState = 'preview';
    fill = question.options[selection.selectedCanonical];
  }
  const wrongChoice = answered && !isCorrect && answeredIndex !== undefined ? question.options[answeredIndex] : undefined;

  return (
    <div className="space-y-4">
      <PromptText>{question.prompt}</PromptText>

      <figure
        aria-label={question.diagramTitle}
        data-testid="concept-diagram"
        className="space-y-4 rounded-2xl border-2 border-inst/30 bg-surface p-4 sm:p-5"
      >
        <figcaption className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-inst">
          <Network aria-hidden="true" className="h-5 w-5" />
          {question.diagramTitle}
        </figcaption>

        <div className="flex flex-col items-center">
          <div className={cx('max-w-md rounded-xl px-5 py-3 text-center text-white shadow-lift', theme.solid)}>
            <p className="text-lg font-extrabold leading-tight">{question.rootLabel}</p>
            {question.rootSubtitle && <p className="mt-1 text-sm text-white/90">{question.rootSubtitle}</p>}
          </div>
          <span aria-hidden="true" className="h-4 w-0.5 bg-inst/50" />
          {question.relationLabel && (
            <span className="rounded-full border border-inst/40 bg-card px-3 py-0.5 text-xs font-semibold italic text-inst">
              {question.relationLabel}
            </span>
          )}
          <span aria-hidden="true" className="h-4 w-0.5 bg-inst/50" />
        </div>

        <ol
          aria-label={`Nodos del esquema: ${question.rootLabel}`}
          className={cx('grid gap-3 rounded-t-2xl border-x-2 border-t-2 border-inst/40 px-2 pt-4 sm:px-3', gridColumns(question.nodes.length))}
        >
          {question.nodes.map((node, i) => (
            <li key={`${node.label}-${i}`}>
              {node.isMissing === true ? (
                <MissingNodeCard node={node} index={i} state={missingState} fill={fill} wrongChoice={wrongChoice} />
              ) : (
                <NodeCard node={node} index={i} />
              )}
            </li>
          ))}
        </ol>
      </figure>

      <ChoiceOptions
        options={question.options}
        correctIndex={question.correctIndex}
        displayOrder={displayOrder}
        selection={selection}
        answeredCanonical={answeredIndex}
        answered={answered}
      />
    </div>
  );
}
