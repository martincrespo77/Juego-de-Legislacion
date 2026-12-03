import { describe, expect, it } from 'vitest';
import { MASTERY_REQUIRED_STREAK, finalizeSession, recordQuestionOutcome } from '../mistakeDeck';
import { createInitialProfile } from '../storage';
import { mcQuestion, tfQuestion } from './fixtures';

describe('recordQuestionOutcome — estadísticas', () => {
  it('actualiza totales y listas de la unidad sin duplicar ids', () => {
    const q = mcQuestion({ id: 'u2-a', unitId: 'U2' });
    let p = createInitialProfile();
    p = recordQuestionOutcome(p, q, true, 'unit-campaign', 1).profile;
    p = recordQuestionOutcome(p, q, true, 'unit-campaign', 2).profile;
    expect(p.totalAnswered).toBe(2);
    expect(p.totalCorrect).toBe(2);
    expect(p.units.U2.answeredIds).toEqual(['u2-a']);
    expect(p.units.U2.correctIds).toEqual(['u2-a']);
    expect(p.units.U1.answeredIds).toEqual([]);
  });

  it('no muta el perfil de entrada', () => {
    const p0 = createInitialProfile();
    const snapshot = JSON.stringify(p0);
    recordQuestionOutcome(p0, mcQuestion(), false, 'unit-campaign', 5);
    expect(JSON.stringify(p0)).toBe(snapshot);
  });

  it('un acierto fuera del mazo no crea entrada', () => {
    const { profile, masteredNow } = recordQuestionOutcome(createInitialProfile(), mcQuestion(), true, 'final-sim', 1);
    expect(profile.mistakeDeck).toEqual({});
    expect(masteredNow).toBe(false);
  });
});

describe('Mazo de Repaso de Errores — ciclo completo', () => {
  const q = tfQuestion({ id: 'u1-vf', unitId: 'U1' });

  it('fallo -> 1/2 -> fallo resetea -> 2 aciertos -> graduación', () => {
    expect(MASTERY_REQUIRED_STREAK).toBe(2);
    let p = createInitialProfile();

    // 1) Fallo en campaña: ingresa al mazo.
    let r = recordQuestionOutcome(p, q, false, 'unit-campaign', 1000);
    p = r.profile;
    expect(p.mistakeDeck['u1-vf']).toEqual({
      questionId: 'u1-vf',
      unitId: 'U1',
      failCount: 1,
      consecutiveReviewSuccesses: 0,
      lastFailedAt: 1000,
    });

    // 2) Acierto fuera del repaso: no gradúa ni modifica la entrada.
    r = recordQuestionOutcome(p, q, true, 'unit-full', 1500);
    p = r.profile;
    expect(r.masteredNow).toBe(false);
    expect(p.mistakeDeck['u1-vf']?.consecutiveReviewSuccesses).toBe(0);

    // 3) Primer acierto en repaso: 1/2.
    r = recordQuestionOutcome(p, q, true, 'mistake-review', 2000);
    p = r.profile;
    expect(r.masteredNow).toBe(false);
    expect(p.mistakeDeck['u1-vf']?.consecutiveReviewSuccesses).toBe(1);

    // 4) Fallo intermedio: resetea a 0/2 e incrementa failCount.
    r = recordQuestionOutcome(p, q, false, 'mistake-review', 3000);
    p = r.profile;
    expect(p.mistakeDeck['u1-vf']).toMatchObject({ failCount: 2, consecutiveReviewSuccesses: 0, lastFailedAt: 3000 });

    // 5) Dos aciertos seguidos en repaso: graduación.
    r = recordQuestionOutcome(p, q, true, 'mistake-review', 4000);
    p = r.profile;
    expect(r.masteredNow).toBe(false);
    expect(p.mistakeDeck['u1-vf']?.consecutiveReviewSuccesses).toBe(1);

    r = recordQuestionOutcome(p, q, true, 'mistake-review', 5000);
    p = r.profile;
    expect(r.masteredNow).toBe(true);
    expect(Object.hasOwn(p.mistakeDeck, 'u1-vf')).toBe(false);
    expect(p.totalMistakesMastered).toBe(1);

    // Totales coherentes: 6 respuestas, 4 aciertos.
    expect(p.totalAnswered).toBe(6);
    expect(p.totalCorrect).toBe(4);
  });

  it('acierto en mistake-review de una pregunta que no está en el mazo no gradúa nada', () => {
    const r = recordQuestionOutcome(createInitialProfile(), q, true, 'mistake-review', 1);
    expect(r.masteredNow).toBe(false);
    expect(r.profile.totalMistakesMastered).toBe(0);
  });

  it('la graduación conserva otras entradas del mazo', () => {
    const other = mcQuestion({ id: 'u3-x', unitId: 'U3' });
    let p = createInitialProfile();
    p = recordQuestionOutcome(p, q, false, 'unit-campaign', 1).profile;
    p = recordQuestionOutcome(p, other, false, 'unit-campaign', 2).profile;
    p = recordQuestionOutcome(p, q, true, 'mistake-review', 3).profile;
    p = recordQuestionOutcome(p, q, true, 'mistake-review', 4).profile;
    expect(Object.keys(p.mistakeDeck)).toEqual(['u3-x']);
  });

  it('ids que coinciden con propiedades del prototipo no se confunden con entradas existentes', () => {
    const tricky = mcQuestion({ id: 'constructor' });
    const r = recordQuestionOutcome(createInitialProfile(), tricky, true, 'mistake-review', 1);
    expect(r.masteredNow).toBe(false);
    expect(r.profile.totalMistakesMastered).toBe(0);
    expect(Object.hasOwn(r.profile.mistakeDeck, 'constructor')).toBe(false);

    const failed = recordQuestionOutcome(createInitialProfile(), tricky, false, 'unit-campaign', 7);
    expect(Object.hasOwn(failed.profile.mistakeDeck, 'constructor')).toBe(true);
    expect(failed.profile.mistakeDeck.constructor).toMatchObject({ failCount: 1, consecutiveReviewSuccesses: 0 });
  });
});

