import { describe, expect, it } from 'vitest';
import { UNIT_IDS, type PlayerProfile, type Question, type UnitId } from '../../types/game';
import { recordQuestionOutcome } from '../mistakeDeck';
import {
  CONCEPTUAL_ORAL_SIZE,
  FINAL_SIM_SIZE,
  FIRST_MIDTERM_SIM_SIZE,
  MISTAKE_REVIEW_SIZE,
  UNIT_CAMPAIGN_SIZE,
  buildSessionQuestions,
  conceptualTier,
  prepareQuestion,
  selectSessionQuestions,
  toCanonicalIndex,
} from '../sessionBuilder';
import { createInitialProfile } from '../storage';
import { buildBank, csQuestion, dcQuestion, mcQuestion, osQuestion, seededRng, tfQuestion } from './fixtures';

function countByUnit(questions: readonly Question[]): Partial<Record<UnitId, number>> {
  const counts: Partial<Record<UnitId, number>> = {};
  for (const q of questions) counts[q.unitId] = (counts[q.unitId] ?? 0) + 1;
  return counts;
}

function ids(questions: readonly Question[]): string[] {
  return questions.map((q) => q.id);
}

function withFailures(profile: PlayerProfile, questions: readonly Question[], times = 1): PlayerProfile {
  let p = profile;
  for (const q of questions) {
    for (let i = 0; i < times; i++) p = recordQuestionOutcome(p, q, false, 'unit-campaign', 100).profile;
  }
  return p;
}

const bank = buildBank(12, 5, UNIT_IDS); // 12 por unidad, 5 marcadas ★ por unidad

describe('unit-campaign', () => {
  it('máximo 10 preguntas, todas de la unidad, sin repetidos', () => {
    const result = selectSessionQuestions(bank, createInitialProfile(), { mode: 'unit-campaign', unitId: 'U3' }, seededRng(1));
    expect(result).toHaveLength(UNIT_CAMPAIGN_SIZE);
    expect(result.every((q) => q.unitId === 'U3')).toBe(true);
    expect(new Set(ids(result)).size).toBe(result.length);
  });

  it('prioriza preguntas del mazo y no respondidas sobre las ya respondidas', () => {
    let p = createInitialProfile();
    const u3 = bank.filter((q) => q.unitId === 'U3');
    // Responde correctamente 10 de 12; falla 1 de las respondidas.
    for (const q of u3.slice(0, 10)) p = recordQuestionOutcome(p, q, true, 'unit-campaign', 1).profile;
    p = withFailures(p, [u3[0] as Question]);
    const result = selectSessionQuestions(bank, p, { mode: 'unit-campaign', unitId: 'U3' }, seededRng(7));
    const got = new Set(ids(result));
    expect(got.has('U3-q0')).toBe(true); // en el mazo
    expect(got.has('U3-q10')).toBe(true); // no respondida
    expect(got.has('U3-q11')).toBe(true); // no respondida
  });

  it('filtro ★ Primer Parcial: sólo preguntas isFirstMidterm', () => {
    const result = selectSessionQuestions(
      bank,
      createInitialProfile(),
      { mode: 'unit-campaign', unitId: 'U2', onlyFirstMidterm: true },
      seededRng(3),
    );
    expect(result).toHaveLength(5);
    expect(result.every((q) => q.isFirstMidterm && q.unitId === 'U2')).toBe(true);
  });

  it('usa la preferencia persistida del perfil si no se indica el filtro', () => {
    const p = { ...createInitialProfile(), onlyFirstMidtermFilter: true };
    const result = selectSessionQuestions(bank, p, { mode: 'unit-campaign', unitId: 'U2' }, seededRng(3));
    expect(result.every((q) => q.isFirstMidterm)).toBe(true);
  });

  it('si la unidad no tiene preguntas ★, el filtro no deja la sesión vacía', () => {
    const noStars = buildBank(4, 0, ['U7']);
    const result = selectSessionQuestions(
      noStars,
      createInitialProfile(),
      { mode: 'unit-campaign', unitId: 'U7', onlyFirstMidterm: true },
      seededRng(3),
    );
    expect(result).toHaveLength(4);
  });

  it('unidad sin preguntas => sesión vacía', () => {
    const result = selectSessionQuestions(buildBank(3, 1, ['U1']), createInitialProfile(), { mode: 'unit-campaign', unitId: 'U8' });
    expect(result).toEqual([]);
  });
});

