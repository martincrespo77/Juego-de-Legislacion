import { isSafeId } from '../engine/storage';
import {
  FIRST_MIDTERM_UNIT_IDS,
  UNIT_IDS,
  PROCUREMENT_PHASE_NAMES,
  type GlossaryItem,
  type LawBranch,
  type Question,
  type QuestionType,
  type SynopticBranch,
  type UnitId,
  type UnitMetadata,
} from '../types/game';

/**
 * Validador puro del banco de contenido. No lanza: devuelve la lista de
 * violaciones encontradas (vacía = banco válido) para que los tests y
 * cualquier herramienta de autoría muestren todos los problemas juntos.
 */

export const BANK_RULES = {
  minQuestionsPerUnit: 27,
  /** Unidades de mayor peso en el parcial: piso más alto. */
  heavyUnits: ['U2', 'U3', 'U5'] as readonly UnitId[],
  minQuestionsPerHeavyUnit: 30,
  minTotalQuestions: 240,
  minByType: {
    'multiple-choice': 7,
    'true-false': 4,
    'case-study': 3,
    'order-sequence': 2,
    // Etapa 5B: al menos 4 esquemas gráficos conceptuales por unidad.
    'diagram-complete': 4,
  } as Readonly<Record<QuestionType, number>>,
  minFirstMidtermPerUnit: 12,
  correctIndexShare: { min: 0.15, max: 0.4 },
  trueShare: { min: 0.35, max: 0.65 },
  justificationIndexShare: { min: 0.2, max: 0.45 },
  /** Promedio de largo de la correcta ≤ 1,25 × promedio de los distractores. */
  maxCorrectToDistractorLengthRatio: 1.25,
  minExplanationLength: 60,
  minLegalRefLength: 5,
  minSequenceItems: 4,
  diagramNodes: { min: 3, max: 8 },
  keyPoints: { min: 5, max: 7 },
  minProfessorQuestions: 5,
  minGlossaryItems: 22,
  /** Etapa 6 — Plan de Estudio. */
  minConceptMapBranches: 3,
  solvedExamples: { min: 3, max: 6 },
  lawPyramidLevels: 5,
  lawProcessSteps: 5,
  /** Línea de tiempo de U5 tal como figura en el Plan de Estudio: 6 + 5 + 3 + 4 pasos. */
  procurementSteps: 18,
} as const;

/** Las 3 columnas del pizarrón del examen oral, en orden. */
export const CHALKBOARD_TITLES = ['1. Definición', '2. Clasificación', '3. Ejemplo de ingeniería y relación'] as const;

export const UNIT_BRANCHES: Readonly<Record<UnitId, LawBranch>> = {
  U1: 'base',
  U2: 'privado',
  U3: 'privado',
  U4: 'privado',
  U5: 'publico',
  U6: 'privado',
  U7: 'privado',
  U8: 'laboral',
};

/** Textos que nunca pueden aparecer en el contenido (marcadores o material ajeno a la cátedra). */
export const FORBIDDEN_PATTERNS: readonly RegExp[] = [
  /\bTODO\b/,
  /\bFIXME\b/,
  /lorem/i,
  /GeminiSetup/i,
  /IA para todos/i,
  /ia-para-todos/i,
];

export const REQUIRED_GLOSSARY_TERMS: readonly string[] = [
  'Honeste vivere',
  'Alterum non laedere',
  'Suum cuique tribuere',
  'Pacta sunt servanda',
  'Intuitu personae',
  'Ius variandi',
  'Numerus clausus',
  'Erga omnes',
  'Exceptio non adimpleti contractus',
  'Affectio societatis',
  'In dubio pro operario',
  'Astreintes',
  'Evicción',
  'Vicios redhibitorios (ocultos)',
  'Cláusulas exorbitantes',
  'Orden público',
  'Mora',
  'Caso fortuito (o fuerza mayor)',
  'Imprevisión',
  'Cláusula penal',
  'Dominio',
  'Tenencia vs. posesión',
];

