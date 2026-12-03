import {
  FIRST_MIDTERM_UNIT_IDS,
  UNIT_IDS,
  type MistakeEntry,
  type PlayerProfile,
  type Question,
  type UnitId,
} from '../types/game';
import { getMistakeEntry } from './mistakeDeck';
import { type Rng, shuffle, shuffleAvoidingOriginal } from './random';

export const UNIT_CAMPAIGN_SIZE = 10;
export const FIRST_MIDTERM_SIM_SIZE = 15;
export const FIRST_MIDTERM_PER_UNIT = 3;
export const FINAL_SIM_SIZE = 16;
export const FINAL_SIM_PER_UNIT = 2;
export const MISTAKE_REVIEW_SIZE = 12;
export const CONCEPTUAL_ORAL_SIZE = 14;

export type SessionOptions =
  | {
      readonly mode: 'unit-campaign' | 'unit-full';
      readonly unitId: UnitId;
      /** Si se omite, se usa `profile.onlyFirstMidtermFilter`. */
      readonly onlyFirstMidterm?: boolean;
    }
  | { readonly mode: 'first-midterm-sim' }
  | { readonly mode: 'final-sim' }
  | {
      readonly mode: 'mistake-review';
      readonly unitId?: UnitId;
      /** Si se omite, se usa `profile.onlyFirstMidtermFilter`. */
      readonly onlyFirstMidterm?: boolean;
    }
  | {
      /** Entrenamiento para el oral: definiciones, elementos, clasificaciones y esquemas. */
      readonly mode: 'conceptual-oral';
      /** Si se omite, reparte entre todas las unidades aplicables. */
      readonly unitId?: UnitId;
      /** Si se omite, se usa `profile.onlyFirstMidtermFilter`. */
      readonly onlyFirstMidterm?: boolean;
    };

/**
 * Pregunta lista para presentar. El banco nunca se muta: la presentación se
 * describe con `displayOrder`, una permutación de índices canónicos.
 * - multiple-choice / case-study / diagram-complete: permutación de 0..3 sobre `options`.
 * - true-false: permutación de 0..2 sobre `justifications`.
 * - order-sequence: permutación de los índices de `items` que nunca coincide con
 *   el orden resuelto (si hay al menos 2 ítems distintos).
 * La posición mostrada `p` corresponde al índice canónico `displayOrder[p]`.
 */
export interface PreparedQuestion {
  readonly question: Question;
  readonly displayOrder: readonly number[];
}

function range(n: number): number[] {
  return Array.from({ length: n }, (_, i) => i);
}

export function prepareQuestion(question: Question, rng: Rng = Math.random): PreparedQuestion {
  switch (question.type) {
    case 'multiple-choice':
    case 'case-study':
    case 'diagram-complete':
      return { question, displayOrder: shuffle(range(question.options.length), rng) };
    case 'true-false':
      return { question, displayOrder: shuffle(range(question.justifications.length), rng) };
    case 'order-sequence': {
      const items = question.items;
      const displayOrder = shuffleAvoidingOriginal(range(items.length), rng, (a, b) => items[a] === items[b]);
      return { question, displayOrder };
    }
    default: {
      const unreachable: never = question;
      return unreachable;
    }
  }
}

/** Traduce una posición mostrada al índice canónico. Devuelve undefined si está fuera de rango. */
export function toCanonicalIndex(prepared: PreparedQuestion, displayedPosition: number): number | undefined {
  return prepared.displayOrder[displayedPosition];
}

/** Elimina ids duplicados (conserva la primera aparición). */
function uniqueById(questions: readonly Question[]): Question[] {
  const seen = new Set<string>();
  const result: Question[] = [];
  for (const q of questions) {
    if (!seen.has(q.id)) {
      seen.add(q.id);
      result.push(q);
    }
  }
  return result;
}

/** Aplica el filtro ★ Primer Parcial sólo si la unidad tiene preguntas marcadas. */
function applyFirstMidtermFilter(pool: readonly Question[], enabled: boolean): readonly Question[] {
  if (!enabled) return pool;
  const marked = pool.filter((q) => q.isFirstMidterm);
  return marked.length > 0 ? marked : pool;
}

