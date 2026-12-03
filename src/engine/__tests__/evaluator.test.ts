import { describe, expect, it } from 'vitest';
import { evaluateAnswer, shuffleOrderItems } from '../evaluator';
import { csQuestion, dcQuestion, mcQuestion, osQuestion, seededRng, tfQuestion } from './fixtures';

describe('evaluateAnswer — multiple-choice', () => {
  const q = mcQuestion();
  it('acierta con el índice correcto', () => {
    expect(evaluateAnswer(q, { type: 'multiple-choice', selectedIndex: 2 })).toEqual({ isCorrect: true });
  });
  it('falla con cualquier otro índice', () => {
    for (const selectedIndex of [0, 1, 3] as const) {
      expect(evaluateAnswer(q, { type: 'multiple-choice', selectedIndex })).toEqual({ isCorrect: false });
    }
  });
});

describe('evaluateAnswer — case-study', () => {
  const q = csQuestion();
  it('acierta con el índice correcto y falla con otro', () => {
    expect(evaluateAnswer(q, { type: 'case-study', selectedIndex: 1 }).isCorrect).toBe(true);
    expect(evaluateAnswer(q, { type: 'case-study', selectedIndex: 0 }).isCorrect).toBe(false);
  });
});

describe('evaluateAnswer — diagram-complete', () => {
  const q = dcQuestion();
  it('acierta sólo con el índice canónico correcto', () => {
    expect(evaluateAnswer(q, { type: 'diagram-complete', selectedIndex: 2 })).toEqual({ isCorrect: true });
    for (const i of [0, 1, 3] as const) {
      expect(evaluateAnswer(q, { type: 'diagram-complete', selectedIndex: i }).isCorrect).toBe(false);
    }
  });
  it('una respuesta de opción múltiple con el mismo índice no vale para un esquema', () => {
    expect(evaluateAnswer(q, { type: 'multiple-choice', selectedIndex: 2 }).isCorrect).toBe(false);
    expect(evaluateAnswer(mcQuestion(), { type: 'diagram-complete', selectedIndex: 2 }).isCorrect).toBe(false);
  });
});

describe('evaluateAnswer — true-false justificado (4 cuadrantes)', () => {
  const q = tfQuestion(); // isTrue: true, correctJustificationIndex: 0

  it('V correcto + justificación correcta => correcto, sin feedback parcial', () => {
    const r = evaluateAnswer(q, { type: 'true-false', answeredTrue: true, justificationIndex: 0 });
    expect(r).toEqual({ isCorrect: true });
  });

  it('V correcto + justificación errónea => incorrecto, vf-right-justification-wrong', () => {
    const r = evaluateAnswer(q, { type: 'true-false', answeredTrue: true, justificationIndex: 2 });
    expect(r).toEqual({ isCorrect: false, partialFeedback: 'vf-right-justification-wrong' });
  });

  it('valor de verdad erróneo + justificación correcta => incorrecto, vf-wrong-justification-right', () => {
    const r = evaluateAnswer(q, { type: 'true-false', answeredTrue: false, justificationIndex: 0 });
    expect(r).toEqual({ isCorrect: false, partialFeedback: 'vf-wrong-justification-right' });
  });

  it('ambos erróneos => incorrecto sin feedback parcial', () => {
    const r = evaluateAnswer(q, { type: 'true-false', answeredTrue: false, justificationIndex: 1 });
    expect(r).toEqual({ isCorrect: false });
  });

  it('funciona para afirmaciones falsas', () => {
    const fq = { ...tfQuestion(), isTrue: false, correctJustificationIndex: 2 as const };
    expect(evaluateAnswer(fq, { type: 'true-false', answeredTrue: false, justificationIndex: 2 }).isCorrect).toBe(true);
    expect(evaluateAnswer(fq, { type: 'true-false', answeredTrue: true, justificationIndex: 2 })).toEqual({
      isCorrect: false,
      partialFeedback: 'vf-wrong-justification-right',
    });
  });
});