export interface ContentBank {
  readonly units: readonly UnitMetadata[];
  readonly questions: readonly Question[];
  readonly glossary: readonly GlossaryItem[];
}

export interface ValidationReport {
  readonly valid: boolean;
  readonly errors: readonly string[];
}

const QUESTION_TYPES: readonly QuestionType[] = ['multiple-choice', 'true-false', 'case-study', 'order-sequence', 'diagram-complete'];

/** Variantes de 4 opciones con `correctIndex`: comparten el control anti-sesgo. */
const CHOICE_TYPES = ['multiple-choice', 'case-study', 'diagram-complete'] as const;
type ChoiceType = (typeof CHOICE_TYPES)[number];
type ChoiceQuestion = Extract<Question, { type: ChoiceType }>;

function isChoiceQuestion(q: Question): q is ChoiceQuestion {
  return (CHOICE_TYPES as readonly string[]).includes(q.type);
}

function isBlank(value: string): boolean {
  return value.trim().length === 0;
}

function normalize(value: string): string {
  return value.trim().toLocaleLowerCase('es');
}

function share(count: number, total: number): number {
  return total === 0 ? 0 : count / total;
}

function percent(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

function average(values: readonly number[]): number {
  return values.length === 0 ? 0 : values.reduce((a, b) => a + b, 0) / values.length;
}

/** Textos libres de una pregunta, para buscar contenido prohibido. */
function questionTexts(q: Question): string[] {
  const common = [q.id, q.topic, q.prompt, q.explanation, q.legalRef];
  switch (q.type) {
    case 'multiple-choice':
      return [...common, ...q.options];
    case 'case-study':
      return [...common, q.scenario, q.role, ...q.options];
    case 'true-false':
      return [...common, q.statement, ...q.justifications];
    case 'order-sequence':
      return [...common, q.sequenceLabel, ...q.items];
    case 'diagram-complete':
      return [
        ...common,
        q.diagramTitle,
        q.rootLabel,
        q.rootSubtitle ?? '',
        q.relationLabel ?? '',
        ...q.nodes.flatMap((n) => [n.label, n.detail ?? '']),
        ...q.options,
      ];
  }
}

/** Lista de textos que, dentro de una misma pregunta, deben ser no vacíos y distintos. */
function distinctGroup(q: Question): { label: string; values: readonly string[] } {
  switch (q.type) {
    case 'multiple-choice':
    case 'case-study':
    case 'diagram-complete':
      return { label: 'opciones', values: q.options };
    case 'true-false':
      return { label: 'justificaciones', values: q.justifications };
    case 'order-sequence':
      return { label: 'ítems', values: q.items };
  }
}

function validateQuestionShape(q: Question, errors: string[]): void {
  const where = `Pregunta ${q.id}`;
  if (!isSafeId(q.id)) errors.push(`${where}: id inválido para isSafeId`);
  if (!(UNIT_IDS as readonly string[]).includes(q.unitId)) errors.push(`${where}: unitId desconocido`);
  if (![1, 2, 3].includes(q.difficulty)) errors.push(`${where}: dificultad fuera de 1..3`);
  if (isBlank(q.topic)) errors.push(`${where}: topic vacío`);
  if (isBlank(q.prompt)) errors.push(`${where}: prompt vacío`);
  if (q.explanation.trim().length < BANK_RULES.minExplanationLength) {
    errors.push(`${where}: explicación con menos de ${BANK_RULES.minExplanationLength} caracteres`);
  }
  if (q.legalRef.trim().length < BANK_RULES.minLegalRefLength) {
    errors.push(`${where}: legalRef con menos de ${BANK_RULES.minLegalRefLength} caracteres`);
  }

  const { label, values } = distinctGroup(q);
  if (values.some(isBlank)) errors.push(`${where}: hay ${label} vacías`);
  if (new Set(values.map(normalize)).size !== values.length) errors.push(`${where}: hay ${label} duplicadas`);

  switch (q.type) {
    case 'multiple-choice':
      if (q.options.length !== 4) errors.push(`${where}: debe tener 4 opciones`);
      if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex > 3) {
        errors.push(`${where}: correctIndex fuera de rango`);
      }
      break;
    case 'case-study':
      if (q.options.length !== 4) errors.push(`${where}: debe tener 4 opciones`);
      if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex > 3) {
        errors.push(`${where}: correctIndex fuera de rango`);
      }
      if (isBlank(q.scenario)) errors.push(`${where}: escenario vacío`);
      if (isBlank(q.role)) errors.push(`${where}: rol vacío`);
      break;
    case 'true-false':
      if (isBlank(q.statement)) errors.push(`${where}: afirmación vacía`);
      if (q.justifications.length !== 3) errors.push(`${where}: debe tener 3 justificaciones`);
      if (![0, 1, 2].includes(q.correctJustificationIndex)) errors.push(`${where}: correctJustificationIndex fuera de rango`);
      break;
    case 'order-sequence':
      if (isBlank(q.sequenceLabel)) errors.push(`${where}: sequenceLabel vacío`);
      if (q.items.length < BANK_RULES.minSequenceItems) {
        errors.push(`${where}: la secuencia necesita al menos ${BANK_RULES.minSequenceItems} ítems`);
      }
      break;
    case 'diagram-complete':
      validateDiagramShape(q, where, errors);
      break;
  }

  for (const text of questionTexts(q)) {
    const hit = FORBIDDEN_PATTERNS.find((pattern) => pattern.test(text));
    if (hit) errors.push(`${where}: contiene texto prohibido (${hit.source})`);
  }
}

