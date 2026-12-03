import type {
  CaseStudyQuestion,
  DiagramCompleteQuestion,
  JustificationIndex,
  MultipleChoiceQuestion,
  OptionIndex,
  OrderSequenceQuestion,
  Question,
  TrueFalseQuestion,
} from '../types/game';
import { type Rng, shuffleAvoidingOriginal } from './random';

export interface MultipleChoiceAnswer {
  readonly type: 'multiple-choice';
  readonly selectedIndex: OptionIndex;
}

export interface TrueFalseAnswer {
  readonly type: 'true-false';
  readonly answeredTrue: boolean;
  readonly justificationIndex: JustificationIndex;
}

export interface CaseStudyAnswer {
  readonly type: 'case-study';
  readonly selectedIndex: OptionIndex;
}

export interface OrderSequenceAnswer {
  readonly type: 'order-sequence';
  /** Ítems en el orden propuesto por el alumno. */
  readonly orderedItems: readonly string[];
}

export interface DiagramCompleteAnswer {
  readonly type: 'diagram-complete';
  readonly selectedIndex: OptionIndex;
}

export type UserAnswer =
  | MultipleChoiceAnswer
  | TrueFalseAnswer
  | CaseStudyAnswer
  | OrderSequenceAnswer
  | DiagramCompleteAnswer;

/** Respuesta correspondiente a cada variante de pregunta. */
export type AnswerFor<Q extends Question> = Extract<UserAnswer, { type: Q['type'] }>;

export type TrueFalsePartialFeedback =
  | 'vf-right-justification-wrong'
  | 'vf-wrong-justification-right';

export interface EvaluationResult {
  readonly isCorrect: boolean;
  /** Sólo en `true-false`: acertó una de las dos partes pero no la otra. */
  readonly partialFeedback?: TrueFalsePartialFeedback;
  /** Sólo en `order-sequence`: acierto por posición respecto del orden canónico. */
  readonly matchedPositions?: readonly boolean[];
}

function evaluateChoice(
  question: MultipleChoiceQuestion | CaseStudyQuestion | DiagramCompleteQuestion,
  selectedIndex: OptionIndex,
): EvaluationResult {
  return { isCorrect: selectedIndex === question.correctIndex };
}

function evaluateTrueFalse(question: TrueFalseQuestion, answer: TrueFalseAnswer): EvaluationResult {
  const truthRight = answer.answeredTrue === question.isTrue;
  const justificationRight = answer.justificationIndex === question.correctJustificationIndex;
  if (truthRight && justificationRight) return { isCorrect: true };
  if (truthRight) return { isCorrect: false, partialFeedback: 'vf-right-justification-wrong' };
  if (justificationRight) return { isCorrect: false, partialFeedback: 'vf-wrong-justification-right' };
  return { isCorrect: false };
}

function evaluateOrder(question: OrderSequenceQuestion, answer: OrderSequenceAnswer): EvaluationResult {
  const matchedPositions = question.items.map((item, i) => answer.orderedItems[i] === item);
  const isCorrect =
    answer.orderedItems.length === question.items.length && matchedPositions.every(Boolean);
  return { isCorrect, matchedPositions };
}

/**
 * Evalúa una respuesta. Si la variante de la respuesta no coincide con la de la
 * pregunta (dato corrupto o error de UI), la respuesta se considera incorrecta.
 */
export function evaluateAnswer<Q extends Question>(question: Q, answer: AnswerFor<Q>): EvaluationResult;
export function evaluateAnswer(question: Question, answer: UserAnswer): EvaluationResult;
export function evaluateAnswer(question: Question, answer: UserAnswer): EvaluationResult {
  switch (question.type) {
    case 'multiple-choice':
    case 'case-study':
    case 'diagram-complete':
      return answer.type === question.type
        ? evaluateChoice(question, answer.selectedIndex)
        : { isCorrect: false };
    case 'true-false':
      return answer.type === 'true-false' ? evaluateTrueFalse(question, answer) : { isCorrect: false };
    case 'order-sequence':
      return answer.type === 'order-sequence'
        ? evaluateOrder(question, answer)
        : { isCorrect: false, matchedPositions: question.items.map(() => false) };
    default: {
      const unreachable: never = question;
      return unreachable;
    }
  }
}

/**
 * Desordena los ítems de una pregunta de ordenamiento. Si hay al menos dos
 * ítems distintos, el resultado nunca coincide con el orden canónico resuelto.
 */
export function shuffleOrderItems(items: readonly string[], rng: Rng = Math.random): string[] {
  return shuffleAvoidingOriginal(items, rng);
}
