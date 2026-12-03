import { describe, expect, it } from 'vitest';
import { seededRng } from '../../engine/__tests__/fixtures';
import { evaluateAnswer, type UserAnswer } from '../../engine/evaluator';
import { recordQuestionOutcome } from '../../engine/mistakeDeck';
import {
  CONCEPTUAL_ORAL_SIZE,
  FINAL_SIM_PER_UNIT,
  FINAL_SIM_SIZE,
  FIRST_MIDTERM_PER_UNIT,
  FIRST_MIDTERM_SIM_SIZE,
  MISTAKE_REVIEW_SIZE,
  UNIT_CAMPAIGN_SIZE,
  buildSessionQuestions,
  conceptualTier,
  selectSessionQuestions,
} from '../../engine/sessionBuilder';
import { createInitialProfile, isSafeId } from '../../engine/storage';
import {
  FIRST_MIDTERM_UNIT_IDS,
  UNIT_IDS,
  type DiagramCompleteQuestion,
  type MultipleChoiceQuestion,
  type Question,
  type TrueFalseQuestion,
  type UnitId,
} from '../../types/game';
import {
  ALL_QUESTIONS,
  BANK_RULES,
  CHALKBOARD_TECHNIQUE,
  CHALKBOARD_TITLES,
  COURSE_THREAD,
  GENERAL_MAP_NODES,
  GLOSSARY_ITEMS,
  QUESTIONS_BY_ID,
  QUESTIONS_BY_UNIT,
  UNITS_BY_ID,
  UNITS_METADATA,
  validateContentBank,
  type ContentBank,
} from '..';

const REAL_BANK: ContentBank = { units: UNITS_METADATA, questions: ALL_QUESTIONS, glossary: GLOSSARY_ITEMS };
const SECOND_HALF_UNIT_IDS: readonly UnitId[] = ['U6', 'U7', 'U8'];

function isFirstMidtermUnit(unitId: UnitId): boolean {
  return (FIRST_MIDTERM_UNIT_IDS as readonly UnitId[]).includes(unitId);
}

function ofType<T extends Question['type']>(questions: readonly Question[], type: T): Extract<Question, { type: T }>[] {
  return questions.filter((q): q is Extract<Question, { type: T }> => q.type === type);
}

function shareOf(count: number, total: number): number {
  return count / total;
}

/** Respuesta canónicamente correcta de una pregunta del banco. */
function correctAnswerFor(q: Question): UserAnswer {
  switch (q.type) {
    case 'multiple-choice':
      return { type: 'multiple-choice', selectedIndex: q.correctIndex };
    case 'case-study':
      return { type: 'case-study', selectedIndex: q.correctIndex };
    case 'diagram-complete':
      return { type: 'diagram-complete', selectedIndex: q.correctIndex };
    case 'true-false':
      return { type: 'true-false', answeredTrue: q.isTrue, justificationIndex: q.correctJustificationIndex };
    case 'order-sequence':
      return { type: 'order-sequence', orderedItems: q.items };
  }
}

function errorsOf(bank: ContentBank): readonly string[] {
  return validateContentBank(bank).errors;
}

function replaceQuestion(target: Question, replacement: Question): ContentBank {
  return { ...REAL_BANK, questions: ALL_QUESTIONS.map((q) => (q === target ? replacement : q)) };
}

const firstMc = ofType(ALL_QUESTIONS, 'multiple-choice')[0]!;
const firstTf = ofType(ALL_QUESTIONS, 'true-false')[0]!;
const firstOs = ofType(ALL_QUESTIONS, 'order-sequence')[0]!;

describe('validateContentBank sobre el banco real', () => {
  it('no reporta ninguna violación', () => {
    const report = validateContentBank(REAL_BANK);
    expect(report.errors).toEqual([]);
    expect(report.valid).toBe(true);
  });
});

describe('1. Ids seguros y únicos', () => {
  it('todos los ids de preguntas y glosario cumplen isSafeId', () => {
    const unsafe = [...ALL_QUESTIONS.map((q) => q.id), ...GLOSSARY_ITEMS.map((g) => g.id)].filter((id) => !isSafeId(id));
    expect(unsafe).toEqual([]);
  });

  it('todos los ids son únicos entre preguntas y glosario', () => {
    const ids = [...ALL_QUESTIONS.map((q) => q.id), ...GLOSSARY_ITEMS.map((g) => g.id)];
    expect(new Set(ids).size).toBe(ids.length);
    expect(QUESTIONS_BY_ID.size).toBe(ALL_QUESTIONS.length);
  });

  it('cada pregunta está registrada en su propia unidad', () => {
    for (const unitId of UNIT_IDS) {
      for (const q of QUESTIONS_BY_UNIT[unitId]) expect(q.unitId).toBe(unitId);
    }
    expect(ALL_QUESTIONS.length).toBe(UNIT_IDS.reduce((sum, id) => sum + QUESTIONS_BY_UNIT[id].length, 0));
  });

  it('el validador detecta ids duplicados e inseguros', () => {
    expect(errorsOf({ ...REAL_BANK, questions: [...ALL_QUESTIONS, firstMc] })).toContain(`Id duplicado: ${firstMc.id}`);
    expect(errorsOf(replaceQuestion(firstMc, { ...firstMc, id: '__proto__' }))).toContain('Pregunta __proto__: id inválido para isSafeId');
    expect(errorsOf(replaceQuestion(firstMc, { ...firstMc, id: 'con espacio' }))).toContain('Pregunta con espacio: id inválido para isSafeId');
  });
});