function validateDiagramShape(q: Extract<Question, { type: 'diagram-complete' }>, where: string, errors: string[]): void {
  if (q.options.length !== 4) errors.push(`${where}: debe tener 4 opciones`);
  if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex > 3) {
    errors.push(`${where}: correctIndex fuera de rango`);
  }
  if (isBlank(q.diagramTitle)) errors.push(`${where}: diagramTitle vacío`);
  if (isBlank(q.rootLabel)) errors.push(`${where}: rootLabel vacío`);
  const { min, max } = BANK_RULES.diagramNodes;
  if (q.nodes.length < min || q.nodes.length > max) errors.push(`${where}: el esquema debe tener entre ${min} y ${max} nodos`);
  const missing = q.nodes.filter((n) => n.isMissing === true);
  if (missing.length !== 1) errors.push(`${where}: el esquema debe tener exactamente 1 nodo faltante (tiene ${missing.length})`);
  for (const node of q.nodes) {
    const target = node.missingTarget ?? 'label';
    // Si falta la definición, el nombre del elemento es la consigna visible: no puede estar vacío.
    if (node.isMissing === true && target === 'detail') {
      if (isBlank(node.label)) errors.push(`${where}: el nodo faltante (definición) necesita label`);
    } else if (node.isMissing !== true && isBlank(node.label)) {
      errors.push(`${where}: hay nodos sin label`);
    }
  }
}

function validateIds(bank: ContentBank, errors: string[]): void {
  const seen = new Set<string>();
  const ids = [...bank.questions.map((q) => q.id), ...bank.glossary.map((g) => g.id)];
  for (const id of ids) {
    if (seen.has(id)) errors.push(`Id duplicado: ${id}`);
    seen.add(id);
  }
}

/** Bloques del resumen de cátedra que deben estar presentes y no vacíos en cada unidad. */
const REQUIRED_STUDY_BLOCKS = ['oralScript', 'keyPhrases', 'synopticCharts', 'comparisonTables', 'classNotes'] as const;

