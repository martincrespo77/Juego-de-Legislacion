import {
  UNIT_IDS,
  isUnitId,
  type MistakeEntry,
  type PlayerProfile,
  type Stars,
  type UnitId,
  type UnitProgress,
} from '../types/game';
import { MASTERY_REQUIRED_STREAK } from './mistakeDeck';

export const STORAGE_KEY = 'legislacion_fie_profile_v1';

/** Longitud máxima (en caracteres UTF-16) aceptada para un JSON persistido o importado. */
export const MAX_IMPORT_CHARS = 512 * 1024;
/** Tope de ids almacenados por lista (answeredIds / correctIds) y de entradas del mazo. */
export const MAX_IDS_PER_LIST = 5000;

/**
 * Ids válidos: alfanuméricos ASCII y `_ . : -`, de 1 a 64 caracteres.
 * CONTRATO: todo `Question.id` del banco debe cumplir `isSafeId`; de lo contrario,
 * su progreso se descartaría al recargar el perfil. El validador del banco debe usarlo.
 */
const ID_PATTERN = /^[A-Za-z0-9_.:-]{1,64}$/;
const FORBIDDEN_KEYS: ReadonlySet<string> = new Set(['__proto__', 'constructor', 'prototype']);

export function isSafeId(value: unknown): value is string {
  return typeof value === 'string' && ID_PATTERN.test(value) && !FORBIDDEN_KEYS.has(value);
}

export function createInitialUnitProgress(unitId: UnitId): UnitProgress {
  return { unitId, attempts: 0, bestStars: 0, bestAccuracy: 0, answeredIds: [], correctIds: [] };
}

/**
 * Construye un registro exhaustivo por unidad. Único cast del módulo: es seguro
 * porque el bucle asigna todas las claves de UNIT_IDS antes de devolverlo.
 */
function buildUnitRecord(make: (unitId: UnitId) => UnitProgress): Record<UnitId, UnitProgress> {
  const record = {} as Record<UnitId, UnitProgress>;
  for (const id of UNIT_IDS) record[id] = make(id);
  return record;
}

export function createInitialProfile(): PlayerProfile {
  const units = buildUnitRecord(createInitialUnitProgress);
  return {
    version: 1,
    xp: 0,
    bestStreak: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    totalMistakesMastered: 0,
    onlyFirstMidtermFilter: false,
    units,
    mistakeDeck: {},
  };
}

// ---------------------------------------------------------------------------
// Validación estructural profunda
// ---------------------------------------------------------------------------

type PlainObject = Record<string, unknown>;

