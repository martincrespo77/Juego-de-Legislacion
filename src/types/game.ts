/**
 * Modelo de dominio del juego "Ingeniero Legal — Legislación FIE".
 * Todos los tipos son inmutables (readonly) y las variantes de pregunta
 * forman una unión discriminada por `type`.
 */

export const UNIT_IDS = ['U1', 'U2', 'U3', 'U4', 'U5', 'U6', 'U7', 'U8'] as const;
export type UnitId = (typeof UNIT_IDS)[number];

/** Unidades que integran el ★ Primer Parcial. */
export const FIRST_MIDTERM_UNIT_IDS = ['U1', 'U2', 'U3', 'U4', 'U5'] as const satisfies readonly UnitId[];

export type LawBranch = 'base' | 'privado' | 'publico' | 'laboral';

export type QuestionType = 'multiple-choice' | 'true-false' | 'case-study' | 'order-sequence';

export type Difficulty = 1 | 2 | 3;

export type OptionIndex = 0 | 1 | 2 | 3;
export type JustificationIndex = 0 | 1 | 2;

export interface QuestionBase {
  readonly id: string;
  readonly unitId: UnitId;
  /** Tema central del ★ Primer Parcial (relevante en U1–U5). */
  readonly isFirstMidterm: boolean;
  readonly topic: string;
  readonly difficulty: Difficulty;
  readonly prompt: string;
  readonly explanation: string;
  readonly legalRef: string;
}

export interface MultipleChoiceQuestion extends QuestionBase {
  readonly type: 'multiple-choice';
  readonly options: readonly [string, string, string, string];
  readonly correctIndex: OptionIndex;
}

/** Verdadero / Falso Justificado: hay que acertar el valor de verdad Y el fundamento. */
export interface TrueFalseQuestion extends QuestionBase {
  readonly type: 'true-false';
  readonly statement: string;
  readonly isTrue: boolean;
  readonly justifications: readonly [string, string, string];
  readonly correctJustificationIndex: JustificationIndex;
}

/** Caso práctico de ingeniería/cátedra. */
export interface CaseStudyQuestion extends QuestionBase {
  readonly type: 'case-study';
  readonly scenario: string;
  readonly role: string;
  readonly options: readonly [string, string, string, string];
  readonly correctIndex: OptionIndex;
}

/** Ordenamiento jerárquico/cronológico. `items` está en el orden canónico correcto (mínimo 3). */
export interface OrderSequenceQuestion extends QuestionBase {
  readonly type: 'order-sequence';
  readonly sequenceLabel: string;
  readonly items: readonly string[];
}

export type Question =
  | MultipleChoiceQuestion
  | TrueFalseQuestion
  | CaseStudyQuestion
  | OrderSequenceQuestion;

export interface ChalkboardColumn {
  readonly title: string;
  readonly bullets: readonly string[];
}

export interface ProfessorQuestion {
  readonly question: string;
  readonly answer: string;
}

export interface UnitMetadata {
  readonly id: UnitId;
  readonly number: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  readonly title: string;
  readonly subtitle: string;
  readonly branch: LawBranch;
  /** true para U1..U5, false para U6..U8. */
  readonly isFirstMidtermUnit: boolean;
  readonly summary: string;
  readonly keyPoints: readonly string[];
  /** Pizarrón del examen oral: Definición, Clasificación, Ejemplo y Relación. */
  readonly chalkboard: readonly [ChalkboardColumn, ChalkboardColumn, ChalkboardColumn];
  readonly professorQuestions: readonly ProfessorQuestion[];
}

export interface GlossaryItem {
  readonly id: string;
  readonly term: string;
  readonly meaning: string;
  readonly unitId: UnitId;
  readonly example: string;
}

export type GameMode =
  | 'unit-campaign'
  | 'unit-full'
  | 'first-midterm-sim'
  | 'final-sim'
  | 'mistake-review';

export interface MistakeEntry {
  readonly questionId: string;
  readonly unitId: UnitId;
  readonly failCount: number;
  /** Debe llegar a MASTERY_REQUIRED_STREAK en modo repaso para salir del mazo. */
  readonly consecutiveReviewSuccesses: number;
  readonly lastFailedAt: number;
}

export type Stars = 0 | 1 | 2 | 3;

export interface UnitProgress {
  readonly unitId: UnitId;
  readonly attempts: number;
  readonly bestStars: Stars;
  /** 0 a 100. */
  readonly bestAccuracy: number;
  readonly answeredIds: readonly string[];
  readonly correctIds: readonly string[];
}

export interface PlayerProfile {
  readonly version: 1;
  readonly xp: number;
  readonly bestStreak: number;
  readonly totalAnswered: number;
  readonly totalCorrect: number;
  readonly totalMistakesMastered: number;
  readonly onlyFirstMidtermFilter: boolean;
  readonly units: Readonly<Record<UnitId, UnitProgress>>;
  readonly mistakeDeck: Readonly<Record<string, MistakeEntry>>;
}

export function isUnitId(value: unknown): value is UnitId {
  return typeof value === 'string' && (UNIT_IDS as readonly string[]).includes(value);
}