/** Resumen de cátedra: obligatorio, no vacío y sin huecos en las 8 unidades. */
function validateStudyBlocks(unit: UnitMetadata, where: string, errors: string[]): string[] {
  const texts: string[] = [];
  for (const block of REQUIRED_STUDY_BLOCKS) {
    // Se tolera `undefined` en runtime (datos externos o parches de tests) para reportarlo en vez de romper.
    const value: readonly unknown[] | undefined = unit[block];
    if (!Array.isArray(value) || value.length === 0) errors.push(`${where}: falta el bloque «${block}» del resumen de cátedra o está vacío`);
  }
  for (const script of unit.oralScript ?? []) {
    if (isBlank(script.column) || isBlank(script.speech)) errors.push(`${where}: guión oral con columna o texto vacío`);
    texts.push(script.column, script.speech);
  }
  if ((unit.keyPhrases ?? []).some(isBlank)) errors.push(`${where}: hay palabras que suman vacías`);
  texts.push(...(unit.keyPhrases ?? []));
  const walk = (branches: readonly SynopticBranch[], chart: string): void => {
    for (const branch of branches) {
      if (isBlank(branch.label)) errors.push(`${where}: el cuadro «${chart}» tiene ramas sin label`);
      texts.push(branch.label, branch.detail ?? '', branch.example ?? '');
      walk(branch.children ?? [], chart);
    }
  };
  for (const chart of unit.synopticCharts ?? []) {
    if (isBlank(chart.title) || isBlank(chart.rootLabel)) errors.push(`${where}: cuadro sinóptico sin título o raíz`);
    if (chart.branches.length === 0) errors.push(`${where}: el cuadro «${chart.title}» no tiene ramas`);
    texts.push(chart.title, chart.rootLabel, chart.rootDetail ?? '');
    walk(chart.branches, chart.title);
  }
  for (const table of unit.comparisonTables ?? []) {
    if (isBlank(table.title) || table.headers.length < 2 || table.headers.some(isBlank)) {
      errors.push(`${where}: tabla «${table.title}» sin título o con encabezados inválidos`);
    }
    if (table.rows.length === 0) errors.push(`${where}: la tabla «${table.title}» no tiene filas`);
    if (table.rows.some((row) => row.length !== table.headers.length)) {
      errors.push(`${where}: la tabla «${table.title}» tiene filas con distinta cantidad de celdas que encabezados`);
    }
    texts.push(table.title, ...table.headers, ...table.rows.flat());
  }
  if ((unit.classNotes ?? []).some(isBlank)) errors.push(`${where}: hay notas de clase vacías`);
  texts.push(...(unit.classNotes ?? []));
  return texts;
}

/** Normaliza una pregunta para detectar duplicados aunque cambien tildes, artículos o signos. */
function questionKey(value: string): string {
  return value
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/(un|una|el|la)/g, ' ')
    .replace(/[^a-z0-9]+/g, '');
}

