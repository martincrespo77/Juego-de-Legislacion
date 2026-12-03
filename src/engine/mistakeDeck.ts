import type { GameMode, MistakeEntry, PlayerProfile, Question, Stars, UnitId, UnitProgress } from '../types/game';
import { calculateAccuracy, calculateStars } from './progression';

/** Aciertos consecutivos en modo repaso necesarios para graduar una pregunta del mazo. */
export const MASTERY_REQUIRED_STREAK = 2;

export interface OutcomeResult {
  readonly profile: PlayerProfile;
  /** true si esta respuesta graduó la pregunta del Mazo de Errores. */
  readonly masteredNow: boolean;
}

function appendUnique(list: readonly string[], id: string): readonly string[] {
  return list.includes(id) ? list : [...list, id];
}

/** Lectura segura (sólo propiedades propias; ignora la cadena de prototipos). */
export function getMistakeEntry(
  deck: Readonly<Record<string, MistakeEntry>>,
  questionId: string,
): MistakeEntry | undefined {
  return Object.hasOwn(deck, questionId) ? deck[questionId] : undefined;
}

function withoutKey(
  deck: Readonly<Record<string, MistakeEntry>>,
  key: string,
): Record<string, MistakeEntry> {
  const next: Record<string, MistakeEntry> = {};
  for (const [k, v] of Object.entries(deck)) {
    if (k !== key) next[k] = v;
  }
  return next;
}

/**
 * Registra el resultado de una respuesta.
 *
 * Reglas del Mazo de Errores:
 * - Un fallo (en cualquier modo) ingresa la pregunta al mazo o, si ya estaba,
 *   incrementa `failCount`, resetea `consecutiveReviewSuccesses` a 0 y actualiza `lastFailedAt`.
 * - Un acierto en `'mistake-review'` suma +1; al llegar a MASTERY_REQUIRED_STREAK la
 *   pregunta sale del mazo, se incrementa `totalMistakesMastered` y `masteredNow` es true.
 * - Un acierto fuera de `'mistake-review'` NO modifica la entrada del mazo: la graduación
 *   exige repaso consciente dentro del Mazo.
 */
export function recordQuestionOutcome(
  profile: PlayerProfile,
  question: Question,
  isCorrect: boolean,
  mode: GameMode,
  now: number,
): OutcomeResult {
  const unit = profile.units[question.unitId];
  const nextUnit: UnitProgress = {
    ...unit,
    answeredIds: appendUnique(unit.answeredIds, question.id),
    correctIds: isCorrect ? appendUnique(unit.correctIds, question.id) : unit.correctIds,
  };
  const units = { ...profile.units, [question.unitId]: nextUnit };
  const totals = {
    totalAnswered: profile.totalAnswered + 1,
    totalCorrect: profile.totalCorrect + (isCorrect ? 1 : 0),
  };

  const existing = getMistakeEntry(profile.mistakeDeck, question.id);

  if (!isCorrect) {
    const entry: MistakeEntry = {
      questionId: question.id,
      unitId: question.unitId,
      failCount: (existing?.failCount ?? 0) + 1,
      consecutiveReviewSuccesses: 0,
      lastFailedAt: Number.isFinite(now) ? now : 0,
    };
    return {
      profile: { ...profile, ...totals, units, mistakeDeck: { ...profile.mistakeDeck, [question.id]: entry } },
      masteredNow: false,
    };
  }

  if (!existing || mode !== 'mistake-review') {
    return { profile: { ...profile, ...totals, units }, masteredNow: false };
  }

  const successes = existing.consecutiveReviewSuccesses + 1;
  if (successes >= MASTERY_REQUIRED_STREAK) {
    return {
      profile: {
        ...profile,
        ...totals,
        units,
        totalMistakesMastered: profile.totalMistakesMastered + 1,
        mistakeDeck: withoutKey(profile.mistakeDeck, question.id),
      },
      masteredNow: true,
    };
  }

  return {
    profile: {
      ...profile,
      ...totals,
      units,
      mistakeDeck: {
        ...profile.mistakeDeck,
        [question.id]: { ...existing, consecutiveReviewSuccesses: successes },
      },
    },
    masteredNow: false,
  };
}

export interface SessionSummary {
  /** Unidad jugada en modos por unidad; omitida en simulacros y repaso. */
  readonly unitId?: UnitId;
  readonly correctCount: number;
  readonly totalCount: number;
  readonly xpEarned: number;
  /** Mejor racha alcanzada durante la sesión. */
  readonly maxStreak: number;
}

export interface FinalizeResult {
  readonly profile: PlayerProfile;
  readonly accuracy: number;
  readonly stars: Stars;
}

function safeCount(value: number): number {
  return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}

/**
 * Cierra una sesión: suma XP, actualiza mejor racha y, si la sesión fue de una
 * unidad, sus intentos, mejores estrellas y mejor precisión.
 */
export function finalizeSession(profile: PlayerProfile, summary: SessionSummary): FinalizeResult {
  const total = safeCount(summary.totalCount);
  const correct = Math.min(safeCount(summary.correctCount), total);
  const accuracy = calculateAccuracy(correct, total);
  const stars = calculateStars(accuracy);

  const base: PlayerProfile = {
    ...profile,
    xp: profile.xp + safeCount(summary.xpEarned),
    bestStreak: Math.max(profile.bestStreak, safeCount(summary.maxStreak)),
  };

  if (summary.unitId === undefined || total === 0) {
    return { profile: base, accuracy, stars };
  }

  const unit = profile.units[summary.unitId];
  const nextUnit: UnitProgress = {
    ...unit,
    attempts: unit.attempts + 1,
    bestStars: stars > unit.bestStars ? stars : unit.bestStars,
    bestAccuracy: Math.max(unit.bestAccuracy, accuracy),
  };
  return {
    profile: { ...base, units: { ...base.units, [summary.unitId]: nextUnit } },
    accuracy,
    stars,
  };
}
