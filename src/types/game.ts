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

export type QuestionType = 'multiple-choice' | 'true-false' | 'case-study' | 'order-sequence' | 'diagram-complete';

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

export interface DiagramNode {
  readonly label: string;
  readonly detail?: string;
  /** Exactamente un nodo del esquema tiene `isMissing: true`. */
  readonly isMissing?: boolean;
  /** Qué parte falta completar en ese nodo: el nombre del elemento ('label') o su definición ('detail'). Por defecto 'label'. */
  readonly missingTarget?: 'label' | 'detail';
}

/** Esquema gráfico conceptual (mapa/cuadro sinóptico) con un elemento o definición faltante. */
export interface DiagramCompleteQuestion extends QuestionBase {
  readonly type: 'diagram-complete';
  readonly diagramTitle: string;
  readonly rootLabel: string;
  readonly rootSubtitle?: string;
  readonly relationLabel?: string;
  readonly nodes: readonly DiagramNode[];
  readonly options: readonly [string, string, string, string];
  readonly correctIndex: OptionIndex;
}

export type Question =
  | MultipleChoiceQuestion
  | TrueFalseQuestion
  | CaseStudyQuestion
  | OrderSequenceQuestion
  | DiagramCompleteQuestion;

export interface ChalkboardColumn {
  readonly title: string;
  readonly bullets: readonly string[];
}

export interface ProfessorQuestion {
  readonly question: string;
  readonly answer: string;
}

/** Guión del examen oral: qué decir en cada columna del pizarrón. */
export interface OralColumnScript {
  readonly column: string;
  readonly speech: string;
}

/** Rama de un cuadro sinóptico (llave `{`); admite ramas anidadas. */
export interface SynopticBranch {
  readonly label: string;
  readonly detail?: string;
  readonly example?: string;
  readonly children?: readonly SynopticBranch[];
}

export interface SynopticChart {
  readonly title: string;
  readonly rootLabel: string;
  readonly rootDetail?: string;
  readonly branches: readonly SynopticBranch[];
}

/** Tabla comparativa: cada fila tiene tantas celdas como encabezados. */
export interface ComparisonTable {
  readonly title: string;
  readonly headers: readonly string[];
  readonly rows: readonly (readonly string[])[];
}

/** Nodo de nivel 2 del mapa conceptual de una unidad. */
export interface ConceptMapChild {
  readonly label: string;
  readonly detail?: string;
}

/** Nodo de nivel 1: `relation` es la etiqueta de la flecha que lo une con sus hijos. */
export interface ConceptMapBranch {
  readonly relation?: string;
  readonly label: string;
  readonly detail?: string;
  readonly children: readonly ConceptMapChild[];
}

/** Mapa conceptual de 3 niveles del Plan de Estudio (raíz → nivel 1 → nivel 2). */
export interface UnitConceptMap {
  readonly caption: string;
  readonly rootLabel: string;
  readonly rootDetail?: string;
  /** Etiqueta de la flecha que une la raíz con los nodos de nivel 1 (p. ej. «se apoya en»). */
  readonly rootRelation?: string;
  readonly branches: readonly ConceptMapBranch[];
}

export interface PyramidLevel {
  readonly title: string;
  readonly detail: string;
}

export interface LawProcessStep {
  readonly title: string;
  readonly detail: string;
}

export interface ProcurementStep {
  readonly title: string;
  readonly detail: string;
  /** Plazo, porcentaje u obligatoriedad del paso (p. ej. «10% en 5 días»). */
  readonly badge?: string;
}

export const PROCUREMENT_PHASE_NAMES = ['Preparatoria', 'Selección', 'Adjudicación', 'Ejecución'] as const;
export type ProcurementPhaseName = (typeof PROCUREMENT_PHASE_NAMES)[number];

export interface ProcurementPhase {
  readonly name: ProcurementPhaseName;
  readonly steps: readonly ProcurementStep[];
}

/** Ejemplo práctico resuelto: «Situación → Cómo se resuelve». */
export interface SolvedExample {
  readonly title: string;
  readonly situation: string;
  readonly solution: string;
}

export interface LawPyramid {
  readonly levels: readonly PyramidLevel[];
  readonly note: string;
}

export interface LawProcess {
  readonly steps: readonly LawProcessStep[];
  readonly note: string;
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
  /** Resumen de cátedra: obligatorio y no vacío en las 8 unidades (lo exige el validador). */
  readonly oralScript: readonly OralColumnScript[];
  readonly keyPhrases: readonly string[];
  readonly synopticCharts: readonly SynopticChart[];
  readonly comparisonTables: readonly ComparisonTable[];
  readonly classNotes: readonly string[];
  /** Etapa 6 — Plan de Estudio: obligatorios en las 8 unidades. */
  readonly conceptMap: UnitConceptMap;
  readonly solvedExamples: readonly SolvedExample[];
  /** Específicos de unidad: el validador exige pirámide y flujo de ley en U1 y la línea de tiempo en U5. */
  readonly lawPyramid?: LawPyramid;
  readonly lawProcess?: LawProcess;
  readonly procurementTimeline?: readonly ProcurementPhase[];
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
  | 'mistake-review'
  | 'conceptual-oral';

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