describe('finalizeSession', () => {
  it('actualiza xp, bestStreak, intentos, estrellas y precisión de la unidad', () => {
    const p0 = createInitialProfile();
    const r = finalizeSession(p0, { unitId: 'U4', correctCount: 8, totalCount: 10, xpEarned: 900, maxStreak: 5 });
    expect(r.accuracy).toBe(80);
    expect(r.stars).toBe(2);
    expect(r.profile.xp).toBe(900);
    expect(r.profile.bestStreak).toBe(5);
    expect(r.profile.units.U4).toMatchObject({ attempts: 1, bestStars: 2, bestAccuracy: 80 });
  });

  it('conserva los mejores valores ante una partida peor', () => {
    let p = createInitialProfile();
    p = finalizeSession(p, { unitId: 'U1', correctCount: 10, totalCount: 10, xpEarned: 100, maxStreak: 10 }).profile;
    p = finalizeSession(p, { unitId: 'U1', correctCount: 3, totalCount: 10, xpEarned: 50, maxStreak: 2 }).profile;
    expect(p.units.U1).toMatchObject({ attempts: 2, bestStars: 3, bestAccuracy: 100 });
    expect(p.bestStreak).toBe(10);
    expect(p.xp).toBe(150);
  });

  it('simulacros sin unitId sólo afectan totales globales', () => {
    const p0 = createInitialProfile();
    const r = finalizeSession(p0, { correctCount: 15, totalCount: 16, xpEarned: 2000, maxStreak: 12 });
    expect(r.profile.units).toEqual(p0.units);
    expect(r.profile.xp).toBe(2000);
    expect(r.stars).toBe(2);
  });

  it('entradas inválidas no corrompen el perfil', () => {
    const r = finalizeSession(createInitialProfile(), {
      unitId: 'U2',
      correctCount: 50,
      totalCount: 10,
      xpEarned: Number.NaN,
      maxStreak: -4,
    });
    expect(r.accuracy).toBe(100);
    expect(r.profile.xp).toBe(0);
    expect(r.profile.bestStreak).toBe(0);
  });

  it('sesión vacía no cuenta como intento', () => {
    const r = finalizeSession(createInitialProfile(), { unitId: 'U2', correctCount: 0, totalCount: 0, xpEarned: 0, maxStreak: 0 });
    expect(r.profile.units.U2.attempts).toBe(0);
  });
});
