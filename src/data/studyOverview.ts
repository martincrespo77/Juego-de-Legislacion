import type { LawBranch, UnitId } from '../types/game';

/**
 * Visión de conjunto del Plan de Estudio (secciones «Mapa general» y
 * «Cómo pasar al pizarrón» del HTML de la cátedra). Contenido estático e inmutable.
 */

/** Niveles del flujo del mapa general, de arriba hacia abajo. */
export const GENERAL_MAP_TIERS = [
  { tier: 0, title: 'Marco común' },
  { tier: 1, title: 'Sujetos, actos y bienes' },
  { tier: 2, title: 'Relaciones patrimoniales' },
  { tier: 3, title: 'Contratos especiales' },
] as const;

export type GeneralMapTier = (typeof GENERAL_MAP_TIERS)[number]['tier'];

export type GeneralMapNodeId =
  | 'u1'
  | 'u2-persona'
  | 'u2-actos'
  | 'u2-bienes'
  | 'u7'
  | 'u4'
  | 'u3'
  | 'u6'
  | 'u5'
  | 'u8';

export interface GeneralMapRelation {
  /** Nodo destino de la flecha. */
  readonly to: GeneralMapNodeId;
  /** Etiqueta de la flecha: se lee «origen · etiqueta · destino». */
  readonly label: string;
}

export interface GeneralMapNode {
  readonly id: GeneralMapNodeId;
  /** Unidad a la que lleva la tarjeta en la Pizarra. */
  readonly unitId: UnitId;
  readonly title: string;
  readonly subtitle: string;
  readonly branch: LawBranch;
  readonly tier: GeneralMapTier;
  /** Flechas que salen de este nodo. */
  readonly relations: readonly GeneralMapRelation[];
}

/** Los 10 nodos del Mapa general, en el orden del HTML. */
export const GENERAL_MAP_NODES: readonly GeneralMapNode[] = [
  {
    id: 'u1',
    unitId: 'U1',
    title: 'U1 · Derecho y Estado: el marco común',
    subtitle: 'Fuentes (ley, costumbre, jurisprudencia, doctrina) · Ramas: público y privado · Orden público · Jerarquía de normas',
    branch: 'base',
    tier: 0,
    relations: [{ to: 'u2-persona', label: 'reconoce como sujetos' }],
  },
  {
    id: 'u2-persona',
    unitId: 'U2',
    title: 'U2 · Persona',
    subtitle: 'humana y jurídica; atributos y capacidad',
    branch: 'privado',
    tier: 1,
    relations: [
      { to: 'u2-actos', label: 'realiza' },
      { to: 'u7', label: 'especie de persona jurídica' },
    ],
  },
  {
    id: 'u2-actos',
    unitId: 'U2',
    title: 'U2 · Hechos y actos jurídicos',
    subtitle: 'elementos, clasificación y vicios',
    branch: 'privado',
    tier: 1,
    relations: [
      { to: 'u4', label: 'acto jurídico bilateral' },
      { to: 'u3', label: 'ilícito → responsabilidad' },
    ],
  },
  {
    id: 'u2-bienes',
    unitId: 'U2',
    title: 'U2 · Bienes y cosas',
    subtitle: 'clasificación y derechos patrimoniales',
    branch: 'privado',
    tier: 1,
    relations: [
      { to: 'u2-actos', label: 'son el objeto de' },
      { to: 'u6', label: 'objeto de' },
    ],
  },
  {
    id: 'u7',
    unitId: 'U7',
    title: 'U7 · Sociedades',
    subtitle: 'persona jurídica privada; tipos y contabilidad',
    branch: 'privado',
    tier: 2,
    relations: [{ to: 'u5', label: 'oferente (UT)' }],
  },
  {
    id: 'u4',
    unitId: 'U4',
    title: 'U4 · Contratos',
    subtitle: 'consentimiento, objeto, causa y forma',
    branch: 'privado',
    tier: 2,
    relations: [
      { to: 'u3', label: 'es fuente de' },
      { to: 'u5', label: 'con el Estado como parte' },
      { to: 'u8', label: 'con dependencia laboral' },
    ],
  },
  {
    id: 'u3',
    unitId: 'U3',
    title: 'U3 · Obligaciones',
    subtitle: 'pago, incumplimiento, garantías y responsabilidad civil',
    branch: 'privado',
    tier: 2,
    relations: [],
  },
  {
    id: 'u6',
    unitId: 'U6',
    title: 'U6 · Derechos reales',
    subtitle: 'dominio, usufructo, servidumbre, hipoteca…',
    branch: 'privado',
    tier: 2,
    relations: [{ to: 'u3', label: 'garantías reales' }],
  },
  {
    id: 'u5',
    unitId: 'U5',
    title: 'U5 · Contrataciones públicas',
    subtitle: 'contrato administrativo y licitación (Dto. 1023/01)',
    branch: 'publico',
    tier: 3,
    relations: [],
  },
  {
    id: 'u8',
    unitId: 'U8',
    title: 'U8 · Contrato de trabajo',
    subtitle: 'LCT 20.744: capacidad y modalidades',
    branch: 'laboral',
    tier: 3,
    relations: [],
  },
];