describe('unit-full', () => {
  it('todas las preguntas de la unidad, mezcladas', () => {
    const result = selectSessionQuestions(bank, createInitialProfile(), { mode: 'unit-full', unitId: 'U5' }, seededRng(11));
    expect(result).toHaveLength(12);
    expect(ids(result).sort()).toEqual(ids(bank.filter((q) => q.unitId === 'U5')).sort());
  });

  it('respeta el filtro ★', () => {
    const result = selectSessionQuestions(
      bank,
      createInitialProfile(),
      { mode: 'unit-full', unitId: 'U5', onlyFirstMidterm: true },
      seededRng(11),
    );
    expect(result).toHaveLength(5);
    expect(result.every((q) => q.isFirstMidterm)).toBe(true);
  });

  it('es determinista con la misma semilla y no muta el banco', () => {
    const snapshot = ids(bank);
    const a = selectSessionQuestions(bank, createInitialProfile(), { mode: 'unit-full', unitId: 'U1' }, seededRng(42));
    const b = selectSessionQuestions(bank, createInitialProfile(), { mode: 'unit-full', unitId: 'U1' }, seededRng(42));
    expect(ids(a)).toEqual(ids(b));
    expect(ids(bank)).toEqual(snapshot);
  });
});

describe('first-midterm-sim', () => {
  it('15 preguntas ★, 3 por unidad U1..U5', () => {
    const result = selectSessionQuestions(bank, createInitialProfile(), { mode: 'first-midterm-sim' }, seededRng(5));
    expect(result).toHaveLength(FIRST_MIDTERM_SIM_SIZE);
    expect(result.every((q) => q.isFirstMidterm)).toBe(true);
    expect(countByUnit(result)).toEqual({ U1: 3, U2: 3, U3: 3, U4: 3, U5: 3 });
  });

  it('ignora preguntas ★ de U6..U8 y no marcadas', () => {
    const result = selectSessionQuestions(bank, createInitialProfile(), { mode: 'first-midterm-sim' }, seededRng(9));
    expect(result.some((q) => ['U6', 'U7', 'U8'].includes(q.unitId))).toBe(false);
  });

  it('completa con otras unidades si una no alcanza', () => {
    const sparse = [
      ...buildBank(6, 6, ['U1', 'U2', 'U3', 'U4']),
      ...buildBank(1, 1, ['U5']),
    ];
    const result = selectSessionQuestions(sparse, createInitialProfile(), { mode: 'first-midterm-sim' }, seededRng(2));
    expect(result).toHaveLength(15);
    expect(countByUnit(result).U5).toBe(1);
    expect(new Set(ids(result)).size).toBe(15);
  });

  it('con pocas preguntas devuelve todas las disponibles sin repetir', () => {
    const tiny = buildBank(1, 1, ['U1', 'U2']);
    const result = selectSessionQuestions(tiny, createInitialProfile(), { mode: 'first-midterm-sim' }, seededRng(2));
    expect(ids(result).sort()).toEqual(['U1-q0', 'U2-q0']);
  });
});

describe('final-sim', () => {
  it('16 preguntas, 2 por cada unidad U1..U8', () => {
    const result = selectSessionQuestions(bank, createInitialProfile(), { mode: 'final-sim' }, seededRng(8));
    expect(result).toHaveLength(FINAL_SIM_SIZE);
    expect(countByUnit(result)).toEqual({ U1: 2, U2: 2, U3: 2, U4: 2, U5: 2, U6: 2, U7: 2, U8: 2 });
  });

  it('no aplica el filtro ★ (cubre todo el programa)', () => {
    const p = { ...createInitialProfile(), onlyFirstMidtermFilter: true };
    const result = selectSessionQuestions(bank, p, { mode: 'final-sim' }, seededRng(8));
    expect(countByUnit(result).U8).toBe(2);
  });
});