function buildCampaign(
  pool: readonly Question[],
  profile: PlayerProfile,
  unitId: UnitId,
  rng: Rng,
): Question[] {
  const answered = new Set(profile.units[unitId].answeredIds);
  const inDeck: Question[] = [];
  const unanswered: Question[] = [];
  const rest: Question[] = [];
  for (const q of pool) {
    if (getMistakeEntry(profile.mistakeDeck, q.id)) inDeck.push(q);
    else if (!answered.has(q.id)) unanswered.push(q);
    else rest.push(q);
  }
  const prioritized = [...shuffle(inDeck, rng), ...shuffle(unanswered, rng), ...shuffle(rest, rng)];
  return shuffle(prioritized.slice(0, UNIT_CAMPAIGN_SIZE), rng);
}

/**
 * Toma `perUnit` preguntas de cada unidad; si alguna no alcanza, completa
 * en ronda con los sobrantes de las demás hasta `total` o hasta agotar.
 */
function distributeAcrossUnits(
  pool: readonly Question[],
  units: readonly UnitId[],
  perUnit: number,
  total: number,
  rng: Rng,
): Question[] {
  const buckets = units.map((unitId) => shuffle(pool.filter((q) => q.unitId === unitId), rng));
  const selected: Question[] = [];
  for (const bucket of buckets) selected.push(...bucket.splice(0, perUnit));

  let progressed = true;
  while (selected.length < total && progressed) {
    progressed = false;
    for (const bucket of buckets) {
      if (selected.length >= total) break;
      const next = bucket.shift();
      if (next) {
        selected.push(next);
        progressed = true;
      }
    }
  }
  return shuffle(selected.slice(0, total), rng);
}

function compareMistakes(a: MistakeEntry, b: MistakeEntry): number {
  return (
    b.failCount - a.failCount ||
    a.consecutiveReviewSuccesses - b.consecutiveReviewSuccesses ||
    a.lastFailedAt - b.lastFailedAt ||
    a.questionId.localeCompare(b.questionId)
  );
}

function buildMistakeReview(
  bank: readonly Question[],
  profile: PlayerProfile,
  unitId: UnitId | undefined,
  onlyFirstMidterm: boolean,
): Question[] {
  const byId = new Map(bank.map((q) => [q.id, q] as const));
  const candidates: { entry: MistakeEntry; question: Question }[] = [];
  for (const entry of Object.values(profile.mistakeDeck)) {
    const question = byId.get(entry.questionId);
    if (!question) continue;
    if (unitId !== undefined && question.unitId !== unitId) continue;
    if (onlyFirstMidterm && !question.isFirstMidterm) continue;
    candidates.push({ entry, question });
  }
  candidates.sort((a, b) => compareMistakes(a.entry, b.entry));
  return candidates.slice(0, MISTAKE_REVIEW_SIZE).map((c) => c.question);
}

/** Indicios de una consigna conceptual (definición, elementos, clasificación, distinción). */
const CONCEPTUAL_PATTERN =
  /concepto|defini|element|clasifica|caracter|diferencia|distin|qué es|pilares|causas|tipos|clases|requisitos|naturaleza|principio|fuentes|esquema/i;

/**
 * Nivel conceptual de una pregunta para el examen oral:
 * 0 esquemas · 1 MC/VF conceptuales · 2 otras MC/VF · 3 secuencias · 4 casos prácticos.
 * Los niveles 0 y 1 comparten la máxima prioridad (se alternan); del 2 en adelante son respaldo.
 */
export function conceptualTier(question: Question): 0 | 1 | 2 | 3 | 4 {
  switch (question.type) {
    case 'diagram-complete':
      return 0;
    case 'multiple-choice':
    case 'true-false': {
      const text = `${question.topic} ${question.prompt} ${question.type === 'true-false' ? question.statement : ''}`;
      return CONCEPTUAL_PATTERN.test(text) ? 1 : 2;
    }
    case 'order-sequence':
      return 3;
    case 'case-study':
      return 4;
    default: {
      const unreachable: never = question;
      return unreachable;
    }
  }
}

/** Alterna un elemento de cada lista (empezando por la primera); el sobrante de la más larga va al final. */
function interleave<T>(first: readonly T[], second: readonly T[]): T[] {
  const length = Math.max(first.length, second.length);
  return range(length).flatMap((i) => [...first.slice(i, i + 1), ...second.slice(i, i + 1)]);
}