/** Bloques visuales del Plan de Estudio: mapa conceptual y ejemplos en todas; pirámide/flujo en U1 y línea de tiempo en U5. */
function validateStudyPlanBlocks(unit: UnitMetadata, where: string, errors: string[]): string[] {
  const texts: string[] = [];
  const map = unit.conceptMap;
  if (!map || isBlank(map.rootLabel ?? '') || isBlank(map.caption ?? '')) {
    errors.push(`${where}: falta el mapa conceptual o su raíz/epígrafe está vacío`);
  }
  const branches = map?.branches ?? [];
  if (branches.length < BANK_RULES.minConceptMapBranches) {
    errors.push(`${where}: el mapa conceptual necesita al menos ${BANK_RULES.minConceptMapBranches} nodos de nivel 1`);
  }
  for (const branch of branches) {
    if (isBlank(branch.label)) errors.push(`${where}: el mapa conceptual tiene un nodo de nivel 1 sin label`);
    if (branch.children.length === 0 || branch.children.some((child) => isBlank(child.label))) {
      errors.push(`${where}: el nodo «${branch.label}» del mapa conceptual no tiene hijos válidos`);
    }
    texts.push(branch.label, branch.detail ?? '', branch.relation ?? '', ...branch.children.flatMap((c) => [c.label, c.detail ?? '']));
  }
  if (map) texts.push(map.caption, map.rootLabel, map.rootDetail ?? '', map.rootRelation ?? '');

  const examples = unit.solvedExamples ?? [];
  const { min, max } = BANK_RULES.solvedExamples;
  if (examples.length < min || examples.length > max) errors.push(`${where}: debe tener entre ${min} y ${max} ejemplos resueltos`);
  if (examples.some((e) => isBlank(e.title) || isBlank(e.situation) || isBlank(e.solution))) {
    errors.push(`${where}: hay ejemplos resueltos con título, situación o solución vacíos`);
  }
  texts.push(...examples.flatMap((e) => [e.title, e.situation, e.solution]));

  const isU1 = unit.id === 'U1';
  const pyramid = unit.lawPyramid;
  if (isU1 && pyramid?.levels.length !== BANK_RULES.lawPyramidLevels) {
    errors.push(`${where}: la pirámide normativa debe tener ${BANK_RULES.lawPyramidLevels} niveles`);
  }
  const process = unit.lawProcess;
  if (isU1 && process?.steps.length !== BANK_RULES.lawProcessSteps) {
    errors.push(`${where}: el flujo de sanción de la ley debe tener ${BANK_RULES.lawProcessSteps} pasos`);
  }
  for (const item of [...(pyramid?.levels ?? []), ...(process?.steps ?? [])]) {
    if (isBlank(item.title) || isBlank(item.detail)) errors.push(`${where}: pirámide o flujo de ley con título o detalle vacío`);
    texts.push(item.title, item.detail);
  }
  if (pyramid && isBlank(pyramid.note)) errors.push(`${where}: la pirámide normativa no tiene nota`);
  if (process && isBlank(process.note)) errors.push(`${where}: el flujo de sanción de la ley no tiene nota`);
  texts.push(pyramid?.note ?? '', process?.note ?? '');

  const timeline = unit.procurementTimeline;
  if (unit.id === 'U5') {
    const names = (timeline ?? []).map((phase) => phase.name);
    if (names.join('|') !== PROCUREMENT_PHASE_NAMES.join('|')) {
      errors.push(`${where}: la línea de tiempo debe tener las fases ${PROCUREMENT_PHASE_NAMES.join(', ')} en ese orden`);
    }
    const steps = (timeline ?? []).reduce((total, phase) => total + phase.steps.length, 0);
    if (steps !== BANK_RULES.procurementSteps) {
      errors.push(`${where}: la línea de tiempo debe tener ${BANK_RULES.procurementSteps} pasos y tiene ${steps}`);
    }
  }
  for (const phase of timeline ?? []) {
    for (const step of phase.steps) {
      if (isBlank(step.title) || isBlank(step.detail) || (step.badge !== undefined && isBlank(step.badge))) {
        errors.push(`${where}: la fase ${phase.name} tiene pasos con texto vacío`);
      }
      texts.push(step.title, step.detail, step.badge ?? '');
    }
  }
  return texts;
}

