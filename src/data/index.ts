import { UNIT_IDS, type Question, type UnitId, type UnitMetadata } from '../types/game';
import { questionsU1, unitU1 } from './units/u1';
import { questionsU2, unitU2 } from './units/u2';
import { questionsU3, unitU3 } from './units/u3';
import { questionsU4, unitU4 } from './units/u4';
import { questionsU5, unitU5 } from './units/u5';
import { questionsU6, unitU6 } from './units/u6';
import { questionsU7, unitU7 } from './units/u7';
import { questionsU8, unitU8 } from './units/u8';

export { GLOSSARY_ITEMS } from './glossary';
export {
  CHALKBOARD_TECHNIQUE,
  COURSE_THREAD,
  GENERAL_MAP_CAPTION,
  GENERAL_MAP_LEGEND,
  GENERAL_MAP_NODES,
  GENERAL_MAP_TIERS,
  type ChalkboardTechnique,
  type GeneralMapNode,
  type GeneralMapNodeId,
  type GeneralMapTier,
} from './studyOverview';
export {
  BANK_RULES,
  CHALKBOARD_TITLES,
  FORBIDDEN_PATTERNS,
  REQUIRED_GLOSSARY_TERMS,
  UNIT_BRANCHES,
  validateContentBank,
  type ContentBank,
  type ValidationReport,
} from './validator';

/** Metadatos de las 8 unidades, en orden U1..U8. */
export const UNITS_METADATA: readonly UnitMetadata[] = [unitU1, unitU2, unitU3, unitU4, unitU5, unitU6, unitU7, unitU8];

export const UNITS_BY_ID: Readonly<Record<UnitId, UnitMetadata>> = {
  U1: unitU1,
  U2: unitU2,
  U3: unitU3,
  U4: unitU4,
  U5: unitU5,
  U6: unitU6,
  U7: unitU7,
  U8: unitU8,
};

export const QUESTIONS_BY_UNIT: Readonly<Record<UnitId, readonly Question[]>> = {
  U1: questionsU1,
  U2: questionsU2,
  U3: questionsU3,
  U4: questionsU4,
  U5: questionsU5,
  U6: questionsU6,
  U7: questionsU7,
  U8: questionsU8,
};

export const ALL_QUESTIONS: readonly Question[] = UNIT_IDS.flatMap((unitId) => QUESTIONS_BY_UNIT[unitId]);

export const QUESTIONS_BY_ID: ReadonlyMap<string, Question> = new Map(ALL_QUESTIONS.map((q) => [q.id, q] as const));
