import type {
  CaseStudyQuestion,
  DiagramCompleteQuestion,
  DiagramNode,
  Difficulty,
  JustificationIndex,
  MultipleChoiceQuestion,
  OptionIndex,
  OrderSequenceQuestion,
  TrueFalseQuestion,
  UnitId,
} from '../types/game';

/**
 * Fábricas de preguntas para autorar el banco de contenido.
 *
 * Cada pregunta declara por separado la respuesta correcta (`answer` /
 * `justification`) y sus distractores, más la posición `at` donde queda la
 * correcta. Así el contenido se revisa sin contar índices a mano y la
 * distribución de posiciones queda explícita (la controla el validador).
 */

interface CommonSpec {
  readonly id: string;
  readonly topic: string;
  readonly difficulty: Difficulty;
  /** Tema central del ★ Primer Parcial. */
  readonly firstMidterm: boolean;
  readonly explanation: string;
  readonly legalRef: string;
}

export interface ChoiceSpec extends CommonSpec {
  readonly prompt: string;
  readonly answer: string;
  readonly distractors: readonly [string, string, string];
  readonly at: OptionIndex;
}

export interface CaseSpec extends ChoiceSpec {
  readonly scenario: string;
  readonly role: string;
}

export interface TrueFalseSpec extends CommonSpec {
  readonly prompt?: string;
  readonly statement: string;
  readonly isTrue: boolean;
  readonly justification: string;
  readonly wrongJustifications: readonly [string, string];
  readonly at: JustificationIndex;
}

export interface SequenceSpec extends CommonSpec {
  readonly prompt: string;
  readonly sequenceLabel: string;
  /** Orden canónico correcto. */
  readonly items: readonly string[];
}

export interface DiagramSpec extends ChoiceSpec {
  readonly diagramTitle: string;
  readonly rootLabel: string;
  readonly rootSubtitle?: string;
  readonly relationLabel?: string;
  /** Exactamente uno con `isMissing: true` (lo controla el validador). */
  readonly nodes: readonly DiagramNode[];
}

export const DEFAULT_TRUE_FALSE_PROMPT = 'Indicá si la afirmación es verdadera o falsa y elegí el fundamento correcto.';

function placeOption(
  answer: string,
  [a, b, c]: readonly [string, string, string],
  at: OptionIndex,
): readonly [string, string, string, string] {
  switch (at) {
    case 0:
      return [answer, a, b, c];
    case 1:
      return [a, answer, b, c];
    case 2:
      return [a, b, answer, c];
    case 3:
      return [a, b, c, answer];
  }
}

function placeJustification(
  correct: string,
  [a, b]: readonly [string, string],
  at: JustificationIndex,
): readonly [string, string, string] {
  switch (at) {
    case 0:
      return [correct, a, b];
    case 1:
      return [a, correct, b];
    case 2:
      return [a, b, correct];
  }
}

export interface UnitQuestionFactory {
  mc(spec: ChoiceSpec): MultipleChoiceQuestion;
  cs(spec: CaseSpec): CaseStudyQuestion;
  tf(spec: TrueFalseSpec): TrueFalseQuestion;
  os(spec: SequenceSpec): OrderSequenceQuestion;
  dc(spec: DiagramSpec): DiagramCompleteQuestion;
}

export function createUnitQuestionFactory(unitId: UnitId): UnitQuestionFactory {
  const base = (spec: CommonSpec) => ({
    id: spec.id,
    unitId,
    isFirstMidterm: spec.firstMidterm,
    topic: spec.topic,
    difficulty: spec.difficulty,
    explanation: spec.explanation,
    legalRef: spec.legalRef,
  });

  return {
    mc: (spec) => ({
      ...base(spec),
      type: 'multiple-choice',
      prompt: spec.prompt,
      options: placeOption(spec.answer, spec.distractors, spec.at),
      correctIndex: spec.at,
    }),
    cs: (spec) => ({
      ...base(spec),
      type: 'case-study',
      prompt: spec.prompt,
      scenario: spec.scenario,
      role: spec.role,
      options: placeOption(spec.answer, spec.distractors, spec.at),
      correctIndex: spec.at,
    }),
    tf: (spec) => ({
      ...base(spec),
      type: 'true-false',
      prompt: spec.prompt ?? DEFAULT_TRUE_FALSE_PROMPT,
      statement: spec.statement,
      isTrue: spec.isTrue,
      justifications: placeJustification(spec.justification, spec.wrongJustifications, spec.at),
      correctJustificationIndex: spec.at,
    }),
    os: (spec) => ({
      ...base(spec),
      type: 'order-sequence',
      prompt: spec.prompt,
      sequenceLabel: spec.sequenceLabel,
      items: [...spec.items],
    }),
    dc: (spec) => ({
      ...base(spec),
      type: 'diagram-complete',
      prompt: spec.prompt,
      diagramTitle: spec.diagramTitle,
      rootLabel: spec.rootLabel,
      ...(spec.rootSubtitle !== undefined ? { rootSubtitle: spec.rootSubtitle } : {}),
      ...(spec.relationLabel !== undefined ? { relationLabel: spec.relationLabel } : {}),
      nodes: spec.nodes.map((node) => ({ ...node })),
      options: placeOption(spec.answer, spec.distractors, spec.at),
      correctIndex: spec.at,
    }),
  };
}