function validateUnits(units: readonly UnitMetadata[], errors: string[]): void {
  if (units.length !== UNIT_IDS.length) errors.push(`Se esperaban ${UNIT_IDS.length} unidades y hay ${units.length}`);
  UNIT_IDS.forEach((expectedId, index) => {
    const unit = units[index];
    if (!unit) return;
    const where = `Unidad ${expectedId}`;
    if (unit.id !== expectedId) errors.push(`${where}: fuera de orden (se encontró ${unit.id})`);
    if (unit.number !== index + 1) errors.push(`${where}: number debe ser ${index + 1}`);
    if (unit.branch !== UNIT_BRANCHES[expectedId]) errors.push(`${where}: branch debe ser ${UNIT_BRANCHES[expectedId]}`);
    const isFirst = (FIRST_MIDTERM_UNIT_IDS as readonly string[]).includes(expectedId);
    if (unit.isFirstMidtermUnit !== isFirst) errors.push(`${where}: isFirstMidtermUnit debe ser ${isFirst}`);
    if (isBlank(unit.title) || isBlank(unit.subtitle) || isBlank(unit.summary)) errors.push(`${where}: título, subtítulo o resumen vacío`);

    const { min, max } = BANK_RULES.keyPoints;
    if (unit.keyPoints.length < min || unit.keyPoints.length > max) errors.push(`${where}: keyPoints debe tener entre ${min} y ${max}`);
    if (unit.keyPoints.some(isBlank)) errors.push(`${where}: hay keyPoints vacíos`);

    if (unit.chalkboard.length !== CHALKBOARD_TITLES.length) errors.push(`${where}: el pizarrón debe tener 3 columnas`);
    unit.chalkboard.forEach((column, i) => {
      if (column.title !== CHALKBOARD_TITLES[i]) errors.push(`${where}: la columna ${i + 1} debe titularse «${CHALKBOARD_TITLES[i]}»`);
      if (column.bullets.length === 0 || column.bullets.some(isBlank)) errors.push(`${where}: la columna ${i + 1} está vacía o tiene viñetas vacías`);
    });

    if (unit.professorQuestions.length < BANK_RULES.minProfessorQuestions) {
      errors.push(`${where}: necesita al menos ${BANK_RULES.minProfessorQuestions} preguntas del profesor`);
    }
    if (unit.professorQuestions.some((pq) => isBlank(pq.question) || isBlank(pq.answer))) {
      errors.push(`${where}: hay preguntas del profesor sin texto o sin respuesta`);
    }
    const questionKeys = unit.professorQuestions.map((pq) => questionKey(pq.question));
    if (new Set(questionKeys).size !== questionKeys.length) errors.push(`${where}: hay preguntas del profesor duplicadas`);

    const texts = [unit.title, unit.subtitle, unit.summary, ...unit.keyPoints, ...unit.chalkboard.flatMap((c) => [c.title, ...c.bullets])];
    texts.push(...unit.professorQuestions.flatMap((pq) => [pq.question, pq.answer]));
    texts.push(...validateStudyBlocks(unit, where, errors));
    texts.push(...validateStudyPlanBlocks(unit, where, errors));
    for (const text of texts) {
      const hit = FORBIDDEN_PATTERNS.find((pattern) => pattern.test(text));
      if (hit) errors.push(`${where}: contiene texto prohibido (${hit.source})`);
    }
  });
}

function validateVolume(questions: readonly Question[], errors: string[]): void {
  if (questions.length < BANK_RULES.minTotalQuestions) {
    errors.push(`El banco tiene ${questions.length} preguntas; mínimo ${BANK_RULES.minTotalQuestions}`);
  }
  for (const unitId of UNIT_IDS) {
    const unitQuestions = questions.filter((q) => q.unitId === unitId);
    const minimum = BANK_RULES.heavyUnits.includes(unitId) ? BANK_RULES.minQuestionsPerHeavyUnit : BANK_RULES.minQuestionsPerUnit;
    if (unitQuestions.length < minimum) errors.push(`Unidad ${unitId}: ${unitQuestions.length} preguntas; mínimo ${minimum}`);

    for (const type of QUESTION_TYPES) {
      const count = unitQuestions.filter((q) => q.type === type).length;
      if (count < BANK_RULES.minByType[type]) {
        errors.push(`Unidad ${unitId}: ${count} preguntas ${type}; mínimo ${BANK_RULES.minByType[type]}`);
      }
    }

    const firstMidterm = unitQuestions.filter((q) => q.isFirstMidterm).length;
    const isFirstUnit = (FIRST_MIDTERM_UNIT_IDS as readonly string[]).includes(unitId);
    if (isFirstUnit && firstMidterm < BANK_RULES.minFirstMidtermPerUnit) {
      errors.push(`Unidad ${unitId}: ${firstMidterm} preguntas ★; mínimo ${BANK_RULES.minFirstMidtermPerUnit}`);
    }
    if (!isFirstUnit && firstMidterm > 0) errors.push(`Unidad ${unitId}: no puede tener preguntas ★ Primer Parcial`);
  }
}

