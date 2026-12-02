import { describe, expect, it } from 'vitest';
import { UNIT_IDS } from '../../types/game';
import { recordQuestionOutcome } from '../mistakeDeck';
import {
  MAX_IMPORT_CHARS,
  STORAGE_KEY,
  createInitialProfile,
  exportProfileJson,
  importProfileJson,
  isSafeId,
  loadProfile,
  saveProfile,
  sanitizeProfile,
} from '../storage';
import { mcQuestion } from './fixtures';

class MemoryStorage implements Storage {
  private data = new Map<string, string>();
  get length(): number {
    return this.data.size;
  }
  clear(): void {
    this.data.clear();
  }
  getItem(key: string): string | null {
    return this.data.get(key) ?? null;
  }
  key(index: number): string | null {
    return [...this.data.keys()][index] ?? null;
  }
  removeItem(key: string): void {
    this.data.delete(key);
  }
  setItem(key: string, value: string): void {
    this.data.set(key, value);
  }
}

function sampleProfile() {
  let p = createInitialProfile();
  p = recordQuestionOutcome(p, mcQuestion({ id: 'U1-a', unitId: 'U1' }), true, 'unit-campaign', 10).profile;
  p = recordQuestionOutcome(p, mcQuestion({ id: 'U3-b', unitId: 'U3' }), false, 'unit-campaign', 20).profile;
  return { ...p, xp: 1234, bestStreak: 4, onlyFirstMidtermFilter: true };
}

describe('isSafeId (contrato de ids del banco)', () => {
  it('acepta ids típicos del banco', () => {
    for (const id of ['U1-MC-001', 'u8_caso.3', 'U2:vf:10', 'a']) expect(isSafeId(id)).toBe(true);
  });
  it('rechaza ids con espacios, acentos, vacíos, largos o reservados', () => {
    for (const id of ['U1 01', 'unión', '', 'x'.repeat(65), '__proto__', 'constructor', 'prototype', 5, null]) {
      expect(isSafeId(id)).toBe(false);
    }
  });
});

describe('createInitialProfile', () => {
  it('tiene las 8 unidades y valores en cero', () => {
    const p = createInitialProfile();
    expect(p.version).toBe(1);
    expect(Object.keys(p.units)).toEqual([...UNIT_IDS]);
    expect(p.mistakeDeck).toEqual({});
    expect(sanitizeProfile(p).issues).toEqual([]);
  });
});

describe('saveProfile / loadProfile', () => {
  it('persiste y recupera bajo la clave legislacion_fie_profile_v1', () => {
    const storage = new MemoryStorage();
    const p = sampleProfile();
    saveProfile(p, storage);
    expect(storage.getItem(STORAGE_KEY)).not.toBeNull();
    expect(STORAGE_KEY).toBe('legislacion_fie_profile_v1');
    expect(loadProfile(storage)).toEqual(p);
  });

  it('sin datos devuelve el perfil inicial', () => {
    expect(loadProfile(new MemoryStorage())).toEqual(createInitialProfile());
  });

  it('usa localStorage por defecto (jsdom)', () => {
    const p = sampleProfile();
    saveProfile(p);
    expect(loadProfile()).toEqual(p);
  });

  it.each(['{', 'null', '42', '"hola"', '[]', 'undefined', ''])('JSON corrupto %j => perfil inicial', (raw) => {
    const storage = new MemoryStorage();
    storage.setItem(STORAGE_KEY, raw);
    expect(loadProfile(storage)).toEqual(createInitialProfile());
  });

  it('rescata campos válidos y reconstruye unidades faltantes', () => {
    const storage = new MemoryStorage();
    const p = sampleProfile();
    const raw = JSON.parse(JSON.stringify(p)) as { units: Record<string, unknown> };
    delete raw.units.U7;
    storage.setItem(STORAGE_KEY, JSON.stringify(raw));
    const loaded = loadProfile(storage);
    expect(loaded.xp).toBe(1234);
    expect(loaded.units.U7).toEqual(createInitialProfile().units.U7);
    expect(loaded.units.U1.correctIds).toEqual(['U1-a']);
  });

  it('corrige tipos corruptos, negativos y NaN sin lanzar', () => {
    const storage = new MemoryStorage();
    const raw = JSON.parse(JSON.stringify(sampleProfile())) as Record<string, unknown>;
    raw.xp = -50;
    raw.bestStreak = 'muchos';
    raw.totalAnswered = 1.5;
    raw.onlyFirstMidtermFilter = 'si';
    (raw.units as Record<string, Record<string, unknown>>).U1 = {
      unitId: 'U1',
      attempts: Number.NaN, // serializa como null
      bestStars: 7,
      bestAccuracy: 400,
      answeredIds: ['ok-id', 5, '<script>'],
      correctIds: 'nope',
    };
    storage.setItem(STORAGE_KEY, JSON.stringify(raw));
    const loaded = loadProfile(storage);
    expect(loaded.xp).toBe(0);
    expect(loaded.bestStreak).toBe(0);
    expect(loaded.totalAnswered).toBe(0);
    expect(loaded.totalCorrect).toBe(0);
    expect(loaded.onlyFirstMidtermFilter).toBe(false);
    expect(loaded.units.U1).toEqual({
      unitId: 'U1',
      attempts: 0,
      bestStars: 0,
      bestAccuracy: 0,
      answeredIds: ['ok-id'],
      correctIds: [],
    });
  });

  it('descarta entradas del mazo inválidas o inconsistentes', () => {
    const raw = JSON.parse(JSON.stringify(sampleProfile())) as { mistakeDeck: Record<string, unknown> };
    raw.mistakeDeck.mismatch = { questionId: 'otra', unitId: 'U1', failCount: 1, consecutiveReviewSuccesses: 0, lastFailedAt: 1 };
    raw.mistakeDeck.badunit = { questionId: 'badunit', unitId: 'U9', failCount: 1, consecutiveReviewSuccesses: 0, lastFailedAt: 1 };
    raw.mistakeDeck.zero = { questionId: 'zero', unitId: 'U1', failCount: 0, consecutiveReviewSuccesses: 0, lastFailedAt: 1 };
    raw.mistakeDeck.overflow = { questionId: 'overflow', unitId: 'U2', failCount: 2, consecutiveReviewSuccesses: 9, lastFailedAt: 1 };
    const { profile, issues } = sanitizeProfile(raw);
    expect(Object.keys(profile.mistakeDeck).sort()).toEqual(['U3-b', 'overflow']);
    expect(profile.mistakeDeck.overflow?.consecutiveReviewSuccesses).toBe(1);
    expect(issues.length).toBeGreaterThanOrEqual(4);
  });

  it('almacenamiento que lanza excepciones no rompe la carga ni el guardado', () => {
    const hostile = new MemoryStorage();
    hostile.getItem = () => {
      throw new Error('SecurityError');
    };
    hostile.setItem = () => {
      throw new Error('QuotaExceededError');
    };
    expect(loadProfile(hostile)).toEqual(createInitialProfile());
    expect(() => saveProfile(createInitialProfile(), hostile)).not.toThrow();
  });

  it('ignora payloads gigantes', () => {
    const storage = new MemoryStorage();
    storage.setItem(STORAGE_KEY, ' '.repeat(MAX_IMPORT_CHARS + 1));
    expect(loadProfile(storage)).toEqual(createInitialProfile());
  });
});