/** Leyenda de colores del mapa general: la rama del Derecho de cada unidad. */
export const GENERAL_MAP_LEGEND: readonly { readonly branch: LawBranch; readonly label: string }[] = [
  { branch: 'base', label: 'Base común' },
  { branch: 'privado', label: 'Derecho privado (civil y comercial)' },
  { branch: 'publico', label: 'Derecho público (administrativo)' },
  { branch: 'laboral', label: 'Derecho del trabajo (privado para la cátedra)' },
];

export const GENERAL_MAP_CAPTION =
  'El color indica la rama del Derecho. Las flechas se leen como frases: «la Persona realiza Hechos y actos jurídicos», «el Contrato es fuente de Obligaciones».';

/** Hilo conductor de las ocho unidades. */
export const COURSE_THREAD =
  'Todo empieza con el Derecho (U1), que define quiénes son sujetos y con qué reglas se actúa. Esos sujetos, las personas humanas y jurídicas (U2), realizan hechos y actos jurídicos sobre bienes y cosas. Cuando el acto es un acuerdo patrimonial entre dos o más partes, es un contrato (U4), y el contrato es la fuente más común de obligaciones (U3). Si alguien incumple o daña, aparece la responsabilidad civil. El contrato tiene especies con reglas propias: con el Estado como parte es un contrato administrativo y el contratista se elige por licitación (U5); con relación de dependencia es un contrato de trabajo (U8). Sobre las cosas se ejercen derechos reales (U6), que además garantizan obligaciones. Y las sociedades (U7) son personas jurídicas que contratan, licitan y emplean.';

export interface ChalkboardRule {
  readonly title: string;
  readonly text: string;
}

export interface ChalkboardTemplateBlock {
  readonly heading: string;
  readonly lines: readonly string[];
}

export interface ChalkboardTemplateColumn {
  readonly title: string;
  readonly blocks: readonly ChalkboardTemplateBlock[];
}

export interface GeneralProfessorQuestion {
  readonly question: string;
  readonly answer: string;
  readonly unitId: UnitId;
}

export interface ChalkboardTechnique {
  readonly intro: string;
  readonly rules: readonly ChalkboardRule[];
  readonly templateTitle: string;
  readonly template: readonly [ChalkboardTemplateColumn, ChalkboardTemplateColumn, ChalkboardTemplateColumn];
  readonly questions: readonly GeneralProfessorQuestion[];
}

/** Técnica general «Cómo pasar al pizarrón»: sirve para todas las unidades. */
export const CHALKBOARD_TECHNIQUE: ChalkboardTechnique = {
  intro:
    'Cada unidad tiene su guía: cómo dejar el pizarrón, qué decir en cada columna y qué puede preguntar el profesor. Esta es la técnica que sirve para todas.',
  rules: [
    {
      title: 'Antes de hablar',
      text: 'Escribí el título de la unidad arriba y dividí el pizarrón en tres columnas con dos líneas verticales.',
    },
    {
      title: 'Orden fijo',
      text: 'En cada columna: definición, después clasificación con llaves, después un ejemplo. Al final, una frase que conecte con otra unidad.',
    },
    {
      title: 'Poco texto',
      text: 'En el pizarrón sólo palabras clave, llaves y flechas. Las explicaciones las decís, no las escribís.',
    },
    {
      title: 'Hablá mientras escribís',
      text: 'Escribí una palabra, girá, explicala mirando al profesor y señalala. No le hables al pizarrón.',
    },
    {
      title: 'Siempre un ejemplo',
      text: 'Mejor si es de ingeniería: una obra, una licitación, una máquina. Un ejemplo concreto vale más que una definición recitada.',
    },
    {
      title: 'Si te trabás',
      text: 'Volvé a la definición y da un ejemplo. Si no sabés algo, relacionalo con lo que sí sabés: «eso se vincula con…».',
    },
  ],
  templateTitle: 'TÍTULO DE LA UNIDAD',
  template: [
    {
      title: 'Definición',
      blocks: [
        { heading: 'QUÉ ES', lines: ['definición corta', 'artículo, si lo sabés'] },
        { heading: 'Elementos', lines: ['2 a 4 palabras clave'] },
      ],
    },
    {
      title: 'Clasificación',
      blocks: [
        { heading: 'CONCEPTO', lines: ['clase A { … }', 'clase B { … }'] },
        { heading: 'Diferencia clave', lines: ['A ≠ B porque…'] },
      ],
    },
    {
      title: 'Ejemplo y relación',
      blocks: [
        { heading: 'EJEMPLO', lines: ['un caso de ingeniería'] },
        { heading: 'RELACIÓN', lines: ['→ con qué unidad se conecta'] },
      ],
    },
  ],
  questions: [
    {
      question: '¿Cuáles son los pilares del Derecho?',
      answer: 'Realidad, normas y principios (más las cuatro causas).',
      unitId: 'U1',
    },
    {
      question: '¿Qué diferencia hay entre Estado y Nación?',
      answer: 'El Estado es jurídico-político; la Nación, sociológica y cultural.',
      unitId: 'U1',
    },
    {
      question: '¿Cómo responden lo civil y lo penal?',
      answer: 'Civil: resarcir a la víctima. Penal: retribuir con una pena al autor.',
      unitId: 'U3',
    },
  ],
};