function validateAntiBias(questions: readonly Question[], errors: string[]): void {
  const choice = questions.filter(isChoiceQuestion);
  const { min: cMin, max: cMax } = BANK_RULES.correctIndexShare;
  for (const position of [0, 1, 2, 3]) {
    const s = share(choice.filter((q) => q.correctIndex === position).length, choice.length);
    if (s < cMin || s > cMax) errors.push(`Sesgo: correctIndex ${position} representa ${percent(s)} (rango ${percent(cMin)}–${percent(cMax)})`);
  }

  const trueFalse = questions.filter((q) => q.type === 'true-false');
  const { min: tMin, max: tMax } = BANK_RULES.trueShare;
  const trueShare = share(trueFalse.filter((q) => q.isTrue).length, trueFalse.length);
  if (trueShare < tMin || trueShare > tMax) errors.push(`Sesgo: isTrue=true representa ${percent(trueShare)} (rango ${percent(tMin)}–${percent(tMax)})`);
  if (1 - trueShare < tMin || 1 - trueShare > tMax) {
    errors.push(`Sesgo: isTrue=false representa ${percent(1 - trueShare)} (rango ${percent(tMin)}–${percent(tMax)})`);
  }
  const { min: jMin, max: jMax } = BANK_RULES.justificationIndexShare;
  for (const position of [0, 1, 2]) {
    const s = share(trueFalse.filter((q) => q.correctJustificationIndex === position).length, trueFalse.length);
    if (s < jMin || s > jMax) errors.push(`Sesgo: correctJustificationIndex ${position} representa ${percent(s)} (rango ${percent(jMin)}–${percent(jMax)})`);
  }

  for (const type of CHOICE_TYPES) {
    const ofType = choice.filter((q) => q.type === type);
    const correctLengths: number[] = [];
    const distractorLengths: number[] = [];
    for (const q of ofType) {
      q.options.forEach((option, i) => (i === q.correctIndex ? correctLengths : distractorLengths).push(option.trim().length));
    }
    const ratio = average(correctLengths) / Math.max(average(distractorLengths), 1);
    if (ratio > BANK_RULES.maxCorrectToDistractorLengthRatio) {
      errors.push(`Sesgo de longitud en ${type}: la correcta mide ${ratio.toFixed(2)}× los distractores (máximo ${BANK_RULES.maxCorrectToDistractorLengthRatio}×)`);
    }
  }
}

function validateGlossary(glossary: readonly GlossaryItem[], errors: string[]): void {
  if (glossary.length < BANK_RULES.minGlossaryItems) {
    errors.push(`El glosario tiene ${glossary.length} términos; mínimo ${BANK_RULES.minGlossaryItems}`);
  }
  for (const item of glossary) {
    const where = `Glosario ${item.id}`;
    if (!isSafeId(item.id)) errors.push(`${where}: id inválido para isSafeId`);
    if (!(UNIT_IDS as readonly string[]).includes(item.unitId)) errors.push(`${where}: unitId desconocido`);
    if (isBlank(item.term) || isBlank(item.meaning) || isBlank(item.example)) errors.push(`${where}: término, significado o ejemplo vacío`);
    for (const text of [item.term, item.meaning, item.example]) {
      const hit = FORBIDDEN_PATTERNS.find((pattern) => pattern.test(text));
      if (hit) errors.push(`${where}: contiene texto prohibido (${hit.source})`);
    }
  }
  const terms = new Set(glossary.map((g) => normalize(g.term)));
  if (terms.size !== glossary.length) errors.push('Glosario: hay términos duplicados');
  for (const required of REQUIRED_GLOSSARY_TERMS) {
    if (!terms.has(normalize(required))) errors.push(`Glosario: falta el término obligatorio «${required}»`);
  }
}

export function validateContentBank(bank: ContentBank): ValidationReport {
  const errors: string[] = [];
  validateIds(bank, errors);
  validateUnits(bank.units, errors);
  for (const q of bank.questions) validateQuestionShape(q, errors);
  validateVolume(bank.questions, errors);
  validateAntiBias(bank.questions, errors);
  validateGlossary(bank.glossary, errors);
  return { valid: errors.length === 0, errors };
}