describe('inyección de propiedades maliciosas', () => {
  it('__proto__ en la raíz, en units y en el mazo no contamina prototipos', () => {
    const malicious =
      '{"__proto__":{"polluted":true},"version":1,"xp":10,"bestStreak":0,"totalAnswered":0,"totalCorrect":0,' +
      '"totalMistakesMastered":0,"onlyFirstMidtermFilter":false,' +
      '"units":{"__proto__":{"polluted":true}},' +
      '"mistakeDeck":{"__proto__":{"questionId":"__proto__","unitId":"U1","failCount":1,"consecutiveReviewSuccesses":0,"lastFailedAt":1},' +
      '"constructor":{"questionId":"constructor","unitId":"U1","failCount":1,"consecutiveReviewSuccesses":0,"lastFailedAt":1}}}';
    const storage = new MemoryStorage();
    storage.setItem(STORAGE_KEY, malicious);
    const loaded = loadProfile(storage);

    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    expect(Object.getPrototypeOf(loaded)).toBe(Object.prototype);
    expect(Object.getPrototypeOf(loaded.mistakeDeck)).toBe(Object.prototype);
    expect(Object.getPrototypeOf(loaded.units)).toBe(Object.prototype);
    expect(Object.keys(loaded.mistakeDeck)).toEqual([]);
    expect((loaded as unknown as Record<string, unknown>).polluted).toBeUndefined();
    expect(loaded.xp).toBe(10);

    const imported = importProfileJson(malicious);
    expect(imported.ok).toBe(false);
  });

  it('propiedades extra desconocidas no se copian al perfil', () => {
    const raw = { ...JSON.parse(JSON.stringify(createInitialProfile())), isAdmin: true };
    const { profile } = sanitizeProfile(raw);
    expect(Object.hasOwn(profile, 'isAdmin')).toBe(false);
  });

  it('valores heredados del prototipo no se consideran datos', () => {
    const inherited = Object.create({ xp: 999 }) as object;
    expect(sanitizeProfile(inherited).profile).toEqual(createInitialProfile());
  });
});

describe('exportProfileJson / importProfileJson', () => {
  it('ida y vuelta preserva el perfil', () => {
    const p = sampleProfile();
    const json = exportProfileJson(p);
    const result = importProfileJson(json);
    expect(result).toEqual({ ok: true, profile: p });
  });

  it('rechaza JSON inválido, vacío o demasiado grande', () => {
    expect(importProfileJson('')).toMatchObject({ ok: false });
    expect(importProfileJson('{no json')).toEqual({ ok: false, error: 'El archivo no contiene JSON válido.' });
    expect(importProfileJson('x'.repeat(MAX_IMPORT_CHARS + 1))).toMatchObject({ ok: false });
  });

  it('rechaza (en lugar de corregir) perfiles con datos inválidos', () => {
    const raw = JSON.parse(exportProfileJson(sampleProfile())) as Record<string, unknown>;
    raw.xp = -1;
    const result = importProfileJson(JSON.stringify(raw));
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toContain('xp');
  });

  it('rechaza versión distinta de 1 y unidades faltantes', () => {
    const v2 = { ...JSON.parse(exportProfileJson(createInitialProfile())), version: 2 };
    expect(importProfileJson(JSON.stringify(v2)).ok).toBe(false);

    const missing = JSON.parse(exportProfileJson(createInitialProfile())) as { units: Record<string, unknown> };
    delete missing.units.U8;
    const result = importProfileJson(JSON.stringify(missing));
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toContain('units.U8');
  });

  it('rechaza totalCorrect > totalAnswered', () => {
    const raw = { ...JSON.parse(exportProfileJson(createInitialProfile())), totalCorrect: 5 };
    expect(importProfileJson(JSON.stringify(raw)).ok).toBe(false);
  });
});