describe('mistake-review', () => {
  it('sólo preguntas del mazo, priorizando mayor failCount y menor racha de repaso', () => {
    const [a, b, c] = [bank[0], bank[13], bank[26]] as [Question, Question, Question];
    let p = createInitialProfile();
    p = withFailures(p, [a], 1);
    p = withFailures(p, [b], 3);
    p = withFailures(p, [c], 3);
    p = recordQuestionOutcome(p, c, true, 'mistake-review', 200).profile; // c: 3 fallos, 1/2
    const result = selectSessionQuestions(bank, p, { mode: 'mistake-review' }, seededRng(1));
    expect(ids(result)).toEqual([b.id, c.id, a.id]);
  });

  it('máximo 12 preguntas', () => {
    const p = withFailures(createInitialProfile(), bank.slice(0, 30));
    const result = selectSessionQuestions(bank, p, { mode: 'mistake-review' });
    expect(result).toHaveLength(MISTAKE_REVIEW_SIZE);
  });

  it('filtrable por unidad y por ★ Primer Parcial', () => {
    const p = withFailures(createInitialProfile(), bank);
    const byUnit = selectSessionQuestions(bank, p, { mode: 'mistake-review', unitId: 'U6' });
    expect(byUnit.every((q) => q.unitId === 'U6')).toBe(true);
    expect(byUnit).toHaveLength(12);

    const starred = selectSessionQuestions(bank, p, { mode: 'mistake-review', unitId: 'U6', onlyFirstMidterm: true });
    expect(starred).toHaveLength(5);
    expect(starred.every((q) => q.isFirstMidterm)).toBe(true);
  });

  it('ignora entradas del mazo cuya pregunta ya no existe en el banco', () => {
    const ghost = mcQuestion({ id: 'ghost', unitId: 'U1' });
    const p = withFailures(createInitialProfile(), [ghost, bank[0] as Question]);
    const result = selectSessionQuestions(bank, p, { mode: 'mistake-review' });
    expect(ids(result)).toEqual([bank[0]?.id]);
  });

  it('mazo vacío => sesión vacía', () => {
    expect(selectSessionQuestions(bank, createInitialProfile(), { mode: 'mistake-review' })).toEqual([]);
  });
});

