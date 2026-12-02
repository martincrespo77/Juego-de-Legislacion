import type { Difficulty, GameMode, Stars } from '../types/game';

export const XP_BY_DIFFICULTY: Readonly<Record<Difficulty, number>> = { 1: 100, 2: 150, 3: 200 };
export const STREAK_BONUS_PER_STEP = 20;
export const STREAK_BONUS_CAP = 100;
export const MISTAKE_REVIEW_BONUS = 50;

function safeNonNegative(value: number): number {
  return Number.isFinite(value) && value > 0 ? value : 0;
}

/** Bonus por racha: `min(currentStreak * 20, 100)`. Valores inválidos cuentan como 0. */
export function streakBonus(currentStreak: number): number {
  return Math.min(Math.floor(safeNonNegative(currentStreak)) * STREAK_BONUS_PER_STEP, STREAK_BONUS_CAP);
}

export interface XpInput {
  readonly difficulty: Difficulty;
  readonly isCorrect: boolean;
  /**
   * Aciertos consecutivos acumulados ANTES de esta respuesta.
   * El primer acierto de una racha no recibe bonus; el segundo recibe +20, etc.
   */
  readonly currentStreak: number;
  readonly mode: GameMode;
}

/** XP otorgada por una respuesta. Una respuesta incorrecta otorga 0. */
export function calculateAnswerXp(input: XpInput): number {
  if (!input.isCorrect) return 0;
  const reviewBonus = input.mode === 'mistake-review' ? MISTAKE_REVIEW_BONUS : 0;
  return XP_BY_DIFFICULTY[input.difficulty] + streakBonus(input.currentStreak) + reviewBonus;
}

/** Porcentaje de aciertos (0..100). Con 0 respuestas devuelve 0. */
export function calculateAccuracy(correct: number, total: number): number {
  const t = safeNonNegative(total);
  if (t === 0) return 0;
  const c = Math.min(safeNonNegative(correct), t);
  return (c / t) * 100;
}

/** `< 60 -> 0`, `60..79.99 -> 1`, `80..94.99 -> 2`, `>= 95 -> 3`. NaN cuenta como 0. */
export function calculateStars(accuracyPercent: number): Stars {
  if (!(accuracyPercent >= 60)) return 0;
  if (accuracyPercent < 80) return 1;
  if (accuracyPercent < 95) return 2;
  return 3;
}

export interface Rank {
  readonly level: number;
  readonly title: string;
  readonly minXp: number;
}

export const RANKS: readonly Rank[] = [
  { level: 1, title: 'Cadete de Ingeniería', minXp: 0 },
  { level: 2, title: 'Auxiliar Técnico Legal', minXp: 600 },
  { level: 3, title: 'Sobrestante de Obra', minXp: 1500 },
  { level: 4, title: 'Director de Licitaciones', minXp: 3000 },
  { level: 5, title: 'Auditor de Contratos', minXp: 5000 },
  { level: 6, title: 'Perito Ingeniero Consultor', minXp: 8000 },
];

export interface RankStatus {
  readonly current: Rank;
  /** `null` en el rango máximo. */
  readonly next: Rank | null;
  /** Progreso 0..100 desde el rango actual hasta el siguiente (100 en el rango máximo). */
  readonly progressPercent: number;
  /** XP faltante para el siguiente rango (0 en el rango máximo). */
  readonly xpToNext: number;
}

export function getPlayerRank(xp: number): RankStatus {
  const safeXp = safeNonNegative(xp);
  let index = 0;
  for (let i = 0; i < RANKS.length; i++) {
    const rank = RANKS[i];
    if (rank && safeXp >= rank.minXp) index = i;
  }
  const current = RANKS[index] as Rank;
  const next = RANKS[index + 1] ?? null;
  if (!next) return { current, next: null, progressPercent: 100, xpToNext: 0 };
  const span = next.minXp - current.minXp;
  const progressPercent = Math.min(100, ((safeXp - current.minXp) / span) * 100);
  return { current, next, progressPercent, xpToNext: next.minXp - safeXp };
}