function isPlainObject(value: unknown): value is PlainObject {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const proto: unknown = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

/** Lee una propiedad propia (nunca heredada). */
function own(obj: PlainObject, key: string): unknown {
  return Object.hasOwn(obj, key) ? obj[key] : undefined;
}

class Sanitizer {
  readonly issues: string[] = [];

  count(value: unknown, path: string): number {
    if (typeof value === 'number' && Number.isSafeInteger(value) && value >= 0) return value;
    this.issues.push(`${path}: se esperaba un entero no negativo`);
    return 0;
  }

  timestamp(value: unknown, path: string): number {
    if (typeof value === 'number' && Number.isFinite(value) && value >= 0) return value;
    this.issues.push(`${path}: marca de tiempo inválida`);
    return 0;
  }

  percent(value: unknown, path: string): number {
    if (typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100) return value;
    this.issues.push(`${path}: se esperaba un porcentaje entre 0 y 100`);
    return 0;
  }

  stars(value: unknown, path: string): Stars {
    if (value === 0 || value === 1 || value === 2 || value === 3) return value;
    this.issues.push(`${path}: estrellas fuera de rango`);
    return 0;
  }

  bool(value: unknown, path: string): boolean {
    if (typeof value === 'boolean') return value;
    this.issues.push(`${path}: se esperaba un booleano`);
    return false;
  }

  idList(value: unknown, path: string): string[] {
    if (!Array.isArray(value)) {
      this.issues.push(`${path}: se esperaba una lista`);
      return [];
    }
    const result = new Set<string>();
    for (const item of value) {
      if (!isSafeId(item)) {
        this.issues.push(`${path}: id inválido descartado`);
        continue;
      }
      if (result.size >= MAX_IDS_PER_LIST) {
        this.issues.push(`${path}: lista truncada a ${MAX_IDS_PER_LIST}`);
        break;
      }
      result.add(item);
    }
    return [...result];
  }

  unit(value: unknown, unitId: UnitId): UnitProgress {
    const path = `units.${unitId}`;
    if (!isPlainObject(value)) {
      this.issues.push(`${path}: unidad faltante o inválida`);
      return createInitialUnitProgress(unitId);
    }
    if (own(value, 'unitId') !== unitId) this.issues.push(`${path}.unitId: no coincide`);
    const answeredIds = this.idList(own(value, 'answeredIds'), `${path}.answeredIds`);
    const answeredSet = new Set(answeredIds);
    const rawCorrect = this.idList(own(value, 'correctIds'), `${path}.correctIds`);
    const correctIds = rawCorrect.filter((id) => answeredSet.has(id));
    if (correctIds.length !== rawCorrect.length) {
      this.issues.push(`${path}.correctIds: contiene ids no respondidos`);
    }
    return {
      unitId,
      attempts: this.count(own(value, 'attempts'), `${path}.attempts`),
      bestStars: this.stars(own(value, 'bestStars'), `${path}.bestStars`),
      bestAccuracy: this.percent(own(value, 'bestAccuracy'), `${path}.bestAccuracy`),
      answeredIds,
      correctIds,
    };
  }

  units(value: unknown): Record<UnitId, UnitProgress> {
    const source: PlainObject = isPlainObject(value) ? value : {};
    if (!isPlainObject(value)) this.issues.push('units: se esperaba un objeto');
    const result = buildUnitRecord((id) => this.unit(own(source, id), id));
    for (const key of Object.keys(source)) {
      if (!isUnitId(key)) this.issues.push(`units.${key}: unidad desconocida descartada`);
    }
    return result;
  }

  mistakeEntry(key: string, value: unknown): MistakeEntry | null {
    const path = `mistakeDeck.${key}`;
    if (!isSafeId(key) || !isPlainObject(value)) {
      this.issues.push(`${path}: entrada inválida descartada`);
      return null;
    }
    const unitId = own(value, 'unitId');
    if (own(value, 'questionId') !== key || !isUnitId(unitId)) {
      this.issues.push(`${path}: questionId/unitId inválidos, entrada descartada`);
      return null;
    }
    const failCount = this.count(own(value, 'failCount'), `${path}.failCount`);
    if (failCount < 1) {
      this.issues.push(`${path}: failCount debe ser al menos 1, entrada descartada`);
      return null;
    }
    const successes = this.count(own(value, 'consecutiveReviewSuccesses'), `${path}.consecutiveReviewSuccesses`);
    if (successes >= MASTERY_REQUIRED_STREAK) {
      // Una entrada con la racha completa ya debería haberse graduado del mazo.
      this.issues.push(`${path}.consecutiveReviewSuccesses: excede el máximo pendiente`);
    }
    return {
      questionId: key,
      unitId,
      failCount,
      consecutiveReviewSuccesses: Math.min(successes, MASTERY_REQUIRED_STREAK - 1),
      lastFailedAt: this.timestamp(own(value, 'lastFailedAt'), `${path}.lastFailedAt`),
    };
  }

  mistakeDeck(value: unknown): Record<string, MistakeEntry> {
    if (!isPlainObject(value)) {
      this.issues.push('mistakeDeck: se esperaba un objeto');
      return {};
    }
    const result: Record<string, MistakeEntry> = {};
    let kept = 0;
    for (const key of Object.keys(value)) {
      if (kept >= MAX_IDS_PER_LIST) {
        this.issues.push('mistakeDeck: truncado');
        break;
      }
      const entry = this.mistakeEntry(key, value[key]);
      if (entry) {
        result[key] = entry;
        kept++;
      }
    }
    return result;
  }

  profile(value: unknown): PlayerProfile {
    if (!isPlainObject(value)) {
      this.issues.push('perfil: se esperaba un objeto');
      return createInitialProfile();
    }
    if (own(value, 'version') !== 1) this.issues.push('version: se esperaba 1');
    const totalAnswered = this.count(own(value, 'totalAnswered'), 'totalAnswered');
    let totalCorrect = this.count(own(value, 'totalCorrect'), 'totalCorrect');
    if (totalCorrect > totalAnswered) {
      this.issues.push('totalCorrect: mayor que totalAnswered');
      totalCorrect = totalAnswered;
    }
    return {
      version: 1,
      xp: this.count(own(value, 'xp'), 'xp'),
      bestStreak: this.count(own(value, 'bestStreak'), 'bestStreak'),
      totalAnswered,
      totalCorrect,
      totalMistakesMastered: this.count(own(value, 'totalMistakesMastered'), 'totalMistakesMastered'),
      onlyFirstMidtermFilter: this.bool(own(value, 'onlyFirstMidtermFilter'), 'onlyFirstMidtermFilter'),
      units: this.units(own(value, 'units')),
      mistakeDeck: this.mistakeDeck(own(value, 'mistakeDeck')),
    };
  }
}

export interface SanitizeResult {
  /** Perfil siempre válido, construido campo a campo (nunca reutiliza objetos de entrada). */
  readonly profile: PlayerProfile;
  /** Problemas detectados; vacío si la entrada era íntegramente válida. */
  readonly issues: readonly string[];
}

/** Valida y reconstruye un perfil desde datos no confiables. Nunca lanza. */
export function sanitizeProfile(raw: unknown): SanitizeResult {
  const sanitizer = new Sanitizer();
  const profile = sanitizer.profile(raw);
  return { profile, issues: sanitizer.issues };
}

function safeParse(raw: string): { ok: true; value: unknown } | { ok: false } {
  try {
    return { ok: true, value: JSON.parse(raw) as unknown };
  } catch {
    return { ok: false };
  }
}

function resolveStorage(storage: Storage | undefined): Storage | null {
  if (storage) return storage;
  try {
    return typeof globalThis.localStorage === 'undefined' ? null : globalThis.localStorage;
  } catch {
    return null;
  }
}

/**
 * Carga el perfil persistido. Ante JSON inválido o datos corruptos, rescata los
 * campos válidos y reemplaza el resto por valores iniciales. Nunca lanza.
 */
export function loadProfile(storage?: Storage): PlayerProfile {
  const target = resolveStorage(storage);
  if (!target) return createInitialProfile();
  let raw: string | null;
  try {
    raw = target.getItem(STORAGE_KEY);
  } catch {
    return createInitialProfile();
  }
  if (raw === null || raw.length > MAX_IMPORT_CHARS) return createInitialProfile();
  const parsed = safeParse(raw);
  if (!parsed.ok) return createInitialProfile();
  return sanitizeProfile(parsed.value).profile;
}

/**
 * Persiste el perfil. La persistencia es "best effort": si el almacenamiento no
 * está disponible o se excede la cuota, el error se ignora y el juego continúa.
 */
export function saveProfile(profile: PlayerProfile, storage?: Storage): void {
  const target = resolveStorage(storage);
  if (!target) return;
  try {
    target.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Cuota excedida o almacenamiento bloqueado: no se interrumpe el juego.
  }
}

export function exportProfileJson(profile: PlayerProfile): string {
  return JSON.stringify(sanitizeProfile(profile).profile, null, 2);
}

/**
 * Importa un perfil de forma estricta: a diferencia de `loadProfile`, cualquier
 * inconsistencia rechaza la importación en lugar de corregirla en silencio.
 */
export function importProfileJson(
  raw: string,
): { ok: true; profile: PlayerProfile } | { ok: false; error: string } {
  if (typeof raw !== 'string' || raw.trim() === '') return { ok: false, error: 'El archivo está vacío.' };
  if (raw.length > MAX_IMPORT_CHARS) return { ok: false, error: 'El archivo supera el tamaño máximo permitido.' };
  const parsed = safeParse(raw);
  if (!parsed.ok) return { ok: false, error: 'El archivo no contiene JSON válido.' };
  const { profile, issues } = sanitizeProfile(parsed.value);
  if (issues.length > 0) {
    const detail = issues.slice(0, 3).join('; ');
    const more = issues.length > 3 ? ` (+${issues.length - 3} más)` : '';
    return { ok: false, error: `Perfil inválido: ${detail}${more}` };
  }
  return { ok: true, profile };
}