describe('evaluateAnswer — order-sequence', () => {
  const q = osQuestion({}, ['A', 'B', 'C', 'D']);

  it('orden exacto => correcto con todas las posiciones acertadas', () => {
    const r = evaluateAnswer(q, { type: 'order-sequence', orderedItems: ['A', 'B', 'C', 'D'] });
    expect(r).toEqual({ isCorrect: true, matchedPositions: [true, true, true, true] });
  });

  it('orden parcial => incorrecto, informa posiciones acertadas', () => {
    const r = evaluateAnswer(q, { type: 'order-sequence', orderedItems: ['A', 'C', 'B', 'D'] });
    expect(r).toEqual({ isCorrect: false, matchedPositions: [true, false, false, true] });
  });

  it('respuesta incompleta nunca es correcta', () => {
    const r = evaluateAnswer(q, { type: 'order-sequence', orderedItems: ['A', 'B', 'C'] });
    expect(r).toEqual({ isCorrect: false, matchedPositions: [true, true, true, false] });
  });

  it('respuesta con ítems extra nunca es correcta', () => {
    const r = evaluateAnswer(q, { type: 'order-sequence', orderedItems: ['A', 'B', 'C', 'D', 'E'] });
    expect(r.isCorrect).toBe(false);
  });
});

describe('evaluateAnswer — variante de respuesta incompatible', () => {
  it('se considera incorrecta en lugar de lanzar', () => {
    expect(evaluateAnswer(mcQuestion(), { type: 'case-study', selectedIndex: 2 }).isCorrect).toBe(false);
    expect(
      evaluateAnswer(tfQuestion(), { type: 'multiple-choice', selectedIndex: 0 }).isCorrect,
    ).toBe(false);
    expect(evaluateAnswer(osQuestion({}, ['A', 'B', 'C']), { type: 'multiple-choice', selectedIndex: 0 })).toEqual({
      isCorrect: false,
      matchedPositions: [false, false, false],
    });
  });
});

describe('shuffleOrderItems', () => {
  const canonical = ['Constitución', 'Tratados', 'Leyes', 'Decretos', 'Resoluciones'] as const;

  it('nunca devuelve el orden canónico (500 semillas)', () => {
    for (let seed = 0; seed < 500; seed++) {
      const result = shuffleOrderItems(canonical, seededRng(seed));
      expect(result).not.toEqual([...canonical]);
      expect([...result].sort()).toEqual([...canonical].sort());
    }
  });

  it('con 2 ítems siempre los invierte', () => {
    for (let seed = 0; seed < 50; seed++) {
      expect(shuffleOrderItems(['A', 'B'], seededRng(seed))).toEqual(['B', 'A']);
    }
  });

  it('un RNG que fuerza la identidad (siempre ~1) igualmente desordena', () => {
    const result = shuffleOrderItems(['A', 'B', 'C'], () => 0.999999);
    expect(result).not.toEqual(['A', 'B', 'C']);
  });

  it('tolera RNG defectuoso (NaN, 1, negativos) sin perder ni duplicar ítems', () => {
    for (const bad of [Number.NaN, 1, -5, Number.POSITIVE_INFINITY]) {
      const result = shuffleOrderItems(['A', 'B', 'C', 'D'], () => bad);
      expect([...result].sort()).toEqual(['A', 'B', 'C', 'D']);
      expect(result).not.toEqual(['A', 'B', 'C', 'D']);
    }
  });

  it('con ítems repetidos pero no todos iguales, no queda resuelto', () => {
    for (let seed = 0; seed < 100; seed++) {
      expect(shuffleOrderItems(['A', 'A', 'B'], seededRng(seed))).not.toEqual(['A', 'A', 'B']);
    }
  });

  it('no muta la entrada y maneja casos triviales', () => {
    const input = ['A', 'B', 'C'];
    shuffleOrderItems(input, seededRng(1));
    expect(input).toEqual(['A', 'B', 'C']);
    expect(shuffleOrderItems([], seededRng(1))).toEqual([]);
    expect(shuffleOrderItems(['A'], seededRng(1))).toEqual(['A']);
    expect(shuffleOrderItems(['A', 'A'], seededRng(1))).toEqual(['A', 'A']);
  });
});
