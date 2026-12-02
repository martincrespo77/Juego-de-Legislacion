import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { CaseStudyQuestion, MultipleChoiceQuestion, OptionIndex } from '../../types/game';
import type { UserAnswer } from '../../engine';
import { useAudio } from '../../hooks/useAudio';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';
import { Button } from '../ui/primitives';
import { OptionButton, PromptText, resolveOptionState, type QuestionViewProps } from './shared';

type ChoiceQuestion = MultipleChoiceQuestion | CaseStudyQuestion;

function buildAnswer(question: ChoiceQuestion, selectedIndex: OptionIndex): UserAnswer {
  return question.type === 'case-study'
    ? { type: 'case-study', selectedIndex }
    : { type: 'multiple-choice', selectedIndex };
}

/** Índice canónico elegido en la respuesta ya corregida. */
function answeredCanonical(record: QuestionViewProps<ChoiceQuestion>['record']): number | undefined {
  const answer = record?.answer;
  return answer && (answer.type === 'multiple-choice' || answer.type === 'case-study') ? answer.selectedIndex : undefined;
}

/**
 * Opción múltiple y caso práctico. La posición visual `p` muestra
 * `question.options[displayOrder[p]]`; al confirmar se traduce `p` al índice
 * canónico antes de evaluar.
 */
export function ChoiceQuestionView({ question, displayOrder, record, onSubmit }: QuestionViewProps<ChoiceQuestion>) {
  const [selectedPosition, setSelectedPosition] = useState<number | null>(null);
  const answered = record !== undefined;
  const chosenCanonical = answeredCanonical(record);
  const { playSelect } = useAudio();
  const choose = (position: number) => {
    playSelect();
    setSelectedPosition(position);
  };

  const confirm = () => {
    if (answered || selectedPosition === null) return;
    const canonical = displayOrder[selectedPosition];
    if (canonical === undefined) return;
    onSubmit(buildAnswer(question, canonical as OptionIndex));
  };

  useKeyboardShortcuts((key) => {
    if (answered) return false;
    const n = Number(key);
    if (Number.isInteger(n) && n >= 1 && n <= displayOrder.length) {
      choose(n - 1);
      return true;
    }
    if (key === 'enter' && selectedPosition !== null) {
      confirm();
      return true;
    }
    return false;
  });

  return (
    <div className="space-y-4">
      <PromptText>{question.prompt}</PromptText>
      <div role="group" aria-label="Opciones de respuesta" className="grid gap-2.5">
        {displayOrder.map((canonical, position) => {
          const isChosen = answered ? chosenCanonical === canonical : selectedPosition === position;
          return (
            <OptionButton
              key={canonical}
              position={position}
              text={question.options[canonical] ?? ''}
              pressed={isChosen}
              disabled={answered}
              onSelect={() => choose(position)}
              state={resolveOptionState({ answered, isChosen, isCorrectOption: canonical === question.correctIndex })}
            />
          );
        })}
      </div>
      {!answered && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="hidden text-sm text-muted sm:block">Atajos: teclas 1 a 4 para elegir, Enter para confirmar.</p>
          <Button
            size="lg"
            onClick={confirm}
            disabled={selectedPosition === null}
            icon={<CheckCircle2 aria-hidden="true" className="h-5 w-5" />}
          >
            Confirmar respuesta
          </Button>
        </div>
      )}
    </div>
  );
}