describe('conceptual-oral', () => {
  /** Por unidad: 2 esquemas, 6 MC conceptuales, 4 MC no conceptuales, 2 secuencias y 4 casos (★ en las 10 primeras). */
  function conceptualBank(units: readonly UnitId[]): Question[] {
    const result: Question[] = [];
    for (const unitId of units) {
      const mk = (i: number) => ({ id: `${unitId}-c${i}`, unitId, isFirstMidterm: i < 10 });
      let i = 0;
      for (let k = 0; k < 2; k++) result.push(dcQuestion(mk(i++)));
      for (let k = 0; k < 6; k++) result.push({ ...mcQuestion(mk(i++)), topic: 'Elementos del acto jurídico' });
      for (let k = 0; k < 4; k++) result.push({ ...mcQuestion(mk(i++)), topic: 'Plazos de la obra', prompt: '¿Cuántos días?' });
      for (let k = 0; k < 2; k++) result.push(osQuestion(mk(i++)));
      for (let k = 0; k < 4; k++) result.push(csQuestion(mk(i++)));
    }
    return result;
  }
  const cBank = conceptualBank(UNIT_IDS);

  it('conceptualTier: esquema < MC/VF conceptual < MC/VF común < secuencia < caso', () => {
    expect(conceptualTier(dcQuestion())).toBe(0);
    expect(conceptualTier({ ...mcQuestion(), topic: 'Clasificación de las cosas' })).toBe(1);
    expect(conceptualTier({ ...tfQuestion(), topic: 'Plazos', statement: 'La definición de dolo exige intención.' })).toBe(1);
    expect(conceptualTier({ ...mcQuestion(), topic: 'Plazos de la obra', prompt: '¿Cuántos días?' })).toBe(2);
    expect(conceptualTier(osQuestion())).toBe(3);
    expect(conceptualTier(csQuestion())).toBe(4);
  });

  it('por unidad: 14 preguntas de la unidad, todos los esquemas y conceptuales antes que casos', () => {
    const result = selectSessionQuestions(cBank, createInitialProfile(), { mode: 'conceptual-oral', unitId: 'U4', onlyFirstMidterm: false }, seededRng(3));
    expect(result).toHaveLength(CONCEPTUAL_ORAL_SIZE);
    expect(result.every((q) => q.unitId === 'U4')).toBe(true);
    expect(new Set(ids(result)).size).toBe(result.length);
    expect(result.filter((q) => q.type === 'diagram-complete')).toHaveLength(2);
    // 2 esquemas + 10 MC + 2 secuencias = 14: los casos prácticos quedan afuera.
    expect(result.some((q) => q.type === 'case-study')).toBe(false);
  });

  it('por unidad con filtro ★: sólo preguntas marcadas', () => {
    const result = selectSessionQuestions(cBank, createInitialProfile(), { mode: 'conceptual-oral', unitId: 'U2', onlyFirstMidterm: true }, seededRng(4));
    expect(result).toHaveLength(10);
    expect(result.every((q) => q.isFirstMidterm && q.unitId === 'U2')).toBe(true);
  });

  it('si la unidad no alcanza con conceptuales, completa con casos prácticos al final de la prioridad', () => {
    const small = cBank.filter((q) => q.unitId === 'U1' && q.type !== 'multiple-choice');
    const result = selectSessionQuestions(small, createInitialProfile(), { mode: 'conceptual-oral', unitId: 'U1', onlyFirstMidterm: false }, seededRng(1));
    expect(result).toHaveLength(small.length);
  });

  it('por unidad con muchos conceptuales: entran todos los esquemas y el resto son MC/VF conceptuales', () => {
    const rich = [
      ...Array.from({ length: 5 }, (_, i) => dcQuestion({ id: `d${i}`, unitId: 'U1' })),
      ...Array.from({ length: 15 }, (_, i) => ({ ...mcQuestion({ id: `m${i}`, unitId: 'U1' }), topic: 'Elementos del acto jurídico' })),
      ...Array.from({ length: 4 }, (_, i) => csQuestion({ id: `k${i}`, unitId: 'U1' })),
    ];
    for (const seed of [1, 2, 3, 4]) {
      const result = selectSessionQuestions(rich, createInitialProfile(), { mode: 'conceptual-oral', unitId: 'U1', onlyFirstMidterm: false }, seededRng(seed));
      expect(result).toHaveLength(CONCEPTUAL_ORAL_SIZE);
      expect(result.filter((q) => q.type === 'diagram-complete')).toHaveLength(5);
      expect(result.filter((q) => q.type === 'multiple-choice')).toHaveLength(9);
    }
  });

  it('global con ≥ 4 esquemas por unidad: mezcla esquemas y MC/VF conceptuales, sin casos', () => {
    const rich = UNIT_IDS.flatMap((unitId) => [
      ...Array.from({ length: 4 }, (_, i) => dcQuestion({ id: `${unitId}-d${i}`, unitId })),
      { ...mcQuestion({ id: `${unitId}-m`, unitId }), topic: 'Clasificación de las cosas' },
      { ...tfQuestion({ id: `${unitId}-t`, unitId }), topic: 'Concepto de dolo' },
      csQuestion({ id: `${unitId}-k`, unitId }),
    ]);
    const result = selectSessionQuestions(rich, createInitialProfile(), { mode: 'conceptual-oral' }, seededRng(6));
    expect(result).toHaveLength(CONCEPTUAL_ORAL_SIZE);
    expect(result.filter((q) => q.type === 'diagram-complete')).toHaveLength(8);
    expect(result.filter((q) => q.type === 'multiple-choice' || q.type === 'true-false')).toHaveLength(6);
  });

  it('global: reparte en forma equilibrada entre U1..U8 y alterna esquemas con conceptuales', () => {
    for (const seed of [1, 2, 3, 4]) {
      const result = selectSessionQuestions(cBank, createInitialProfile(), { mode: 'conceptual-oral', onlyFirstMidterm: false }, seededRng(seed));
      expect(result).toHaveLength(CONCEPTUAL_ORAL_SIZE);
      const counts = Object.values(countByUnit(result));
      expect(counts).toHaveLength(8);
      expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(1);
      // 1.ª ronda: un esquema por unidad (8); 2.ª ronda: conceptuales (6).
      expect(result.filter((q) => q.type === 'diagram-complete')).toHaveLength(8);
      expect(result.filter((q) => conceptualTier(q) === 1)).toHaveLength(6);
    }
  });

  it('global con filtro ★: sólo U1..U5 y preguntas marcadas', () => {
    const result = selectSessionQuestions(cBank, createInitialProfile(), { mode: 'conceptual-oral', onlyFirstMidterm: true }, seededRng(8));
    expect(result).toHaveLength(CONCEPTUAL_ORAL_SIZE);
    expect(Object.keys(countByUnit(result)).sort()).toEqual(['U1', 'U2', 'U3', 'U4', 'U5']);
    expect(result.every((q) => q.isFirstMidterm)).toBe(true);
  });

  it('sin onlyFirstMidterm explícito usa el filtro del perfil', () => {
    const profile = { ...createInitialProfile(), onlyFirstMidtermFilter: true };
    const result = selectSessionQuestions(cBank, profile, { mode: 'conceptual-oral' }, seededRng(2));
    expect(result.every((q) => ['U1', 'U2', 'U3', 'U4', 'U5'].includes(q.unitId))).toBe(true);
  });
});

