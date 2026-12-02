import { describe, expect, it } from 'vitest';
import {
  RANKS,
  calculateAccuracy,
  calculateAnswerXp,
  calculateStars,
  getPlayerRank,
  streakBonus,
} from '../progression';

describe('calculateAnswerXp', () => {
  it('XP base por dificultad', () => {
    expect(calculateAnswerXp({ difficulty: 1, isCorrect: true, currentStreak: 0, mode: 'unit-campaign' })).toBe(100);
    expect(calculateAnswerXp({ difficulty: 2, isCorrect: true, currentStreak: 0, mode: 'unit-campaign' })).toBe(150);
    expect(calculateAnswerXp({ difficulty: 3, isCorrect: true, currentStreak: 0, mode: 'unit-campaign' })).toBe(200);
  });

  it('respuesta incorrecta otorga 0 aunque haya racha o modo repaso', () => {
    expect(calculateAnswerXp({ difficulty: 3, isCorrect: false, currentStreak: 9, mode: 'mistake-review' })).toBe(0);
  });

  it('bonus por racha = min(racha * 20, 100)', () => {
    expect(calculateAnswerXp({ difficulty: 1, isCorrect: true, currentStreak: 1, mode: 'final-sim' })).toBe(120);
    expect(calculateAnswerXp({ difficulty: 1, isCorrect: true, currentStreak: 4, mode: 'final-sim' })).toBe(180);
    expect(calculateAnswerXp({ difficulty: 1, isCorrect: true, currentStreak: 5, mode: 'final-sim' })).toBe(200);
    expect(calculateAnswerXp({ difficulty: 1, isCorrect: true, currentStreak: 40, mode: 'final-sim' })).toBe(200);
  });

  it('+50 XP extra en mistake-review', () => {
    expect(calculateAnswerXp({ difficulty: 2, isCorrect: true, currentStreak: 2, mode: 'mistake-review' })).toBe(
      150 + 40 + 50,
    );
  });

  it('streakBonus tolera valores inválidos', () => {
    expect(streakBonus(-3)).toBe(0);
    expect(streakBonus(Number.NaN)).toBe(0);
    expect(streakBonus(Number.POSITIVE_INFINITY)).toBe(0);
    expect(streakBonus(2.9)).toBe(40);
  });
});

describe('calculateStars (bordes)', () => {
  it.each([
    [0, 0],
    [59.9, 0],
    [59.99, 0],
    [60, 1],
    [79.99, 1],
    [80, 2],
    [94.99, 2],
    [95, 3],
    [100, 3],
  ] as const)('%s%% => %s estrellas', (accuracy, stars) => {
    expect(calculateStars(accuracy)).toBe(stars);
  });

  it('NaN y negativos => 0', () => {
    expect(calculateStars(Number.NaN)).toBe(0);
    expect(calculateStars(-10)).toBe(0);
  });
});

describe('calculateAccuracy', () => {
  it('calcula porcentaje y protege división por cero', () => {
    expect(calculateAccuracy(8, 10)).toBe(80);
    expect(calculateAccuracy(0, 0)).toBe(0);
    expect(calculateAccuracy(12, 10)).toBe(100);
    expect(calculateAccuracy(-1, 10)).toBe(0);
  });
});

describe('getPlayerRank — 6 rangos', () => {
  it('tabla con 6 rangos en orden', () => {
    expect(RANKS.map((r) => [r.minXp, r.title])).toEqual([
      [0, 'Cadete de Ingeniería'],
      [600, 'Auxiliar Técnico Legal'],
      [1500, 'Sobrestante de Obra'],
      [3000, 'Director de Licitaciones'],
      [5000, 'Auditor de Contratos'],
      [8000, 'Perito Ingeniero Consultor'],
    ]);
  });

  it.each([
    [0, 'Cadete de Ingeniería', 'Auxiliar Técnico Legal'],
    [599, 'Cadete de Ingeniería', 'Auxiliar Técnico Legal'],
    [600, 'Auxiliar Técnico Legal', 'Sobrestante de Obra'],
    [1500, 'Sobrestante de Obra', 'Director de Licitaciones'],
    [2999, 'Sobrestante de Obra', 'Director de Licitaciones'],
    [3000, 'Director de Licitaciones', 'Auditor de Contratos'],
    [5000, 'Auditor de Contratos', 'Perito Ingeniero Consultor'],
  ] as const)('%s XP => %s (siguiente: %s)', (xp, current, next) => {
    const status = getPlayerRank(xp);
    expect(status.current.title).toBe(current);
    expect(status.next?.title).toBe(next);
  });

  it('progreso porcentual y XP faltante', () => {
    expect(getPlayerRank(300)).toMatchObject({ progressPercent: 50, xpToNext: 300 });
    expect(getPlayerRank(1050)).toMatchObject({ progressPercent: 50, xpToNext: 450 });
    expect(getPlayerRank(600).progressPercent).toBe(0);
  });

  it('rango máximo: sin siguiente, progreso 100', () => {
    for (const xp of [8000, 120000]) {
      expect(getPlayerRank(xp)).toEqual({
        current: RANKS[5],
        next: null,
        progressPercent: 100,
        xpToNext: 0,
      });
    }
  });

  it('XP inválida se trata como 0', () => {
    expect(getPlayerRank(Number.NaN).current.title).toBe('Cadete de Ingeniería');
    expect(getPlayerRank(-500).current.title).toBe('Cadete de Ingeniería');
  });
});
