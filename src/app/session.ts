import type { EvaluationResult, PreparedQuestion, SessionOptions, SessionSummary, UserAnswer, RankStatus, FinalizeResult } from '../engine';
import { UNITS_BY_ID } from '../data';
import type { GameMode, UnitId } from '../types/game';
import { stripDecorations } from '../ui/format';

export type TabId = 'campaign' | 'mistakes' | 'study' | 'glossary' | 'profile';

export interface ActiveSession {
  /** Identificador único por partida (protege el cierre contra doble conteo). */
  readonly id: number;
  readonly options: SessionOptions;
  readonly questions: readonly PreparedQuestion[];
}

export interface XpBreakdown {
  readonly base: number;
  readonly streak: number;
  readonly review: number;
  readonly total: number;
}

/** Registro inmutable de una respuesta ya corregida dentro de la partida. */
export interface AnswerRecord {
  readonly prepared: PreparedQuestion;
  readonly answer: UserAnswer;
  readonly evaluation: EvaluationResult;
  readonly xp: XpBreakdown;
  readonly masteredNow: boolean;
  /** Entrada del mazo luego de responder (null si la pregunta no está en el mazo). */
  readonly deckAfter: { readonly failCount: number; readonly consecutiveReviewSuccesses: number } | null;
}

export interface SessionResult {
  readonly session: ActiveSession;
  readonly records: readonly AnswerRecord[];
  readonly summary: SessionSummary;
  readonly finalize: FinalizeResult;
  readonly rankBefore: RankStatus;
  readonly rankAfter: RankStatus;
}

const MODE_TITLES: Readonly<Record<GameMode, string>> = {
  'unit-campaign': 'Partida de campaña',
  'unit-full': 'Unidad completa',
  'first-midterm-sim': 'Simulacro Primer Parcial',
  'final-sim': 'Simulacro Final Integrador',
  'mistake-review': 'Repaso del Mazo de Errores',
  'conceptual-oral': 'Práctica Conceptual y Esquemas (Oral)',
};

function unitLabel(unitId: UnitId): string {
  return `${unitId} · ${stripDecorations(UNITS_BY_ID[unitId].title)}`;
}

/** Título legible de una sesión. */
export function describeSession(options: SessionOptions): { readonly title: string; readonly subtitle: string } {
  const title = MODE_TITLES[options.mode];
  switch (options.mode) {
    case 'unit-campaign':
    case 'unit-full':
      return { title, subtitle: unitLabel(options.unitId) };
    case 'mistake-review':
      return { title, subtitle: options.unitId ? unitLabel(options.unitId) : 'Todas las unidades' };
    case 'conceptual-oral':
      return { title, subtitle: options.unitId ? unitLabel(options.unitId) : 'Definiciones, elementos y esquemas de todas las unidades' };
    case 'first-midterm-sim':
      return { title, subtitle: 'Unidades U1 a U5' };
    case 'final-sim':
      return { title, subtitle: 'Unidades U1 a U8' };
    default: {
      const unreachable: never = options;
      return unreachable;
    }
  }
}

/** Unidad a la que se imputan estrellas y precisión al cerrar (sólo modos por unidad). */
export function sessionUnit(options: SessionOptions): UnitId | undefined {
  return options.mode === 'unit-campaign' || options.mode === 'unit-full' ? options.unitId : undefined;
}
