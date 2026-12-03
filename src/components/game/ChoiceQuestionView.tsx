import type { CaseStudyQuestion, MultipleChoiceQuestion, OptionIndex } from '../../types/game';
import type { UserAnswer } from '../../engine';
import { ChoiceOptions, useOptionSelection } from './ChoiceOptions';
import { PromptText, type QuestionViewProps } from './shared';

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
  const answered = record !== undefined;
  const selection = useOptionSelection({
    displayOrder,
    answered,
    onConfirm: (canonical) => onSubmit(buildAnswer(question, canonical)),
  });

  return (
    <div className="space-y-4">
      <PromptText>{question.prompt}</PromptText>
      <ChoiceOptions
        options={question.options}
        correctIndex={question.correctIndex}
        displayOrder={displayOrder}
        selection={selection}
        answeredCanonical={answeredCanonical(record)}
        answered={answered}
      />
    </div>
  );
}
