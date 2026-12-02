import { useState } from 'react';
import { Check, CheckCircle2, X } from 'lucide-react';
import type { JustificationIndex, TrueFalseQuestion } from '../../types/game';
import { useAudio } from '../../hooks/useAudio';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';
import { cx } from '../../ui/format';
import { Button } from '../ui/primitives';
import { OptionButton, PromptText, resolveOptionState, type QuestionViewProps } from './shared';

const TRUTH_CHOICES = [
  { value: true, label: 'Verdadero', key: 'v' },
  { value: false, label: 'Falso', key: 'f' },
] as const;

/**
 * Verdadero / Falso Justificado en dos pasos: valor de verdad + fundamento.
 * Los fundamentos se muestran según `displayOrder` y se traducen al índice
 * canónico (`JustificationIndex`) al confirmar.
 */
export function TrueFalseQuestionView({ question, displayOrder, record, onSubmit }: QuestionViewProps<TrueFalseQuestion>) {
  const [truth, setTruth] = useState<boolean | null>(null);
  const [justificationPosition, setJustificationPosition] = useState<number | null>(null);
  const answered = record !== undefined;
  const answer = record?.answer.type === 'true-false' ? record.answer : undefined;
  const ready = truth !== null && justificationPosition !== null;
  const { playSelect } = useAudio();
  const chooseTruth = (value: boolean) => {
    playSelect();
    setTruth(value);
  };
  const chooseJustification = (position: number) => {
    playSelect();
    setJustificationPosition(position);
  };

  const confirm = () => {
    if (answered || truth === null || justificationPosition === null) return;
    const canonical = displayOrder[justificationPosition];
    if (canonical === undefined) return;
    onSubmit({ type: 'true-false', answeredTrue: truth, justificationIndex: canonical as JustificationIndex });
  };

  useKeyboardShortcuts((key) => {
    if (answered) return false;
    if (key === 'v' || key === 'f') {
      chooseTruth(key === 'v');
      return true;
    }
    const n = Number(key);
    if (Number.isInteger(n) && n >= 1 && n <= displayOrder.length) {
      chooseJustification(n - 1);
      return true;
    }
    if (key === 'enter' && ready) {
      confirm();
      return true;
    }
    return false;
  });

  return (
    <div className="space-y-5">
      <PromptText>{question.prompt}</PromptText>
      <blockquote className="rounded-xl border-l-4 border-inst bg-inst-soft px-4 py-3 font-serif text-lg leading-relaxed text-ink sm:text-xl">
        <span className="sr-only">Afirmación: </span>
        {question.statement}
      </blockquote>

      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">Paso 1 · Valor de verdad</legend>
        <div role="group" aria-label="Valor de verdad" className="grid grid-cols-2 gap-3">
          {TRUTH_CHOICES.map((choice) => {
            const chosen = answered ? answer?.answeredTrue === choice.value : truth === choice.value;
            const isCorrectValue = question.isTrue === choice.value;
            const state = resolveOptionState({ answered, isChosen: chosen, isCorrectOption: isCorrectValue });
            return (
              <button
                key={choice.label}
                type="button"
                aria-pressed={chosen}
                disabled={answered}
                onClick={() => chooseTruth(choice.value)}
                className={cx(
                  'flex min-h-14 cursor-pointer flex-col items-center justify-center rounded-xl border-2 px-3 py-3 text-lg font-bold motion-safe:transition-colors',
                  'disabled:cursor-default',
                  state === 'idle' && 'border-line bg-card text-ink hover:border-inst hover:bg-surface',
                  state === 'selected' && 'border-inst bg-inst text-white',
                  state === 'correct' && 'border-ok bg-ok-soft text-ok ring-2 ring-ok',
                  state === 'wrong' && 'border-bad bg-bad-soft text-bad ring-2 ring-bad',
                  state === 'dimmed' && 'border-line bg-card text-muted',
                )}
              >
                <span>{choice.label}</span>
                {state === 'correct' && (
                  <span className="mt-0.5 flex items-center gap-1 text-xs font-semibold">
                    <Check aria-hidden="true" className="h-4 w-4" /> Valor correcto
                  </span>
                )}
                {state === 'wrong' && (
                  <span className="mt-0.5 flex items-center gap-1 text-xs font-semibold">
                    <X aria-hidden="true" className="h-4 w-4" /> Tu respuesta
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">Paso 2 · Fundamento jurídico</legend>
        <div role="group" aria-label="Fundamentos jurídicos" className="grid gap-2.5">
          {displayOrder.map((canonical, position) => {
            const isChosen = answered ? answer?.justificationIndex === canonical : justificationPosition === position;
            return (
              <OptionButton
                key={canonical}
                position={position}
                label={String(position + 1)}
                text={question.justifications[canonical] ?? ''}
                pressed={isChosen}
                disabled={answered}
                onSelect={() => chooseJustification(position)}
                state={resolveOptionState({
                  answered,
                  isChosen,
                  isCorrectOption: canonical === question.correctJustificationIndex,
                })}
              />
            );
          })}
        </div>
      </fieldset>

      {!answered && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted">
            {ready ? 'Listo para confirmar.' : 'Elegí el valor de verdad y un fundamento para confirmar.'}
            <span className="hidden sm:inline"> Atajos: V / F, 1 a 3, Enter.</span>
          </p>
          <Button size="lg" onClick={confirm} disabled={!ready} icon={<CheckCircle2 aria-hidden="true" className="h-5 w-5" />}>
            Confirmar respuesta fundada
          </Button>
        </div>
      )}
    </div>
  );
}
