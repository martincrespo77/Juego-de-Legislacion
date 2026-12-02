import { QUESTIONS_BY_ID } from '../data';
import type { MistakeEntry, PlayerProfile, Question, UnitId } from '../types/game';

export interface PendingMistake {
  readonly entry: MistakeEntry;
  readonly question: Question;
}

/**
 * Entradas del mazo que corresponden a preguntas existentes en el banco
 * (un perfil importado podría contener ids que el banco ya no tiene).
 * Orden: más fallos primero, luego menos progreso de dominio.
 */
export function pendingMistakes(profile: PlayerProfile): PendingMistake[] {
  const result: PendingMistake[] = [];
  for (const entry of Object.values(profile.mistakeDeck)) {
    const question = QUESTIONS_BY_ID.get(entry.questionId);
    if (question) result.push({ entry, question });
  }
  return result.sort(
    (a, b) =>
      b.entry.failCount - a.entry.failCount ||
      a.entry.consecutiveReviewSuccesses - b.entry.consecutiveReviewSuccesses ||
      a.question.id.localeCompare(b.question.id),
  );
}

export function countPendingByUnit(pending: readonly PendingMistake[], unitId: UnitId): number {
  return pending.filter((p) => p.question.unitId === unitId).length;
}