/**
 * Ordena para el oral, barajando dentro de cada nivel: esquemas y MC/VF
 * conceptuales alternados (niveles 0 y 1), y después los niveles 2, 3 y 4 como
 * respaldo. Sin la alternancia, un banco con muchos esquemas dejaría sin lugar a
 * las preguntas conceptuales en la ronda global.
 */
function rankConceptual(pool: readonly Question[], rng: Rng): Question[] {
  const shuffled = shuffle(pool, rng);
  const ofTier = (tier: ReturnType<typeof conceptualTier>) => shuffled.filter((q) => conceptualTier(q) === tier);
  return [...interleave(ofTier(0), ofTier(1)), ...ofTier(2), ...ofTier(3), ...ofTier(4)];
}

function buildConceptualOral(
  bank: readonly Question[],
  unitId: UnitId | undefined,
  onlyFirstMidterm: boolean,
  rng: Rng,
): Question[] {
  if (unitId !== undefined) {
    const pool = applyFirstMidtermFilter(bank.filter((q) => q.unitId === unitId), onlyFirstMidterm);
    return shuffle(rankConceptual(pool, rng).slice(0, CONCEPTUAL_ORAL_SIZE), rng);
  }
  // Global: reparto en ronda entre unidades (orden de unidades al azar para no favorecer siempre a U1).
  const units: readonly UnitId[] = onlyFirstMidterm ? FIRST_MIDTERM_UNIT_IDS : UNIT_IDS;
  const buckets = shuffle(units, rng).map((id) =>
    rankConceptual(applyFirstMidtermFilter(bank.filter((q) => q.unitId === id), onlyFirstMidterm), rng),
  );
  const selected: Question[] = [];
  let progressed = true;
  while (selected.length < CONCEPTUAL_ORAL_SIZE && progressed) {
    progressed = false;
    for (const bucket of buckets) {
      if (selected.length >= CONCEPTUAL_ORAL_SIZE) break;
      const next = bucket.shift();
      if (next) {
        selected.push(next);
        progressed = true;
      }
    }
  }
  return shuffle(selected, rng);
}

export function selectSessionQuestions(
  allQuestions: readonly Question[],
  profile: PlayerProfile,
  options: SessionOptions,
  rng: Rng = Math.random,
): Question[] {
  const bank = uniqueById(allQuestions);
  switch (options.mode) {
    case 'unit-campaign':
    case 'unit-full': {
      const onlyFirst = options.onlyFirstMidterm ?? profile.onlyFirstMidtermFilter;
      const pool = applyFirstMidtermFilter(
        bank.filter((q) => q.unitId === options.unitId),
        onlyFirst,
      );
      return options.mode === 'unit-full' ? shuffle(pool, rng) : buildCampaign(pool, profile, options.unitId, rng);
    }
    case 'first-midterm-sim':
      return distributeAcrossUnits(
        bank.filter((q) => q.isFirstMidterm),
        FIRST_MIDTERM_UNIT_IDS,
        FIRST_MIDTERM_PER_UNIT,
        FIRST_MIDTERM_SIM_SIZE,
        rng,
      );
    case 'final-sim':
      return distributeAcrossUnits(bank, UNIT_IDS, FINAL_SIM_PER_UNIT, FINAL_SIM_SIZE, rng);
    case 'mistake-review':
      return buildMistakeReview(
        bank,
        profile,
        options.unitId,
        options.onlyFirstMidterm ?? profile.onlyFirstMidtermFilter,
      );
    case 'conceptual-oral':
      return buildConceptualOral(
        bank,
        options.unitId,
        options.onlyFirstMidterm ?? profile.onlyFirstMidtermFilter,
        rng,
      );
    default: {
      const unreachable: never = options;
      return unreachable;
    }
  }
}

/** Construye la sesión: selecciona preguntas y prepara su orden de presentación. */
export function buildSessionQuestions(
  allQuestions: readonly Question[],
  profile: PlayerProfile,
  options: SessionOptions,
  rng: Rng = Math.random,
): PreparedQuestion[] {
  return selectSessionQuestions(allQuestions, profile, options, rng).map((q) => prepareQuestion(q, rng));
}