describe('2. Metadatos de las 8 unidades', () => {
  it('existen U1..U8 en orden, con rama y marca de parcial correctas', () => {
    expect(UNITS_METADATA.map((u) => u.id)).toEqual([...UNIT_IDS]);
    expect(UNITS_METADATA.map((u) => u.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(UNITS_METADATA.map((u) => u.branch)).toEqual(['base', 'privado', 'privado', 'privado', 'publico', 'privado', 'privado', 'laboral']);
    for (const unit of UNITS_METADATA) {
      expect(unit.isFirstMidtermUnit).toBe(isFirstMidtermUnit(unit.id));
      expect(UNITS_BY_ID[unit.id]).toBe(unit);
    }
  });

  it('pizarrón de 3 columnas exactas no vacías, 5–7 keyPoints y ≥ 5 preguntas del profesor', () => {
    for (const unit of UNITS_METADATA) {
      expect(unit.chalkboard.map((c) => c.title)).toEqual([...CHALKBOARD_TITLES]);
      for (const column of unit.chalkboard) {
        expect(column.bullets.length).toBeGreaterThan(0);
        for (const bullet of column.bullets) expect(bullet.trim()).not.toBe('');
      }
      expect(unit.keyPoints.length).toBeGreaterThanOrEqual(5);
      expect(unit.keyPoints.length).toBeLessThanOrEqual(7);
      expect(unit.professorQuestions.length).toBeGreaterThanOrEqual(5);
      for (const pq of unit.professorQuestions) {
        expect(pq.question.trim()).not.toBe('');
        expect(pq.answer.trim()).not.toBe('');
      }
      expect(unit.summary.trim().length).toBeGreaterThan(40);
    }
  });

  it('el validador detecta unidades fuera de orden, rama incorrecta y pizarrón mal titulado', () => {
    const swapped = [UNITS_METADATA[1]!, UNITS_METADATA[0]!, ...UNITS_METADATA.slice(2)];
    expect(errorsOf({ ...REAL_BANK, units: swapped })).toContain('Unidad U1: fuera de orden (se encontró U2)');

    const u1 = UNITS_METADATA[0]!;
    const badBranch = [{ ...u1, branch: 'privado' as const }, ...UNITS_METADATA.slice(1)];
    expect(errorsOf({ ...REAL_BANK, units: badBranch })).toContain('Unidad U1: branch debe ser base');

    const [c1, c2, c3] = u1.chalkboard;
    const badBoard = [{ ...u1, chalkboard: [c1, { ...c2, title: 'Clasificación' }, c3] as const }, ...UNITS_METADATA.slice(1)];
    expect(errorsOf({ ...REAL_BANK, units: badBoard })).toContain('Unidad U1: la columna 2 debe titularse «2. Clasificación»');

    const fewQuestions = [{ ...u1, professorQuestions: u1.professorQuestions.slice(0, 4) }, ...UNITS_METADATA.slice(1)];
    expect(errorsOf({ ...REAL_BANK, units: fewQuestions })).toContain('Unidad U1: necesita al menos 5 preguntas del profesor');
  });
});

describe('3. Volumen y variedad por unidad', () => {
  it(`total ≥ ${BANK_RULES.minTotalQuestions} preguntas`, () => {
    expect(BANK_RULES.minTotalQuestions).toBe(240);
    expect(ALL_QUESTIONS.length).toBeGreaterThanOrEqual(245);
  });

  it.each(UNIT_IDS)('%s cumple el mínimo de preguntas y de cada variante', (unitId) => {
    const questions = QUESTIONS_BY_UNIT[unitId];
    const minimum = ['U2', 'U3', 'U5'].includes(unitId) ? 30 : 27;
    expect(questions.length).toBeGreaterThanOrEqual(minimum);
    expect(questions.length).toBeGreaterThanOrEqual(28);
    expect(ofType(questions, 'multiple-choice').length).toBeGreaterThanOrEqual(7);
    expect(ofType(questions, 'true-false').length).toBeGreaterThanOrEqual(4);
    expect(ofType(questions, 'case-study').length).toBeGreaterThanOrEqual(3);
    expect(ofType(questions, 'order-sequence').length).toBeGreaterThanOrEqual(2);
    expect(ofType(questions, 'diagram-complete').length).toBeGreaterThanOrEqual(4);
  });

  it.each(UNIT_IDS)('%s combina esquemas de elemento faltante y de definición faltante', (unitId) => {
    const targets = ofType(QUESTIONS_BY_UNIT[unitId], 'diagram-complete').map(
      (q) => q.nodes.find((n) => n.isMissing === true)?.missingTarget ?? 'label',
    );
    expect(targets).toContain('label');
    expect(targets).toContain('detail');
  });

  it('cada unidad mezcla afirmaciones verdaderas y falsas', () => {
    for (const unitId of UNIT_IDS) {
      const tf = ofType(QUESTIONS_BY_UNIT[unitId], 'true-false');
      expect(tf.some((q) => q.isTrue)).toBe(true);
      expect(tf.some((q) => !q.isTrue)).toBe(true);
    }
  });

  it('el validador detecta una unidad sin variantes suficientes', () => {
    const withoutU8Sequences = ALL_QUESTIONS.filter((q) => !(q.unitId === 'U8' && q.type === 'order-sequence'));
    expect(errorsOf({ ...REAL_BANK, questions: withoutU8Sequences })).toContain('Unidad U8: 0 preguntas order-sequence; mínimo 2');
    const withoutU3Diagrams = ALL_QUESTIONS.filter((q) => !(q.unitId === 'U3' && q.type === 'diagram-complete'));
    expect(errorsOf({ ...REAL_BANK, questions: withoutU3Diagrams })).toContain('Unidad U3: 0 preguntas diagram-complete; mínimo 4');
  });
});

describe('4. Marcas ★ Primer Parcial', () => {
  it.each(FIRST_MIDTERM_UNIT_IDS)('%s tiene ≥ 12 preguntas ★', (unitId) => {
    expect(QUESTIONS_BY_UNIT[unitId].filter((q) => q.isFirstMidterm).length).toBeGreaterThanOrEqual(12);
  });

  it.each(SECOND_HALF_UNIT_IDS)('%s no tiene preguntas ★', (unitId) => {
    expect(QUESTIONS_BY_UNIT[unitId].filter((q) => q.isFirstMidterm)).toEqual([]);
  });

  it('el validador detecta una pregunta ★ en la segunda mitad', () => {
    const u6 = QUESTIONS_BY_UNIT.U6[0]!;
    expect(errorsOf(replaceQuestion(u6, { ...u6, isFirstMidterm: true }))).toContain('Unidad U6: no puede tener preguntas ★ Primer Parcial');
  });
});

describe('5. Control anti-sesgo', () => {
  const choice = [
    ...ofType(ALL_QUESTIONS, 'multiple-choice'),
    ...ofType(ALL_QUESTIONS, 'case-study'),
    ...ofType(ALL_QUESTIONS, 'diagram-complete'),
  ];
  const trueFalse = ofType(ALL_QUESTIONS, 'true-false');

  it.each([0, 1, 2, 3])('correctIndex %i está entre 15% y 40% del banco', (position) => {
    const s = shareOf(choice.filter((q) => q.correctIndex === position).length, choice.length);
    expect(s).toBeGreaterThanOrEqual(0.15);
    expect(s).toBeLessThanOrEqual(0.4);
  });

  it('verdaderas y falsas representan entre 35% y 65% cada una', () => {
    const s = shareOf(trueFalse.filter((q) => q.isTrue).length, trueFalse.length);
    expect(s).toBeGreaterThanOrEqual(0.35);
    expect(s).toBeLessThanOrEqual(0.65);
    expect(1 - s).toBeGreaterThanOrEqual(0.35);
    expect(1 - s).toBeLessThanOrEqual(0.65);
  });

  it.each([0, 1, 2])('correctJustificationIndex %i está entre 20% y 45%', (position) => {
    const s = shareOf(trueFalse.filter((q) => q.correctJustificationIndex === position).length, trueFalse.length);
    expect(s).toBeGreaterThanOrEqual(0.2);
    expect(s).toBeLessThanOrEqual(0.45);
  });

  it.each(['multiple-choice', 'case-study', 'diagram-complete'] as const)('en %s la correcta no es delatoramente más larga (≤ 1,25×)', (type) => {
    const correct: number[] = [];
    const distractors: number[] = [];
    for (const q of ofType(ALL_QUESTIONS, type)) {
      q.options.forEach((option, i) => (i === q.correctIndex ? correct : distractors).push(option.trim().length));
    }
    const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
    expect(avg(correct) / avg(distractors)).toBeLessThanOrEqual(1.25);
  });

  it('ninguna pregunta tiene opciones, justificaciones o ítems vacíos o repetidos', () => {
    for (const q of ALL_QUESTIONS) {
      const values = q.type === 'true-false' ? q.justifications : q.type === 'order-sequence' ? q.items : q.options;
      for (const v of values) expect(v.trim(), q.id).not.toBe('');
      expect(new Set(values.map((v) => v.trim().toLowerCase())).size, q.id).toBe(values.length);
    }
  });

  it('las secuencias tienen al menos 4 ítems distintos', () => {
    for (const q of ofType(ALL_QUESTIONS, 'order-sequence')) expect(q.items.length, q.id).toBeGreaterThanOrEqual(4);
  });

  it('el validador detecta un banco con todas las correctas en la misma posición', () => {
    const allAtZero = ALL_QUESTIONS.map((q): Question => {
      if (q.type !== 'multiple-choice' && q.type !== 'case-study' && q.type !== 'diagram-complete') return q;
      const correct = q.options[q.correctIndex];
      const rest = q.options.filter((_, i) => i !== q.correctIndex);
      return { ...q, options: [correct, rest[0]!, rest[1]!, rest[2]!] as const, correctIndex: 0 } as Question;
    });
    const errors = errorsOf({ ...REAL_BANK, questions: allAtZero });
    expect(errors.some((e) => e.startsWith('Sesgo: correctIndex 0 representa 100.0%'))).toBe(true);
  });

  it('el validador detecta el sesgo de V/F y de justificaciones', () => {
    const allTrue = ALL_QUESTIONS.map((q): Question => (q.type === 'true-false' ? ({ ...q, isTrue: true } satisfies TrueFalseQuestion) : q));
    expect(errorsOf({ ...REAL_BANK, questions: allTrue }).some((e) => e.startsWith('Sesgo: isTrue=true representa 100.0%'))).toBe(true);

    const allJustTwo = ALL_QUESTIONS.map((q): Question =>
      q.type === 'true-false' ? ({ ...q, correctJustificationIndex: 2 } satisfies TrueFalseQuestion) : q,
    );
    expect(errorsOf({ ...REAL_BANK, questions: allJustTwo }).some((e) => e.startsWith('Sesgo: correctJustificationIndex 2 representa 100.0%'))).toBe(true);
  });

  it('el validador detecta la respuesta correcta delatoramente larga', () => {
    const padded = ALL_QUESTIONS.map((q): Question => {
      if (q.type !== 'multiple-choice') return q;
      const options = q.options.map((o, i) => (i === q.correctIndex ? `${o} ${'(fundamento ampliado) '.repeat(4)}` : o));
      return { ...q, options: [options[0]!, options[1]!, options[2]!, options[3]!] as const } satisfies MultipleChoiceQuestion;
    });
    expect(errorsOf({ ...REAL_BANK, questions: padded }).some((e) => e.startsWith('Sesgo de longitud en multiple-choice'))).toBe(true);
  });

  it('el validador detecta opciones duplicadas y secuencias cortas', () => {
    const [a, , c, d] = firstMc.options;
    const dup = { ...firstMc, options: [a, ` ${a.toUpperCase()} `, c, d] as const };
    expect(errorsOf(replaceQuestion(firstMc, dup))).toContain(`Pregunta ${firstMc.id}: hay opciones duplicadas`);

    const short = { ...firstOs, items: firstOs.items.slice(0, 3) };
    expect(errorsOf(replaceQuestion(firstOs, short))).toContain(`Pregunta ${firstOs.id}: la secuencia necesita al menos 4 ítems`);

    const [j0, j1] = firstTf.justifications;
    const dupJ = { ...firstTf, justifications: [j0, j1, j0] as const };
    expect(errorsOf(replaceQuestion(firstTf, dupJ))).toContain(`Pregunta ${firstTf.id}: hay justificaciones duplicadas`);
  });
});

describe('5 bis. Esquemas conceptuales (diagram-complete)', () => {
  const diagrams = ofType(ALL_QUESTIONS, 'diagram-complete');
  const elementsOfState = QUESTIONS_BY_ID.get('u1-dc-01') as DiagramCompleteQuestion | undefined;

  it('U1 trae el esquema «Elementos del Estado» con Gobierno como nodo faltante', () => {
    expect(elementsOfState?.type).toBe('diagram-complete');
    if (!elementsOfState) return;
    expect(elementsOfState.nodes.map((n) => n.label)).toEqual(['Población', 'Territorio', 'Poder', 'Gobierno']);
    expect(elementsOfState.nodes.filter((n) => n.isMissing)).toHaveLength(1);
    expect(elementsOfState.options[elementsOfState.correctIndex]).toBe('Gobierno');
  });

  it('U2 trae el esquema «Elementos del acto jurídico» con sujeto, objeto, forma y causa', () => {
    const q = QUESTIONS_BY_ID.get('u2-dc-01') as DiagramCompleteQuestion | undefined;
    expect(q?.type).toBe('diagram-complete');
    if (!q) return;
    expect(q.diagramTitle).toMatch(/Elementos del acto jurídico/);
    expect(q.nodes.map((n) => n.label)).toEqual(['Sujeto', 'Objeto', 'Forma', 'Causa']);
    const missing = q.nodes.find((n) => n.isMissing === true);
    expect(q.options[q.correctIndex]).toBe(missing?.label);
  });

  it('U6 trae el esquema «Elementos del derecho real» con el objeto (la cosa) como faltante', () => {
    const q = QUESTIONS_BY_ID.get('u6-dc-01') as DiagramCompleteQuestion | undefined;
    expect(q?.type).toBe('diagram-complete');
    if (!q) return;
    expect(q.diagramTitle).toMatch(/Elementos del derecho real/);
    expect(q.nodes.map((n) => n.label)).toContain('Sujeto');
    expect(q.options[q.correctIndex]).toBe('Objeto: la cosa');
  });

  it('en los esquemas de definición faltante la opción correcta es exactamente la definición oculta', () => {
    for (const q of diagrams) {
      const missing = q.nodes.find((n) => n.isMissing === true);
      if (!missing) continue;
      const expected = (missing.missingTarget ?? 'label') === 'detail' ? missing.detail : missing.label;
      expect(q.options[q.correctIndex], q.id).toBe(expected);
    }
  });

  it('todos los esquemas del banco tienen 3–8 nodos y exactamente 1 faltante', () => {
    expect(diagrams.length).toBeGreaterThan(0);
    for (const q of diagrams) {
      expect(q.nodes.length, q.id).toBeGreaterThanOrEqual(3);
      expect(q.nodes.length, q.id).toBeLessThanOrEqual(8);
      expect(q.nodes.filter((n) => n.isMissing === true), q.id).toHaveLength(1);
    }
  });

  function withDiagram(patch: Partial<DiagramCompleteQuestion>): readonly string[] {
    if (!elementsOfState) throw new Error('falta u1-dc-01');
    return errorsOf(replaceQuestion(elementsOfState, { ...elementsOfState, ...patch }));
  }

  it('el validador detecta título o raíz vacíos', () => {
    expect(withDiagram({ diagramTitle: '  ' })).toContain('Pregunta u1-dc-01: diagramTitle vacío');
    expect(withDiagram({ rootLabel: '' })).toContain('Pregunta u1-dc-01: rootLabel vacío');
  });

  it('el validador exige entre 3 y 8 nodos', () => {
    const nodes = elementsOfState?.nodes ?? [];
    expect(withDiagram({ nodes: nodes.slice(2) })).toContain('Pregunta u1-dc-01: el esquema debe tener entre 3 y 8 nodos');
    const many = [...nodes, ...nodes.slice(0, 3), { label: 'Extra 1' }, { label: 'Extra 2' }].map((n, i) => ({ ...n, isMissing: i === 3 }));
    expect(many.length).toBe(9);
    expect(withDiagram({ nodes: many })).toContain('Pregunta u1-dc-01: el esquema debe tener entre 3 y 8 nodos');
  });

  it('el validador exige exactamente un nodo faltante', () => {
    const nodes = elementsOfState?.nodes ?? [];
    expect(withDiagram({ nodes: nodes.map((n) => ({ ...n, isMissing: false })) })).toContain(
      'Pregunta u1-dc-01: el esquema debe tener exactamente 1 nodo faltante (tiene 0)',
    );
    expect(withDiagram({ nodes: nodes.map((n) => ({ ...n, isMissing: true })) })).toContain(
      'Pregunta u1-dc-01: el esquema debe tener exactamente 1 nodo faltante (tiene 4)',
    );
  });

  it('si falta la definición, el nodo faltante debe mostrar su label', () => {
    const nodes = (elementsOfState?.nodes ?? []).map((n) => (n.isMissing ? { ...n, label: ' ', missingTarget: 'detail' as const } : n));
    expect(withDiagram({ nodes })).toContain('Pregunta u1-dc-01: el nodo faltante (definición) necesita label');
  });

  it('el validador detecta opciones vacías o duplicadas en esquemas', () => {
    if (!elementsOfState) return;
    const [a, b, c] = elementsOfState.options;
    expect(withDiagram({ options: [a, b, c, ` ${a.toUpperCase()}`] })).toContain('Pregunta u1-dc-01: hay opciones duplicadas');
    expect(withDiagram({ options: [a, b, c, ''] })).toContain('Pregunta u1-dc-01: hay opciones vacías');
  });

  it('el validador incluye los esquemas en el control de longitud de la correcta', () => {
    const padded = ALL_QUESTIONS.map((q): Question => {
      if (q.type !== 'diagram-complete') return q;
      const options = q.options.map((o, i) => (i === q.correctIndex ? `${o} ${'(definición ampliada) '.repeat(5)}` : o));
      return { ...q, options: [options[0]!, options[1]!, options[2]!, options[3]!] as const } satisfies DiagramCompleteQuestion;
    });
    expect(errorsOf({ ...REAL_BANK, questions: padded }).some((e) => e.startsWith('Sesgo de longitud en diagram-complete'))).toBe(true);
  });
});

describe('5 ter. Resumen de cátedra (bloques obligatorios en U1–U8)', () => {
  const u1 = UNITS_METADATA[0]!;
  const withU1 = (patch: Partial<typeof u1>) => errorsOf({ ...REAL_BANK, units: [{ ...u1, ...patch }, ...UNITS_METADATA.slice(1)] });

  /** Cantidad mínima de cuadros sinópticos y tablas que trae el HTML de cátedra en cada unidad. */
  const EXPECTED_BLOCKS: Readonly<Record<UnitId, { charts: number; tables: number }>> = {
    U1: { charts: 5, tables: 2 },
    U2: { charts: 7, tables: 3 },
    U3: { charts: 8, tables: 5 },
    U4: { charts: 4, tables: 3 },
    U5: { charts: 7, tables: 3 },
    U6: { charts: 4, tables: 2 },
    U7: { charts: 3, tables: 1 },
    U8: { charts: 3, tables: 1 },
  };

  it.each(UNIT_IDS)('%s trae guión oral, palabras que suman, cuadros, tablas y notas de clase', (unitId) => {
    const unit = UNITS_BY_ID[unitId];
    expect(unit.oralScript.length).toBeGreaterThanOrEqual(4);
    expect(unit.oralScript.at(-1)?.column).toBe('Cierre');
    expect(unit.keyPhrases.length).toBeGreaterThan(0);
    expect(unit.synopticCharts.length).toBeGreaterThanOrEqual(EXPECTED_BLOCKS[unitId].charts);
    expect(unit.comparisonTables.length).toBeGreaterThanOrEqual(EXPECTED_BLOCKS[unitId].tables);
    expect(unit.comparisonTables.every((t) => t.rows.every((r) => r.length === t.headers.length))).toBe(true);
    expect(unit.classNotes.length).toBeGreaterThan(0);
  });

  it('U2 y U6 destacan los elementos del acto jurídico y del derecho real en el pizarrón', () => {
    expect(UNITS_BY_ID.U2.chalkboard[1].bullets).toContain('ACTO JURÍDICO: sujeto · objeto · forma · causa');
    expect(UNITS_BY_ID.U6.chalkboard[0].bullets.some((b) => /Sujeto.*Objeto.*1883/.test(b))).toBe(true);
    expect(UNITS_BY_ID.U6.keyPoints.some((k) => /Sujeto.*Objeto/.test(k))).toBe(true);
  });

  it('U5 incluye la tabla completa de números para memorizar', () => {
    const numbers = UNITS_BY_ID.U5.comparisonTables.find((t) => /Números para memorizar/.test(t.title));
    expect(numbers?.rows.length).toBeGreaterThanOrEqual(25);
  });

  it('el validador exige los cinco bloques del resumen en cada unidad', () => {
    expect(withU1({ classNotes: [] })).toContain('Unidad U1: falta el bloque «classNotes» del resumen de cátedra o está vacío');
    const { synopticCharts: _s, ...withoutCharts } = u1;
    expect(errorsOf({ ...REAL_BANK, units: [withoutCharts as typeof u1, ...UNITS_METADATA.slice(1)] })).toContain(
      'Unidad U1: falta el bloque «synopticCharts» del resumen de cátedra o está vacío',
    );
  });

  it('el validador detecta tablas desparejas, cuadros vacíos y textos vacíos', () => {
    expect(withU1({ comparisonTables: [{ title: 'T', headers: ['A', 'B'], rows: [['solo una']] }] })).toContain(
      'Unidad U1: la tabla «T» tiene filas con distinta cantidad de celdas que encabezados',
    );
    expect(withU1({ synopticCharts: [{ title: 'C', rootLabel: 'R', branches: [] }] })).toContain('Unidad U1: el cuadro «C» no tiene ramas');
    expect(withU1({ synopticCharts: [{ title: 'C', rootLabel: 'R', branches: [{ label: 'X', children: [{ label: ' ' }] }] }] })).toContain(
      'Unidad U1: el cuadro «C» tiene ramas sin label',
    );
    expect(withU1({ keyPhrases: ['ok', ''] })).toContain('Unidad U1: hay palabras que suman vacías');
    expect(withU1({ oralScript: [{ column: 'Columna 1', speech: ' ' }] })).toContain('Unidad U1: guión oral con columna o texto vacío');
    expect(withU1({ classNotes: ['Nota con TODO pendiente'] })).toContain('Unidad U1: contiene texto prohibido (\\bTODO\\b)');
  });
});

describe('5 quater. Plan de Estudio: mapas, pirámide, flujo de ley, línea de tiempo y ejemplos (Etapa 6)', () => {
  const withUnit = (index: number, patch: Partial<(typeof UNITS_METADATA)[number]>) =>
    errorsOf({ ...REAL_BANK, units: UNITS_METADATA.map((unit, i) => (i === index ? { ...unit, ...patch } : unit)) });
  type Unit = (typeof UNITS_METADATA)[number];
  /** Quita un bloque opcional (exactOptionalPropertyTypes no admite asignarle `undefined`). */
  const withoutKey = (index: number, key: 'lawPyramid' | 'lawProcess' | 'procurementTimeline') =>
    errorsOf({
      ...REAL_BANK,
      units: UNITS_METADATA.map((unit, i) => {
        if (i !== index) return unit;
        const { [key]: _removed, ...rest } = unit;
        return rest as Unit;
      }),
    });
  const u1 = UNITS_METADATA[0]!;
  const u5 = UNITS_METADATA[4]!;

  /** Nodos de nivel 1 que trae cada mapa conceptual del HTML de cátedra. */
  const EXPECTED_MAP_BRANCHES: Readonly<Record<UnitId, number>> = { U1: 5, U2: 3, U3: 6, U4: 5, U5: 4, U6: 4, U7: 4, U8: 4 };
  const EXPECTED_EXAMPLES: Readonly<Record<UnitId, number>> = { U1: 4, U2: 4, U3: 4, U4: 4, U5: 6, U6: 4, U7: 3, U8: 4 };

  it.each(UNIT_IDS)('%s trae su mapa conceptual completo (raíz, relaciones y 2 niveles) y sus ejemplos resueltos', (unitId) => {
    const { conceptMap, solvedExamples } = UNITS_BY_ID[unitId];
    expect(conceptMap.rootLabel.trim()).not.toBe('');
    expect(conceptMap.rootRelation?.trim()).toBeTruthy();
    expect(conceptMap.branches).toHaveLength(EXPECTED_MAP_BRANCHES[unitId]);
    for (const branch of conceptMap.branches) {
      expect(branch.relation?.trim()).toBeTruthy();
      expect(branch.children.length).toBeGreaterThanOrEqual(2);
    }
    expect(solvedExamples).toHaveLength(EXPECTED_EXAMPLES[unitId]);
    expect(new Set(solvedExamples.map((e) => e.title)).size).toBe(solvedExamples.length);
  });

  it('U1 trae las relaciones exactas del mapa del Plan de Estudio', () => {
    const map = UNITS_BY_ID.U1.conceptMap;
    expect(map.rootRelation).toBe('se apoya en');
    expect(map.branches.map((b) => [b.label, b.relation])).toEqual([
      ['Pilares', 'son'],
      ['Estado', 'no es igual a'],
      ['Orden jurídico', 'incluye'],
      ['Fuentes', 'son'],
      ['Ramas', 'se divide en'],
    ]);
    expect(map.branches[3]?.children.map((c) => c.label)).toEqual(['Ley', 'Costumbre', 'Jurisprudencia', 'Doctrina']);
  });

  it('U1 trae la pirámide normativa de 5 niveles y el flujo de 5 pasos de sanción de la ley', () => {
    expect(u1.lawPyramid?.levels.map((l) => l.title)).toEqual([
      'Constitución Nacional y tratados de derechos humanos con jerarquía constitucional',
      'Tratados internacionales',
      'Leyes del Congreso',
      'Decretos del Poder Ejecutivo',
      'Resoluciones y disposiciones',
    ]);
    expect(u1.lawPyramid?.note).toMatch(/art\. 31 CN/);
    expect(u1.lawProcess?.steps.map((s) => s.title)).toEqual(['Iniciativa', 'Cámara de origen', 'Cámara revisora', 'Poder Ejecutivo', 'Publicación']);
    expect(u1.lawProcess?.note).toMatch(/^Etapas: iniciativa, constitutiva/);
  });

  it('U5 trae la línea de tiempo en 4 fases con los 18 pasos y plazos del Plan de Estudio', () => {
    const timeline = u5.procurementTimeline ?? [];
    expect(timeline.map((p) => [p.name, p.steps.length])).toEqual([
      ['Preparatoria', 6],
      ['Selección', 5],
      ['Adjudicación', 3],
      ['Ejecución', 4],
    ]);
    const badges = timeline.flatMap((p) => p.steps.map((s) => s.badge).filter(Boolean));
    expect(badges).toEqual([
      'obligatorio',
      '2 días BO · 20/7 días corridos de antelación',
      '5%',
      'SIPRO: 2 días',
      'subsanar: 3 días',
      '5 días · comunicar 2 · impugnar 3',
      'obligatorio',
      'notificar en 3 días',
      'OC: 10 días · firma: 3 días',
      '10% en 5 días',
      '10 días',
      '30 días corridos',
      'prescripción: 2 años',
    ]);
  });

  it('sólo U1 tiene pirámide/flujo y sólo U5 tiene línea de tiempo', () => {
    for (const unit of UNITS_METADATA) {
      expect(Boolean(unit.lawPyramid && unit.lawProcess)).toBe(unit.id === 'U1');
      expect(Boolean(unit.procurementTimeline)).toBe(unit.id === 'U5');
    }
  });

  it('las preguntas de autoevaluación del Plan se suman a las del profesor sin duplicados', () => {
    expect(UNITS_BY_ID.U1.professorQuestions.map((q) => q.question)).toContain('¿La doctrina es obligatoria para un juez?');
    expect(UNITS_BY_ID.U5.professorQuestions.map((q) => q.question)).toContain('¿Qué es una cláusula exorbitante? Da dos ejemplos.');
    expect(UNITS_BY_ID.U5.professorQuestions.filter((q) => /penalidad y una sanción/.test(q.question))).toHaveLength(1);
    expect(UNITS_BY_ID.U8.professorQuestions.filter((q) => /empleador ser/.test(q.question))).toHaveLength(1);
    for (const unit of UNITS_METADATA) expect(unit.professorQuestions.length).toBeGreaterThanOrEqual(7);
  });

  it('el validador detecta un mapa conceptual incompleto', () => {
    const map = u1.conceptMap;
    expect(withUnit(0, { conceptMap: { ...map, rootLabel: ' ' } })).toContain('Unidad U1: falta el mapa conceptual o su raíz/epígrafe está vacío');
    expect(withUnit(0, { conceptMap: { ...map, branches: map.branches.slice(0, 2) } })).toContain(
      'Unidad U1: el mapa conceptual necesita al menos 3 nodos de nivel 1',
    );
    expect(withUnit(0, { conceptMap: { ...map, branches: [...map.branches.slice(1), { label: 'Hueco', children: [] }] } })).toContain(
      'Unidad U1: el nodo «Hueco» del mapa conceptual no tiene hijos válidos',
    );
    const { conceptMap: _m, ...withoutMap } = u1;
    expect(errorsOf({ ...REAL_BANK, units: [withoutMap as typeof u1, ...UNITS_METADATA.slice(1)] })).toContain(
      'Unidad U1: falta el mapa conceptual o su raíz/epígrafe está vacío',
    );
  });

  it('el validador exige entre 3 y 6 ejemplos resueltos sin huecos ni textos prohibidos', () => {
    const examples = u1.solvedExamples;
    expect(withUnit(0, { solvedExamples: examples.slice(0, 2) })).toContain('Unidad U1: debe tener entre 3 y 6 ejemplos resueltos');
    expect(withUnit(0, { solvedExamples: [...examples, ...examples] })).toContain('Unidad U1: debe tener entre 3 y 6 ejemplos resueltos');
    expect(withUnit(0, { solvedExamples: [...examples.slice(1), { title: 'X', situation: 'Y', solution: ' ' }] })).toContain(
      'Unidad U1: hay ejemplos resueltos con título, situación o solución vacíos',
    );
    expect(withUnit(0, { solvedExamples: [...examples.slice(1), { title: 'X', situation: 'lorem ipsum', solution: 'Z' }] })).toContain(
      'Unidad U1: contiene texto prohibido (lorem)',
    );
  });

  it('el validador exige la pirámide y el flujo de ley de U1', () => {
    const pyramid = u1.lawPyramid!;
    expect(withoutKey(0, 'lawPyramid')).toContain('Unidad U1: la pirámide normativa debe tener 5 niveles');
    expect(withUnit(0, { lawPyramid: { ...pyramid, levels: pyramid.levels.slice(1) } })).toContain(
      'Unidad U1: la pirámide normativa debe tener 5 niveles',
    );
    expect(withUnit(0, { lawPyramid: { ...pyramid, note: '' } })).toContain('Unidad U1: la pirámide normativa no tiene nota');
    expect(withoutKey(0, 'lawProcess')).toContain('Unidad U1: el flujo de sanción de la ley debe tener 5 pasos');
  });

  it('el validador exige las 4 fases en orden y los 18 pasos de U5', () => {
    const timeline = u5.procurementTimeline!;
    expect(withoutKey(4, 'procurementTimeline')).toEqual(
      expect.arrayContaining([
        'Unidad U5: la línea de tiempo debe tener las fases Preparatoria, Selección, Adjudicación, Ejecución en ese orden',
        'Unidad U5: la línea de tiempo debe tener 18 pasos y tiene 0',
      ]),
    );
    expect(withUnit(4, { procurementTimeline: [timeline[1]!, timeline[0]!, timeline[2]!, timeline[3]!] })).toContain(
      'Unidad U5: la línea de tiempo debe tener las fases Preparatoria, Selección, Adjudicación, Ejecución en ese orden',
    );
    const [first, ...rest] = timeline;
    expect(withUnit(4, { procurementTimeline: [{ ...first!, steps: first!.steps.slice(1) }, ...rest] })).toContain(
      'Unidad U5: la línea de tiempo debe tener 18 pasos y tiene 17',
    );
    expect(withUnit(4, { procurementTimeline: [{ ...first!, steps: [...first!.steps.slice(1), { title: 'X', detail: 'Y', badge: ' ' }] }, ...rest] })).toContain(
      'Unidad U5: la fase Preparatoria tiene pasos con texto vacío',
    );
  });

  it('el validador detecta preguntas del profesor duplicadas aunque cambien tildes o artículos', () => {
    const pq = u1.professorQuestions;
    const dup = { question: '¿Cuales son los pilares del derecho', answer: 'Realidad, normas y principios.' };
    expect(withUnit(0, { professorQuestions: [...pq, dup] })).toContain('Unidad U1: hay preguntas del profesor duplicadas');
  });
});

describe('5 quinquies. Visión general del Plan de Estudio', () => {
  it('el mapa general tiene 10 nodos con destino válido y relaciones a nodos existentes', () => {
    expect(GENERAL_MAP_NODES).toHaveLength(10);
    const ids = new Set(GENERAL_MAP_NODES.map((n) => n.id));
    expect(ids.size).toBe(10);
    expect(new Set(GENERAL_MAP_NODES.map((n) => n.unitId))).toEqual(new Set(UNIT_IDS));
    const relations = GENERAL_MAP_NODES.flatMap((n) => n.relations);
    expect(relations).toHaveLength(12);
    for (const relation of relations) expect(ids.has(relation.to)).toBe(true);
    for (const node of GENERAL_MAP_NODES) expect(node.branch).toBe(UNITS_BY_ID[node.unitId].branch);
  });

  it('la técnica del pizarrón trae 6 reglas, 3 columnas de plantilla y 3 preguntas generales; hilo conductor no vacío', () => {
    expect(CHALKBOARD_TECHNIQUE.rules.map((r) => r.title)).toEqual([
      'Antes de hablar',
      'Orden fijo',
      'Poco texto',
      'Hablá mientras escribís',
      'Siempre un ejemplo',
      'Si te trabás',
    ]);
    expect(CHALKBOARD_TECHNIQUE.template.map((c) => c.title)).toEqual(['Definición', 'Clasificación', 'Ejemplo y relación']);
    expect(CHALKBOARD_TECHNIQUE.questions).toHaveLength(3);
    expect(COURSE_THREAD).toMatch(/^Todo empieza con el Derecho \(U1\)/);
  });
});

describe('6. Calidad textual', () => {
  it('explicaciones ≥ 60 caracteres y legalRef ≥ 5 en todas las preguntas', () => {
    for (const q of ALL_QUESTIONS) {
      expect(q.explanation.trim().length, q.id).toBeGreaterThanOrEqual(60);
      expect(q.legalRef.trim().length, q.id).toBeGreaterThanOrEqual(5);
    }
  });

  it('no hay textos prohibidos en todo el contenido serializado', () => {
    const corpus = JSON.stringify({ UNITS_METADATA, ALL_QUESTIONS, GLOSSARY_ITEMS });
    expect(corpus).not.toMatch(/\bTODO\b/);
    expect(corpus).not.toMatch(/\bFIXME\b/);
    expect(corpus).not.toMatch(/lorem/i);
    expect(corpus).not.toMatch(/GeminiSetup/i);
    expect(corpus).not.toMatch(/IA para todos/i);
    expect(corpus).not.toMatch(/ia-para-todos/i);
  });

  it('el validador detecta explicación corta, legalRef corta y texto prohibido', () => {
    expect(errorsOf(replaceQuestion(firstMc, { ...firstMc, explanation: 'Muy corta.' }))).toContain(
      `Pregunta ${firstMc.id}: explicación con menos de 60 caracteres`,
    );
    expect(errorsOf(replaceQuestion(firstMc, { ...firstMc, legalRef: 'CN' }))).toContain(`Pregunta ${firstMc.id}: legalRef con menos de 5 caracteres`);
    expect(errorsOf(replaceQuestion(firstMc, { ...firstMc, prompt: `${firstMc.prompt} TODO revisar` }))).toContain(
      `Pregunta ${firstMc.id}: contiene texto prohibido (\\bTODO\\b)`,
    );
    expect(errorsOf(replaceQuestion(firstTf, { ...firstTf, statement: 'Según el folleto IA para todos…' })).length).toBeGreaterThan(0);
  });

  it('la palabra española «todo» en minúsculas no se confunde con el marcador TODO', () => {
    expect(errorsOf(replaceQuestion(firstMc, { ...firstMc, prompt: `${firstMc.prompt} (todo daño cuenta)` }))).toEqual([]);
  });
});

describe('Glosario', () => {
  it('tiene ≥ 22 términos, todos con significado, ejemplo y unidad válida', () => {
    expect(GLOSSARY_ITEMS.length).toBeGreaterThanOrEqual(22);
    for (const item of GLOSSARY_ITEMS) {
      expect(item.term.trim()).not.toBe('');
      expect(item.meaning.trim().length).toBeGreaterThan(20);
      expect(item.example.trim().length).toBeGreaterThan(20);
      expect(UNIT_IDS).toContain(item.unitId);
    }
  });

  it('el validador detecta la falta de un término obligatorio', () => {
    const withoutAstreintes = GLOSSARY_ITEMS.filter((g) => g.term !== 'Astreintes');
    expect(errorsOf({ ...REAL_BANK, glossary: withoutAstreintes })).toContain('Glosario: falta el término obligatorio «Astreintes»');
  });
});

describe('7. Integración del banco real con sessionBuilder', () => {
  const profile = createInitialProfile();

  it('todas las respuestas canónicas son evaluadas como correctas', () => {
    for (const q of ALL_QUESTIONS) expect(evaluateAnswer(q, correctAnswerFor(q)).isCorrect, q.id).toBe(true);
  });

  it.each(UNIT_IDS)('unit-campaign %s: 10 preguntas únicas de la unidad', (unitId) => {
    const session = selectSessionQuestions(ALL_QUESTIONS, profile, { mode: 'unit-campaign', unitId, onlyFirstMidterm: false }, seededRng(7));
    expect(session).toHaveLength(UNIT_CAMPAIGN_SIZE);
    expect(new Set(session.map((q) => q.id)).size).toBe(session.length);
    for (const q of session) expect(q.unitId).toBe(unitId);
  });

  it.each(FIRST_MIDTERM_UNIT_IDS)('unit-campaign %s con filtro ★: sólo preguntas ★', (unitId) => {
    const session = selectSessionQuestions(ALL_QUESTIONS, profile, { mode: 'unit-campaign', unitId, onlyFirstMidterm: true }, seededRng(11));
    expect(session).toHaveLength(UNIT_CAMPAIGN_SIZE);
    for (const q of session) expect(q.isFirstMidterm).toBe(true);
  });

  it.each(UNIT_IDS)('unit-full %s: toda la unidad (o todas sus ★ con filtro) sin repetir', (unitId) => {
    const all = selectSessionQuestions(ALL_QUESTIONS, profile, { mode: 'unit-full', unitId, onlyFirstMidterm: false }, seededRng(3));
    expect(new Set(all.map((q) => q.id))).toEqual(new Set(QUESTIONS_BY_UNIT[unitId].map((q) => q.id)));

    const filtered = selectSessionQuestions(ALL_QUESTIONS, profile, { mode: 'unit-full', unitId, onlyFirstMidterm: true }, seededRng(3));
    const expected = isFirstMidtermUnit(unitId)
      ? QUESTIONS_BY_UNIT[unitId].filter((q) => q.isFirstMidterm)
      : QUESTIONS_BY_UNIT[unitId]; // sin preguntas ★ el filtro no vacía la unidad
    expect(new Set(filtered.map((q) => q.id))).toEqual(new Set(expected.map((q) => q.id)));
  });

  it.each([1, 2, 3, 4, 5])('first-midterm-sim (semilla %i): 15 preguntas ★ de U1..U5, ≥ 3 por unidad', (seed) => {
    const session = selectSessionQuestions(ALL_QUESTIONS, profile, { mode: 'first-midterm-sim' }, seededRng(seed));
    expect(session).toHaveLength(FIRST_MIDTERM_SIM_SIZE);
    expect(new Set(session.map((q) => q.id)).size).toBe(session.length);
    for (const q of session) {
      expect(q.isFirstMidterm).toBe(true);
      expect(isFirstMidtermUnit(q.unitId)).toBe(true);
    }
    for (const unitId of FIRST_MIDTERM_UNIT_IDS) {
      expect(session.filter((q) => q.unitId === unitId).length).toBeGreaterThanOrEqual(FIRST_MIDTERM_PER_UNIT);
    }
  });

  it.each([1, 2, 3, 4, 5])('final-sim (semilla %i): 16 preguntas, ≥ 2 por cada una de las 8 unidades', (seed) => {
    const session = selectSessionQuestions(ALL_QUESTIONS, profile, { mode: 'final-sim' }, seededRng(seed));
    expect(session).toHaveLength(FINAL_SIM_SIZE);
    expect(new Set(session.map((q) => q.id)).size).toBe(session.length);
    for (const unitId of UNIT_IDS) {
      expect(session.filter((q) => q.unitId === unitId).length).toBeGreaterThanOrEqual(FINAL_SIM_PER_UNIT);
    }
  });

  it('mistake-review: sólo preguntas del mazo, prioriza las más falladas y respeta filtros', () => {
    let p = createInitialProfile();
    const failedU3 = QUESTIONS_BY_UNIT.U3.slice(0, 9);
    const failedU7 = QUESTIONS_BY_UNIT.U7.slice(0, 6);
    for (const q of [...failedU3, ...failedU7]) p = recordQuestionOutcome(p, q, false, 'unit-campaign', 1000).profile;
    const worst = failedU7[0]!;
    p = recordQuestionOutcome(p, worst, false, 'final-sim', 2000).profile;

    const deckIds = new Set([...failedU3, ...failedU7].map((q) => q.id));
    const all = selectSessionQuestions(ALL_QUESTIONS, p, { mode: 'mistake-review', onlyFirstMidterm: false }, seededRng(1));
    expect(all).toHaveLength(MISTAKE_REVIEW_SIZE);
    expect(all[0]!.id).toBe(worst.id);
    for (const q of all) expect(deckIds.has(q.id)).toBe(true);

    const onlyU7 = selectSessionQuestions(ALL_QUESTIONS, p, { mode: 'mistake-review', unitId: 'U7', onlyFirstMidterm: false }, seededRng(1));
    expect(onlyU7).toHaveLength(failedU7.length);
    for (const q of onlyU7) expect(q.unitId).toBe('U7');

    const onlyStar = selectSessionQuestions(ALL_QUESTIONS, p, { mode: 'mistake-review', onlyFirstMidterm: true }, seededRng(1));
    expect(onlyStar.map((q) => q.id).sort()).toEqual(failedU3.filter((q) => q.isFirstMidterm).map((q) => q.id).sort());
  });

  it.each([1, 2, 3])('conceptual-oral global (semilla %i): 14 preguntas únicas, todas las unidades y sin casos prácticos', (seed) => {
    const session = selectSessionQuestions(ALL_QUESTIONS, profile, { mode: 'conceptual-oral', onlyFirstMidterm: false }, seededRng(seed));
    expect(session).toHaveLength(CONCEPTUAL_ORAL_SIZE);
    expect(new Set(session.map((q) => q.id)).size).toBe(session.length);
    for (const unitId of UNIT_IDS) expect(session.filter((q) => q.unitId === unitId).length).toBeGreaterThanOrEqual(1);
    expect(session.some((q) => q.type === 'case-study')).toBe(false);
    // La primera vuelta de la ronda global toma un esquema gráfico de cada unidad.
    for (const unitId of UNIT_IDS) {
      expect(session.some((q) => q.unitId === unitId && q.type === 'diagram-complete'), unitId).toBe(true);
    }
  });

  it.each([false, true])('conceptual-oral global (filtro ★: %s): mezcla esquemas y MC/VF conceptuales, sin casos', (onlyFirstMidterm) => {
    for (let seed = 1; seed <= 20; seed++) {
      const session = selectSessionQuestions(ALL_QUESTIONS, { ...profile, onlyFirstMidtermFilter: onlyFirstMidterm }, { mode: 'conceptual-oral' }, seededRng(seed));
      expect(session).toHaveLength(CONCEPTUAL_ORAL_SIZE);
      const diagrams = session.filter((q) => q.type === 'diagram-complete');
      const spoken = session.filter((q) => q.type === 'multiple-choice' || q.type === 'true-false');
      expect(diagrams.length).toBeGreaterThanOrEqual(5);
      expect(spoken.length).toBeGreaterThanOrEqual(5);
      expect(spoken.every((q) => conceptualTier(q) === 1)).toBe(true);
      expect(session.some((q) => q.type === 'case-study')).toBe(false);
    }
  });

  it.each(UNIT_IDS)('conceptual-oral %s: entran todos sus esquemas y el resto son MC/VF, las conceptuales primero', (unitId) => {
    const total = ofType(QUESTIONS_BY_UNIT[unitId], 'diagram-complete').length;
    const conceptual = QUESTIONS_BY_UNIT[unitId].filter((q) => conceptualTier(q) === 1).length;
    const session = selectSessionQuestions(ALL_QUESTIONS, profile, { mode: 'conceptual-oral', unitId, onlyFirstMidterm: false }, seededRng(9));
    expect(session).toHaveLength(CONCEPTUAL_ORAL_SIZE);
    expect(session.filter((q) => q.type === 'diagram-complete')).toHaveLength(total);
    expect(session.filter((q) => q.type === 'multiple-choice' || q.type === 'true-false')).toHaveLength(CONCEPTUAL_ORAL_SIZE - total);
    expect(session.filter((q) => conceptualTier(q) === 1)).toHaveLength(Math.min(conceptual, CONCEPTUAL_ORAL_SIZE - total));
  });

  it('conceptual-oral de U1 con filtro ★: incluye el esquema y sólo preguntas ★', () => {
    const session = selectSessionQuestions(ALL_QUESTIONS, profile, { mode: 'conceptual-oral', unitId: 'U1', onlyFirstMidterm: true }, seededRng(5));
    expect(session).toHaveLength(CONCEPTUAL_ORAL_SIZE);
    expect(session.every((q) => q.unitId === 'U1' && q.isFirstMidterm)).toBe(true);
    expect(session.some((q) => q.type === 'diagram-complete')).toBe(true);
  });

  it('buildSessionQuestions prepara presentaciones válidas para todo el banco', () => {
    const prepared = buildSessionQuestions(ALL_QUESTIONS, profile, { mode: 'unit-full', unitId: 'U5', onlyFirstMidterm: false }, seededRng(42));
    expect(prepared).toHaveLength(QUESTIONS_BY_UNIT.U5.length);
    for (const unitId of UNIT_IDS) {
      const sessions = buildSessionQuestions(ALL_QUESTIONS, profile, { mode: 'unit-full', unitId, onlyFirstMidterm: false }, seededRng(9));
      for (const { question, displayOrder } of sessions) {
        const size = question.type === 'true-false' ? 3 : question.type === 'order-sequence' ? question.items.length : 4;
        expect([...displayOrder].sort((a, b) => a - b)).toEqual(Array.from({ length: size }, (_, i) => i));
        if (question.type === 'order-sequence') {
          expect(displayOrder).not.toEqual(Array.from({ length: size }, (_, i) => i));
        }
      }
    }
  });
});