describe('prepareQuestion — diagram-complete', () => {
  it('baraja las 4 opciones sin mutar la pregunta y la correcta no queda siempre en el mismo lugar', () => {
    const q = dcQuestion();
    const positions = new Set<number>();
    for (let seed = 1; seed <= 30; seed++) {
      const prepared = prepareQuestion(q, seededRng(seed));
      expect([...prepared.displayOrder].sort()).toEqual([0, 1, 2, 3]);
      expect(prepared.question).toBe(q);
      positions.add(prepared.displayOrder.indexOf(q.correctIndex));
    }
    expect(positions.size).toBeGreaterThan(1);
    expect(q.options).toEqual(['Nación', 'Orden público', 'Gobierno', 'Doctrina']);
  });
});

describe('banco con ids duplicados', () => {
  it('no repite preguntas', () => {
    const dup = [...bank.filter((q) => q.unitId === 'U1'), ...bank.filter((q) => q.unitId === 'U1')];
    const result = selectSessionQuestions(dup, createInitialProfile(), { mode: 'unit-full', unitId: 'U1' });
    expect(result).toHaveLength(12);
  });
});

describe('prepareQuestion / buildSessionQuestions', () => {
  it('displayOrder es una permutación válida para cada variante', () => {
    const rng = seededRng(4);
    expect([...prepareQuestion(mcQuestion(), rng).displayOrder].sort()).toEqual([0, 1, 2, 3]);
    expect([...prepareQuestion(tfQuestion(), rng).displayOrder].sort()).toEqual([0, 1, 2]);
    expect([...prepareQuestion(dcQuestion(), rng).displayOrder].sort()).toEqual([0, 1, 2, 3]);
  });

  it('order-sequence nunca se presenta resuelto', () => {
    const q = osQuestion({}, ['A', 'B', 'C']);
    for (let seed = 0; seed < 200; seed++) {
      const { displayOrder } = prepareQuestion(q, seededRng(seed));
      expect(displayOrder).not.toEqual([0, 1, 2]);
      expect([...displayOrder].sort()).toEqual([0, 1, 2]);
    }
  });

  it('toCanonicalIndex traduce la posición mostrada a la opción del banco', () => {
    const q = mcQuestion();
    const prepared = prepareQuestion(q, seededRng(10));
    const displayedCorrect = prepared.displayOrder.indexOf(q.correctIndex);
    expect(toCanonicalIndex(prepared, displayedCorrect)).toBe(q.correctIndex);
    expect(toCanonicalIndex(prepared, 99)).toBeUndefined();
  });

  it('buildSessionQuestions envuelve la selección sin mutar las preguntas', () => {
    const q = mcQuestion({ id: 'solo', unitId: 'U1' });
    const frozen = Object.freeze({ ...q, options: Object.freeze([...q.options]) as typeof q.options });
    const result = buildSessionQuestions([frozen], createInitialProfile(), { mode: 'unit-full', unitId: 'U1' }, seededRng(1));
    expect(result).toHaveLength(1);
    expect(result[0]?.question).toBe(frozen);
  });
});
