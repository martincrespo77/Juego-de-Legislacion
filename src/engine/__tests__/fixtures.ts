import type {
  CaseStudyQuestion,
  DiagramCompleteQuestion,
  Difficulty,
  MultipleChoiceQuestion,
  OrderSequenceQuestion,
  Question,
  TrueFalseQuestion,
  UnitId,
} from '../../types/game';
import type { Rng } from '../random';

/** PRNG determinista (mulberry32) para tests reproducibles. */
export function seededRng(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface BaseOverrides {
  id?: string;
  unitId?: UnitId;
  isFirstMidterm?: boolean;
  difficulty?: Difficulty;
}

function base(o: BaseOverrides) {
  return {
    id: o.id ?? 'q-1',
    unitId: o.unitId ?? 'U1',
    isFirstMidterm: o.isFirstMidterm ?? true,
    topic: 'Fuentes del derecho',
    difficulty: o.difficulty ?? 1,
    prompt: 'Consigna',
    explanation: 'Explicación',
    legalRef: 'CCyC art. 1',
  } as const;
}

export function mcQuestion(o: BaseOverrides = {}): MultipleChoiceQuestion {
  return { ...base(o), type: 'multiple-choice', options: ['A', 'B', 'C', 'D'], correctIndex: 2 };
}

export function tfQuestion(o: BaseOverrides = {}): TrueFalseQuestion {
  return {
    ...base(o),
    type: 'true-false',
    statement: 'La Constitución Nacional es la norma de mayor jerarquía.',
    isTrue: true,
    justifications: ['Art. 31 CN', 'Art. 75 inc. 22 CN', 'CCyC art. 1'],
    correctJustificationIndex: 0,
  };
}

export function csQuestion(o: BaseOverrides = {}): CaseStudyQuestion {
  return {
    ...base(o),
    type: 'case-study',
    scenario: 'La obra presenta un vicio oculto.',
    role: 'Director de Obra',
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 1,
  };
}

export function osQuestion(o: BaseOverrides = {}, items?: readonly string[]): OrderSequenceQuestion {
  return {
    ...base(o),
    type: 'order-sequence',
    sequenceLabel: 'De mayor a menor jerarquía normativa',
    items: items ?? ['Constitución Nacional', 'Tratados internacionales', 'Leyes nacionales', 'Decretos'],
  };
}

export function dcQuestion(o: BaseOverrides = {}): DiagramCompleteQuestion {
  return {
    ...base(o),
    topic: 'Elementos del Estado',
    type: 'diagram-complete',
    diagramTitle: 'Elementos del Estado',
    rootLabel: 'Estado',
    relationLabel: 'se compone de',
    nodes: [{ label: 'Población' }, { label: 'Territorio' }, { label: 'Poder' }, { label: 'Gobierno', isMissing: true }],
    options: ['Nación', 'Orden público', 'Gobierno', 'Doctrina'],
    correctIndex: 2,
  };
}

/**
 * Banco sintético: `perUnit` preguntas por unidad; las primeras `firstMidtermPerUnit`
 * de cada unidad están marcadas como ★ Primer Parcial.
 */
export function buildBank(perUnit: number, firstMidtermPerUnit: number, units: readonly UnitId[]): Question[] {
  const bank: Question[] = [];
  for (const unitId of units) {
    for (let i = 0; i < perUnit; i++) {
      bank.push(mcQuestion({ id: `${unitId}-q${i}`, unitId, isFirstMidterm: i < firstMidtermPerUnit }));
    }
  }
  return bank;
}
