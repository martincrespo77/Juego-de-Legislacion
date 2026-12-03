import type { Question, UnitMetadata } from '../../types/game';
import { createUnitQuestionFactory } from '../builders';

export const unitU1: UnitMetadata = {
  id: 'U1',
  number: 1,
  title: 'El Derecho, el Estado y sus fuentes',
  subtitle: 'Derecho, Estado, fuentes, ramas y orden público ★',
  branch: 'base',
  isFirstMidtermUnit: true,
  summary:
    'Qué es el Derecho (conducta humana, no sólo la ley), quién lo crea (el Estado, que no es lo mismo que la Nación ni que el gobierno), de dónde nacen las normas (fuentes) y cómo se ordenan (ramas y pirámide normativa). Es el vocabulario base de todo el curso.',
  keyPoints: [
    'El Derecho estudia la conducta humana en sociedad y se apoya en tres pilares: realidad, normas y principios.',
    'Definición por causas: material (conducta humana), formal (justicia), eficiente (ley) y final (bien común).',
    'Estado = población + territorio + poder + gobierno; la Nación es sociológica y puede no tener Estado (kurdos).',
    'Orden público (art. 12 CCyCN): normas que las partes no pueden dejar sin efecto por contrato.',
    'Fuentes: la ley obliga; la costumbre y la jurisprudencia reiterada (fallo «Rivademar») influyen; la doctrina orienta.',
    'Ramas: público (subordinación) y privado (coordinación); para la cátedra el Derecho laboral es privado con normas de orden público.',
    'La ley nace por iniciativa, sanción de ambas cámaras, promulgación y publicación en el Boletín Oficial; rige la supremacía del art. 31 CN.',
  ],
  chalkboard: [
    {
      title: '1. Definición',
      bullets: [
        'DERECHO = estudia la conducta humana; no es sólo la ley',
        'Pilares: realidad · normas · principios',
        '4 causas: material, formal, eficiente, final',
        'Ulpiano: honeste vivere · alterum non laedere · suum cuique tribuere',
      ],
    },
    {
      title: '2. Clasificación',
      bullets: [
        'Estado ≠ Nación ≠ gobierno',
        'Fuentes { ley → obliga · costumbre · jurisprudencia · doctrina → orienta }',
        'Ramas { Público: Const., Admin., Penal, Procesal, Tributario } { Privado: Civil, Comercial, Laboral, Int. privado }',
        'Pirámide: CN y tratados DDHH → tratados → leyes → decretos → resoluciones',
      ],
    },
    {
      title: '3. Ejemplo de ingeniería y relación',
      bullets: [
        'Constructora: compra hierro (privado), licita con Vialidad (administrativo), contrata obreros (laboral), paga impuestos (tributario)',
        'Renuncia a vacaciones por un bono = nula por orden público',
        '→ U2: las personas actúan dentro de este marco',
      ],
    },
  ],
  professorQuestions: [
    {
      question: '¿Cuáles son los pilares del Derecho?',
      answer:
        'Según la clase, tres: realidad, normas y principios. Si piden más, la definición por causas: material (conducta humana), formal (justicia), eficiente (ley) y final (bien común).',
    },
    {
      question: '¿Qué diferencia hay entre Estado y Nación?',
      answer:
        'El Estado es una organización jurídico-política (población, territorio, poder y gobierno) y es persona jurídica pública. La Nación es una comunidad sociológica unida por historia, lengua y cultura; puede no tener Estado, como el pueblo kurdo.',
    },
    {
      question: '¿Estado y gobierno son lo mismo?',
      answer: 'No. El gobierno es uno de los elementos del Estado: los órganos que ejercen el poder. Los gobiernos cambian; el Estado permanece.',
    },
    {
      question: '¿Qué es la ley en sentido amplio y en sentido estricto?',
      answer: 'En sentido amplio, toda norma jurídica. En sentido estricto, la norma sancionada por el Congreso y promulgada por el Poder Ejecutivo.',
    },
    {
      question: '¿Qué es el orden jurídico? ¿Y el orden público?',
      answer:
        'Orden jurídico: el conjunto de normas vigentes en un lugar y tiempo. Orden público: las condiciones fundamentales de la vida social, que no pueden alterarse por la voluntad de las partes ni por una ley extranjera (art. 12 CCyCN).',
    },
    {
      question: '¿Qué diferencia hay entre una ley y una sentencia?',
      answer: 'La ley es general y obliga a todos. La sentencia resuelve un caso y obliga a las partes de ese juicio; para usarla en otro caso hay que invocarla en una nueva demanda.',
    },
    {
      question: '¿Qué diferencia hay entre derecho objetivo y derecho subjetivo?',
      answer: 'El objetivo es la norma (por ejemplo, la LCT). El subjetivo es la facultad que esa norma le da a una persona (por ejemplo, el derecho del trabajador a cobrar vacaciones).',
    },
    {
      question: '¿Qué es el orden público y qué efecto tiene sobre un contrato?',
      answer: 'Es el conjunto de principios y normas que la sociedad considera esenciales. Un contrato no puede dejarlos sin efecto; la cláusula que lo intente es nula.',
    },
    {
      question: '¿La doctrina es obligatoria para un juez?',
      answer: 'No. Orienta la interpretación. La ley sí es obligatoria y la jurisprudencia de la Corte tiene fuerte peso.',
    },
    {
      question: '¿En qué rama ubicás la licitación de una obra pública? ¿Y una compraventa entre dos empresas?',
      answer: 'Licitación: derecho público (administrativo). Compraventa entre empresas: derecho privado (civil y comercial).',
    },
    {
      question: 'Ordená de mayor a menor jerarquía: Dto. 1030/16, Ley 24.156, Constitución, Disposición ONC 62/2024, Dto. 1023/01.',
      answer: 'Constitución → Ley 24.156 → Dto. 1023/01 (delegado, con rango de ley) → Dto. 1030/16 (reglamentario) → Disposición ONC 62/2024.',
    },
  ],
  oralScript: [
    {
      column: 'Columna 1 · Qué es el Derecho',
      speech:
        'El Derecho estudia la conducta humana en sociedad, pero no se reduce a la ley. Se apoya en tres pilares: la realidad, porque una norma que no se puede cumplir no sirve; las normas, que dicta el legislador; y los principios, que dicen qué es justo. Por sus causas: la materia es la conducta humana, la forma es la justicia, lo produce la ley y su fin es el bien común.',
    },
    {
      column: 'Columna 2 · Estado y Nación',
      speech:
        'El Derecho lo crea y lo aplica el Estado: la organización jurídica y política de una población en un territorio, con poder y un gobierno. No es lo mismo que la Nación, que es una comunidad sociológica unida por historia, lengua y cultura: puede haber Nación sin Estado (el pueblo kurdo). Cuando el Estado se somete a normas justas y sanciona a quien las viola, hay Estado de Derecho; y las normas de orden público nadie puede dejarlas sin efecto (art. 12 CCyCN).',
    },
    {
      column: 'Columna 3 · Fuentes y ramas',
      speech:
        'Las normas nacen de las fuentes: la ley, que es la principal y obliga; la costumbre; la jurisprudencia, que son fallos reiterados; y la doctrina, que orienta pero no obliga. El Derecho se divide en público, donde el Estado actúa con poder, y privado, entre particulares en igualdad. Una ley nace por iniciativa, sanción de las dos cámaras, promulgación del Ejecutivo y publicación en el Boletín Oficial.',
    },
    {
      column: 'Cierre',
      speech: 'Este es el marco de todo el curso: dentro de él actúan las personas, que son el tema de la Unidad 2.',
    },
  ],
  keyPhrases: [
    'realidad, normas y principios',
    'bien común',
    'Estado de Derecho',
    'orden público (art. 12 CCyCN)',
    'jerarquía normativa (art. 31 CN)',
    'sentido amplio / estricto',
  ],
  synopticCharts: [
    {
      title: 'El Estado',
      rootLabel: 'Estado',
      rootDetail: 'Grupo de individuos establecidos en un territorio y sujetos a un mismo gobierno',
      branches: [
        {
          label: 'Elementos',
          children: [
            { label: 'Población', detail: 'los habitantes' },
            { label: 'Territorio', detail: 'donde vive la población y se ejerce la soberanía' },
            { label: 'Poder', detail: 'capacidad del Estado para lograr sus fines' },
            { label: 'Gobierno', detail: 'los órganos que ejercen ese poder' },
          ],
        },
        { label: 'Estado de Derecho', detail: 'hay un orden jurídico justo y sus transgresiones se sancionan' },
        { label: 'Orden jurídico', detail: 'normas vigentes en un lugar y tiempo (derecho positivo)' },
        {
          label: 'Orden público',
          detail: 'condiciones fundamentales de la vida social; no se alteran por voluntad de las partes ni por normas extranjeras',
          example: 'renunciar a las vacaciones a cambio de un bono es nulo',
        },
      ],
    },
    {
      title: 'Fuentes del Derecho',
      rootLabel: 'Fuentes',
      branches: [
        {
          label: 'Ley',
          detail: 'norma general y obligatoria dictada por autoridad competente; es la fuente principal',
          example: 'el Código Civil y Comercial (Ley 26.994)',
        },
        {
          label: 'Costumbre',
          detail: 'conducta repetida que la comunidad considera obligatoria',
          example: 'usos del comercio en una plaza determinada',
        },
        {
          label: 'Jurisprudencia',
          detail: 'criterio que surge de fallos reiterados, sobre todo de la Corte Suprema',
          example: 'fallo «Rivademar» (CSJN, 1989) sobre autonomía municipal',
        },
        {
          label: 'Doctrina',
          detail: 'estudios y opiniones de juristas; no obliga, pero ayuda a interpretar',
          example: 'un tratado de Derecho Civil citado en una sentencia',
        },
      ],
    },
    {
      title: 'Ramas del Derecho (según la cátedra)',
      rootLabel: 'Derecho',
      branches: [
        {
          label: 'Público',
          detail: 'el Estado interviene con poder (subordinación)',
          children: [
            { label: 'Constitucional', detail: 'organización del Estado y derechos fundamentales' },
            { label: 'Administrativo', detail: 'actividad de la Administración', example: 'contratos administrativos y licitaciones (U5)' },
            { label: 'Penal', detail: 'delitos y penas', example: 'lesiones culposas en un accidente de obra (U3)' },
            { label: 'Procesal', detail: 'reglas del juicio' },
            { label: 'Financiero y tributario', detail: 'presupuesto, recursos e impuestos' },
          ],
        },
        {
          label: 'Privado',
          detail: 'relaciones entre particulares en igualdad (coordinación)',
          children: [
            { label: 'Civil', detail: 'personas, actos, obligaciones, contratos y derechos reales', example: 'U2, U3, U4 y U6' },
            { label: 'Comercial', detail: 'actividad empresaria y sociedades', example: 'U7' },
            { label: 'Laboral', detail: 'contrato de trabajo; muchas normas de orden público', example: 'U8' },
            { label: 'Internacional privado', detail: 'relaciones entre particulares con elementos de distintos países' },
          ],
        },
      ],
    },
    {
      title: 'Los pilares del Derecho',
      rootLabel: 'Derecho',
      rootDetail: 'estudia la conducta del hombre; no es sólo la ley',
      branches: [
        {
          label: 'Tres dimensiones (los pilares)',
          detail: 'lo que se dijo en clase',
          children: [
            {
              label: 'Realidad',
              detail: 'las conductas y los hechos: una ley tiene que poder cumplirse',
              example: 'no sirve prohibir algo que nadie puede evitar',
            },
            { label: 'Normas', detail: 'las leyes y demás normas jurídicas, con sanción para quien no cumple' },
            {
              label: 'Principios',
              detail: 'los valores, lo justo: no se legaliza algo sólo porque suele pasar',
              example: 'que algo sea frecuente no lo vuelve justo',
            },
          ],
        },
        {
          label: 'Cuatro causas',
          detail: 'la definición de las notas',
          children: [
            { label: 'Material', detail: 'la conducta humana en interferencia intersubjetiva (el acto humano justiciable)' },
            { label: 'Formal', detail: 'la justicia' },
            { label: 'Eficiente', detail: 'la ley en sentido amplio' },
            { label: 'Final', detail: 'el bien común: el bien ha de hacerse y el mal evitarse' },
          ],
        },
        {
          label: 'Preceptos de Ulpiano',
          detail: 'por si la pregunta va por el Derecho romano',
          children: [
            { label: 'Honeste vivere', detail: 'vivir honestamente' },
            { label: 'Alterum non laedere', detail: 'no dañar a otro (base de la responsabilidad civil, U3)' },
            { label: 'Suum cuique tribuere', detail: 'dar a cada uno lo suyo' },
          ],
        },
      ],
    },
    {
      title: 'Fuentes del Derecho, con la clasificación de la cátedra',
      rootLabel: 'Fuentes',
      branches: [
        {
          label: 'Cuáles son',
          detail: 'normas jurídicas, doctrina, usos y costumbres, jurisprudencia, equidad, principios generales del Derecho',
        },
        { label: 'Primigenias / otras', detail: 'primigenias: costumbres, conductas, principios y virtudes; el resto deriva de ellas' },
        {
          label: 'Formales / materiales',
          detail: 'formal: la forma en que se expresa la norma (ley, sentencia); material: los hechos y valores que le dan contenido',
        },
        {
          label: 'Directas / indirectas',
          detail: 'directas: contienen la norma (ley, costumbre); indirectas: ayudan a crearla o interpretarla (jurisprudencia, doctrina)',
        },
      ],
    },
  ],
  comparisonTables: [
    {
      title: 'Estado, Nación y gobierno',
      headers: ['Aspecto', 'Estado', 'Nación'],
      rows: [
        ['Qué es', 'Organización jurídica y política', 'Comunidad sociológica y cultural'],
        ['Se compone de', 'Población, territorio, poder y gobierno', 'Personas unidas por historia, lengua, cultura y un destino común'],
        ['Territorio', 'Indispensable', 'No es necesario'],
        ['Orden jurídico', 'Lo crea y lo aplica; es persona jurídica pública', 'No tiene uno propio'],
        ['Cómo nace', 'Por un acto jurídico-político (una constitución)', 'Se forma a lo largo de la historia'],
        ['Pueden no coincidir', 'Estado con varias naciones: Bolivia, España', 'Nación sin Estado: el pueblo kurdo'],
        ['En Argentina', 'El Estado Nacional es persona jurídica pública', '«Nación Argentina» es nombre oficial para sancionar leyes (art. 35 CN)'],
        ['¿Y el gobierno?', 'Es un elemento del Estado: los gobiernos cambian, el Estado permanece', '—'],
      ],
    },
    {
      title: 'Jerarquía normativa',
      headers: ['Escalón', 'Qué incluye', 'Ejemplo o fundamento'],
      rows: [
        ['1. Constitución y tratados de DDHH', 'Constitución Nacional y tratados de derechos humanos con jerarquía constitucional', 'Arts. 31 y 75 inc. 22 CN'],
        ['2. Tratados internacionales', 'Los demás tratados: están por encima de las leyes', 'Art. 75 inc. 22 CN'],
        ['3. Leyes del Congreso', 'Leyes de derecho común (códigos), federales y locales', 'Ley 24.156 de Administración Financiera'],
        ['4. Decretos del Poder Ejecutivo', 'Delegados y reglamentarios', 'Dto. 1023/01 (delegado) y Dto. 1030/16 (reglamentario)'],
        ['5. Resoluciones y disposiciones', 'Normas de los organismos', 'Disposición ONC 62/2024; Pliego Único de Bases y Condiciones Generales'],
        ['Regla', 'Una norma de abajo nunca puede contradecir a una de arriba', 'Art. 31 CN: supremacía constitucional'],
      ],
    },
    {
      title: 'Cómo se sanciona una ley',
      headers: ['Etapa', 'Qué pasa', 'Dato clave'],
      rows: [
        ['Iniciativa', 'Presentan el proyecto legisladores, el Poder Ejecutivo o los ciudadanos', 'Iniciativa popular (art. 39 CN)'],
        ['Constitutiva: Cámara de origen', 'Aprueba el proyecto', 'Si lo rechaza totalmente, no puede repetirse en las sesiones de ese año'],
        ['Constitutiva: Cámara revisora', 'Si también lo aprueba, la ley está sancionada', 'Si lo modifica, vuelve a la Cámara de origen'],
        ['Constitutiva: Poder Ejecutivo', 'Promulga en forma expresa (decreto) o tácita, o veta en todo o en parte', 'Promulgación tácita: 10 días hábiles sin veto (art. 80 CN)'],
        ['Eficacia: publicación', 'Se publica en el Boletín Oficial', 'Rige a los 8 días si no dice otra cosa (art. 5 CCyCN)'],
      ],
    },
  ],
  classNotes: [
    'El Derecho estudia la conducta del hombre y no es sólo la ley: no se puede ignorar la realidad (si una ley es cumplible), pero tampoco legalizar todo lo que pasa; hay que respetar los principios.',
    'Definición por causas: fenómeno complejo con causa material en la conducta humana en interferencia intersubjetiva, formal en la justicia, eficiente en la ley y final en el bien común.',
    'Ley en sentido amplio: toda norma jurídica. En sentido estricto: la sancionada por el Legislativo y promulgada por el Ejecutivo.',
    'Derecho anglosajón: los usos y costumbres no escritos tienen valor de ley.',
    'Ley y decreto: la ley la dicta el Congreso y el decreto el Ejecutivo; la ley tiene más jerarquía.',
    'El bien común se apoya en la sindéresis: el bien ha de hacerse y el mal ha de evitarse.',
    'Estado: grupo de individuos establecidos en un territorio y sujetos a un mismo gobierno. Estado de Derecho: hay un ordenamiento jurídico justo y sus transgresiones se sancionan.',
    'Orden público: condiciones fundamentales de la vida social, que no pueden alterarse por la voluntad de los individuos ni por normas extranjeras. Orden jurídico: normas vigentes en un lugar y tiempo (derecho positivo).',
    'Fuentes según las notas: normas jurídicas, doctrina, usos y costumbres, jurisprudencia, equidad y principios generales del Derecho.',
    'Sentencia y ley: la sentencia obliga a las partes de ese juicio; para invocarla en otro caso hay que plantearla en una nueva demanda. La ley es general.',
    'Derecho objetivo: la norma (por ejemplo, la LCT). Derecho subjetivo: la facultad que esa norma le da a una persona (el derecho del trabajador a cobrar vacaciones).',
  ],
  conceptMap: {
    caption: 'El Derecho se apoya en tres pilares; lo crea el Estado (que no es lo mismo que la Nación); se ordena en un orden jurídico; nace de las fuentes y se reparte en ramas.',
    rootLabel: 'Derecho',
    rootDetail: 'estudia la conducta humana en sociedad; no es sólo la ley',
    rootRelation: 'se apoya en',
    branches: [
      {
        relation: 'son',
        label: 'Pilares',
        detail: 'las tres dimensiones',
        children: [
          { label: 'Realidad', detail: 'hechos y conductas: la norma debe poder cumplirse' },
          { label: 'Normas', detail: 'la ley en sentido amplio' },
          { label: 'Principios', detail: 'lo justo: no todo lo que pasa se legaliza' },
        ],
      },
      {
        relation: 'no es igual a',
        label: 'Estado',
        detail: 'población, territorio, poder y gobierno',
        children: [
          { label: 'Nación', detail: 'comunidad con historia, lengua y cultura comunes' },
          { label: 'Gobierno', detail: 'órganos que ejercen el poder; cambia, el Estado queda' },
        ],
      },
      {
        relation: 'incluye',
        label: 'Orden jurídico',
        detail: 'normas vigentes en un lugar y tiempo',
        children: [
          { label: 'Orden público', detail: 'normas que nadie puede dejar sin efecto (art. 12)' },
          { label: 'Jerarquía', detail: 'Constitución, leyes, decretos, disposiciones' },
        ],
      },
      {
        relation: 'son',
        label: 'Fuentes',
        detail: 'de dónde nace la norma',
        children: [
          { label: 'Ley', detail: 'obliga; sentido amplio y estricto' },
          { label: 'Costumbre' },
          { label: 'Jurisprudencia', detail: 'fallos reiterados' },
          { label: 'Doctrina', detail: 'orienta, no obliga' },
        ],
      },
      {
        relation: 'se divide en',
        label: 'Ramas',
        children: [
          { label: 'Público', detail: 'constitucional, administrativo, penal, procesal, tributario' },
          { label: 'Privado', detail: 'civil, comercial, laboral, internacional privado' },
        ],
      },
    ],
  },
  solvedExamples: [
    {
      title: 'Orden público',
      situation: 'Un contratista acuerda con sus obreros que renuncian a las vacaciones pagas a cambio de un bono.',
      solution: 'La cláusula no vale: los derechos laborales mínimos son de orden público y las partes no pueden dejarlos sin efecto (art. 12 CCyCN).',
    },
    {
      title: 'Jerarquía normativa',
      situation: 'Un pliego particular (PBCP) agrega una causal de desestimación no subsanable que el reglamento no prevé.',
      solution: 'Es inválida: una norma inferior no puede contradecir a una superior, y el art. 66 Dto. 1030/16 prohíbe a los pliegos crear otras causales no subsanables.',
    },
    {
      title: 'Jurisprudencia como fuente',
      situation: 'En “Rivademar” (1989) la Corte reconoció que los municipios no son simples entes autárquicos.',
      solution: 'El criterio judicial luego pasó a la Constitución de 1994 (art. 123 CN, autonomía municipal). La jurisprudencia influye en la ley.',
    },
    {
      title: 'Ramas en una empresa de ingeniería',
      situation: 'Una constructora compra hierro, licita una ruta con Vialidad, contrata obreros y paga impuestos.',
      solution: 'Compra: derecho privado (civil y comercial). Licitación: derecho administrativo. Obreros: derecho del trabajo. Impuestos: derecho tributario.',
    },
  ],
  lawPyramid: {
    levels: [
      {
        title: 'Constitución Nacional y tratados de derechos humanos con jerarquía constitucional',
        detail: 'arts. 31 y 75 inc. 22 CN',
      },
      { title: 'Tratados internacionales', detail: 'están por encima de las leyes' },
      { title: 'Leyes del Congreso', detail: 'ej.: Ley 24.156 de Administración Financiera' },
      { title: 'Decretos del Poder Ejecutivo', detail: 'delegados (Dto. 1023/01) y reglamentarios (Dto. 1030/16)' },
      {
        title: 'Resoluciones y disposiciones',
        detail: 'ej.: Disposición ONC 62/2024, Pliego Único de Bases y Condiciones Generales',
      },
    ],
    note: 'Una norma de abajo nunca puede contradecir a una de arriba (art. 31 CN). La Unidad 5 recorre esta pirámide completa: Ley 24.156 → Dto. 1023/01 → Dto. 1030/16 → Disposición ONC 62/2024.',
  },
  lawProcess: {
    steps: [
      {
        title: 'Iniciativa',
        detail: 'presentan el proyecto legisladores, el Poder Ejecutivo o los ciudadanos (iniciativa popular, art. 39 CN)',
      },
      { title: 'Cámara de origen', detail: 'aprueba el proyecto' },
      { title: 'Cámara revisora', detail: 'si también lo aprueba, la ley está sancionada' },
      {
        title: 'Poder Ejecutivo',
        detail: 'la promulga en forma expresa (decreto) o tácita (si no la veta en 10 días hábiles, art. 80 CN), o la veta en todo o en parte',
      },
      { title: 'Publicación', detail: 'en el Boletín Oficial; rige a los 8 días si no dice otra cosa (art. 5 CCyCN)' },
    ],
    note: 'Etapas: iniciativa, constitutiva (las cámaras y el Ejecutivo) y de eficacia (publicación). Otras posibilidades: rechazo total de una cámara, rechazo o modificación parcial de la revisora (vuelve a la de origen) y veto del Ejecutivo. Clases de leyes que dicta el Congreso: de derecho común (los códigos), federales y locales.',
  },
};

const { mc, tf, cs, os, dc } = createUnitQuestionFactory('U1');

export const questionsU1: readonly Question[] = [
  mc({
    id: 'u1-mc-01',
    topic: 'Concepto de Derecho',
    difficulty: 1,
    firstMidterm: true,
    prompt: 'Según la cátedra, ¿qué estudia el Derecho?',
    answer: 'La conducta humana en sociedad, que no se reduce a la ley',
    distractors: [
      'Exclusivamente el texto de las leyes del Congreso',
      'Sólo las sentencias de la Corte y sus fundamentos',
      'Las costumbres sociales que carecen de sanción',
    ],
    at: 2,
    explanation:
      'Para la cátedra el Derecho estudia la conducta del hombre y no es sólo la ley: considera la realidad, las normas y los principios. Reducirlo a leyes o fallos deja afuera dos de sus pilares.',
    legalRef: 'Notas de clase U1 — concepto de Derecho',
  }),
  mc({
    id: 'u1-mc-02',
    topic: 'Pilares del Derecho',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Cuáles son los tres pilares del Derecho vistos en clase?',
    answer: 'Realidad, normas y principios',
    distractors: ['Población, territorio y poder', 'Ley, costumbre y jurisprudencia', 'Constitución, tratados y decretos'],
    at: 0,
    explanation:
      'La realidad (una norma debe poder cumplirse), las normas (con sanción) y los principios (lo justo: no se legaliza algo sólo porque pasa). Población y territorio son elementos del Estado; ley y costumbre, fuentes.',
    legalRef: 'Guía de pizarrón U1 — pilares del Derecho',
  }),
  mc({
    id: 'u1-mc-03',
    topic: 'Las cuatro causas',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'En la definición del Derecho por sus causas, ¿qué corresponde a la causa final?',
    answer: 'El bien común',
    distractors: ['La justicia', 'La ley en sentido amplio', 'La conducta humana'],
    at: 3,
    explanation:
      'Causa material: la conducta humana en interferencia intersubjetiva; formal: la justicia; eficiente: la ley; final: el bien común (el bien ha de hacerse y el mal evitarse).',
    legalRef: 'Notas de clase U1 — definición por causas',
  }),
  mc({
    id: 'u1-mc-04',
    topic: 'Preceptos de Ulpiano',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Cuál de los preceptos de Ulpiano es la base de la responsabilidad civil?',
    answer: 'Alterum non laedere: no dañar a otro',
    distractors: [
      'Honeste vivere: vivir honestamente',
      'Suum cuique tribuere: dar a cada uno lo suyo',
      'Pacta sunt servanda: lo pactado obliga',
    ],
    at: 1,
    explanation:
      'Los tres preceptos de Ulpiano son honeste vivere, alterum non laedere y suum cuique tribuere. El deber de no dañar a otro fundamenta la responsabilidad civil (U3). Pacta sunt servanda no es de Ulpiano: es el principio contractual de U4.',
    legalRef: 'Cuadro sinóptico U1 — Preceptos de Ulpiano',
  }),
  mc({
    id: 'u1-mc-05',
    topic: 'Elementos del Estado',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Cuáles son los elementos del Estado según la cátedra?',
    answer: 'Población, territorio, poder y gobierno',
    distractors: [
      'Historia, lengua, cultura y destino común',
      'Constitución, leyes, decretos y resoluciones',
      'Nación, partidos políticos, sindicatos y Iglesia',
    ],
    at: 2,
    explanation:
      'El Estado es un grupo de individuos establecidos en un territorio y sujetos a un mismo gobierno: población, territorio, poder y gobierno. Historia, lengua y cultura caracterizan a la Nación, no al Estado.',
    legalRef: 'Cuadro sinóptico U1 — El Estado',
  }),
  mc({
    id: 'u1-mc-06',
    topic: 'Estado y Nación',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Qué ejemplo usa la cátedra para mostrar una Nación sin Estado?',
    answer: 'El pueblo kurdo',
    distractors: ['El Estado Plurinacional de Bolivia', 'La República Argentina', 'España con sus autonomías'],
    at: 0,
    explanation:
      'La Nación es un concepto sociológico que no necesita territorio propio: el pueblo kurdo es Nación sin Estado. Bolivia y España son el ejemplo inverso: un Estado con varias naciones.',
    legalRef: 'Comparación U1 — Estado, Nación y gobierno',
  }),
  mc({
    id: 'u1-mc-07',
    topic: 'Orden público',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Qué caracteriza a las normas de orden público?',
    answer: 'Las partes no pueden dejarlas sin efecto por convenio',
    distractors: [
      'Sólo rigen para los organismos de la Administración',
      'Pueden renunciarse si ambas partes están de acuerdo',
      'Únicamente se aplican si no hay un contrato escrito',
    ],
    at: 3,
    explanation:
      'El art. 12 CCyCN dispone que las convenciones particulares no pueden dejar sin efecto las leyes en cuya observancia está interesado el orden público. La cláusula que lo intente es nula.',
    legalRef: 'Art. 12 CCyCN',
  }),
  mc({
    id: 'u1-mc-08',
    topic: 'Fuentes del Derecho',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Cuál de estas fuentes orienta la interpretación pero no obliga al juez?',
    answer: 'La doctrina de los juristas',
    distractors: ['La ley en sentido estricto', 'La Constitución Nacional', 'Un tratado de jerarquía constitucional'],
    at: 1,
    explanation:
      'La doctrina son los estudios y opiniones de juristas: no obliga, pero ayuda a interpretar. La ley es la fuente principal y obligatoria, y la Constitución y los tratados con jerarquía constitucional están en la cima de la pirámide.',
    legalRef: 'Cuadro sinóptico U1 — Fuentes del Derecho',
  }),
  mc({
    id: 'u1-mc-09',
    topic: 'Jurisprudencia',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'El fallo «Rivademar» (CSJN, 1989) se estudia como ejemplo de...',
    answer: 'Jurisprudencia que después recogió la Constitución',
    distractors: [
      'Doctrina que obliga a los jueces del país entero',
      'Costumbre comercial reconocida por la ley',
      'Ley en sentido estricto dictada por el Congreso',
    ],
    at: 2,
    explanation:
      'En «Rivademar» la Corte reconoció que los municipios no son simples entes autárquicos; ese criterio pasó a la Constitución de 1994 (art. 123 CN, autonomía municipal). Muestra cómo la jurisprudencia reiterada influye en la ley.',
    legalRef: 'CSJN «Rivademar» (1989); art. 123 CN',
  }),
  mc({
    id: 'u1-mc-10',
    topic: 'Ramas del Derecho',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Para la cátedra, ¿dónde se ubica el Derecho del Trabajo?',
    answer: 'En el Derecho privado, con muchas normas de orden público',
    distractors: [
      'En el Derecho público, porque interviene el Estado',
      'En el Derecho penal, por las sanciones al empleador',
      'Fuera de toda rama, como un derecho internacional',
    ],
    at: 0,
    explanation:
      'La cátedra ubica al Derecho laboral en el Derecho privado: regula relaciones entre particulares, aunque con muchas normas de orden público que protegen al trabajador (por eso algunos autores lo llaman derecho social).',
    legalRef: 'Cuadro sinóptico U1 — Ramas del Derecho (según la cátedra)',
  }),
  mc({
    id: 'u1-mc-11',
    topic: 'Ley en sentido amplio y estricto',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Qué es la ley en sentido estricto?',
    answer: 'La norma que sanciona el Congreso y promulga el Ejecutivo',
    distractors: [
      'Toda norma jurídica, cualquiera sea la autoridad que la dicte',
      'Cualquier sentencia firme dictada por la Corte Suprema',
      'El decreto reglamentario que dicta el Poder Ejecutivo',
    ],
    at: 3,
    explanation:
      'En sentido amplio, ley es toda norma jurídica. En sentido estricto, la sancionada por el Poder Legislativo y promulgada por el Ejecutivo. El decreto lo dicta el Ejecutivo y tiene menor jerarquía que la ley.',
    legalRef: 'Notas de clase U1 — ley en sentido amplio y estricto',
  }),
  tf({
    id: 'u1-tf-01',
    topic: 'Fuentes del Derecho',
    difficulty: 1,
    firstMidterm: true,
    statement: 'La doctrina de los juristas es fuente del Derecho, pero no obliga al juez.',
    isTrue: true,
    justification: 'Orienta la interpretación; la ley es la fuente obligatoria por excelencia.',
    wrongJustifications: [
      'Sólo tiene valor en el derecho anglosajón, donde reemplaza a la ley.',
      'El CCyCN la derogó como fuente y hoy sólo tiene valor histórico.',
    ],
    at: 0,
    explanation:
      'La doctrina es fuente indirecta: estudia y opina, ayuda a interpretar, pero no obliga. En el derecho anglosajón lo que vale como ley son los usos y costumbres no escritos, no la doctrina.',
    legalRef: 'Cuadro sinóptico U1 — Fuentes',
  }),
  tf({
    id: 'u1-tf-02',
    topic: 'Estado y gobierno',
    difficulty: 1,
    firstMidterm: true,
    statement: 'Estado y gobierno son sinónimos: cuando cambia el gobierno nace un Estado nuevo.',
    isTrue: false,
    justification: 'El gobierno es sólo un elemento del Estado; los gobiernos cambian y el Estado permanece.',
    wrongJustifications: [
      'Ambos se definen exclusivamente por la población y el territorio.',
      'El gobierno es la Nación organizada y por eso equivale al Estado.',
    ],
    at: 1,
    explanation:
      'El gobierno son los órganos que ejercen el poder del Estado. Es uno de sus cuatro elementos (población, territorio, poder y gobierno). Por eso un cambio de gobierno no crea un Estado nuevo.',
    legalRef: 'Comparación U1 — Estado, Nación y gobierno',
  }),
  tf({
    id: 'u1-tf-03',
    topic: 'Orden público',
    difficulty: 2,
    firstMidterm: true,
    statement: 'Un contrato puede dejar sin efecto una norma de orden público si ambas partes lo firman libremente.',
    isTrue: false,
    justification: 'El art. 12 CCyCN impide que las convenciones particulares dejen sin efecto esas normas.',
    wrongJustifications: [
      'La autonomía de la voluntad prevalece mientras no haya terceros perjudicados.',
      'Basta con que la firma de ambas partes esté certificada por un escribano.',
    ],
    at: 2,
    explanation:
      'El orden público reúne las condiciones fundamentales de la vida social; no se altera por voluntad de las partes ni por normas extranjeras. Ni el acuerdo libre ni la certificación de firmas salvan la cláusula.',
    legalRef: 'Art. 12 CCyCN',
  }),
  tf({
    id: 'u1-tf-04',
    topic: 'Estado y Nación',
    difficulty: 2,
    firstMidterm: true,
    statement: 'Puede existir una Nación sin Estado.',
    isTrue: true,
    justification: 'La Nación es sociológica y no necesita territorio ni orden jurídico propios, como los kurdos.',
    wrongJustifications: [
      'Toda Nación pierde su Estado cada vez que cambia de gobierno.',
      'La Nación es persona jurídica pública aunque carezca de población.',
    ],
    at: 0,
    explanation:
      'El Estado necesita territorio y orden jurídico; la Nación no: es una comunidad unida por historia, lengua y cultura. Por eso el pueblo kurdo es Nación sin Estado, y Bolivia es un Estado con varias naciones.',
    legalRef: 'Comparación U1 — Estado y Nación',
  }),
  tf({
    id: 'u1-tf-05',
    topic: 'Jerarquía normativa',
    difficulty: 2,
    firstMidterm: false,
    statement: 'Un decreto reglamentario puede contradecir una ley del Congreso si es posterior a ella.',
    isTrue: false,
    justification: 'Rige la supremacía del art. 31 CN: la norma inferior nunca contradice a la superior.',
    wrongJustifications: [
      'Siempre prevalece la norma posterior, aunque tenga menor jerarquía.',
      'El decreto reglamentario tiene la misma jerarquía que la Constitución.',
    ],
    at: 1,
    explanation:
      'La pirámide normativa ubica a las leyes por encima de los decretos del Ejecutivo. El criterio cronológico (ley posterior) sólo opera entre normas de igual jerarquía; nunca permite que un decreto contradiga una ley.',
    legalRef: 'Arts. 31, 75 inc. 22 y 99 inc. 2 CN',
  }),
  cs({
    id: 'u1-cs-01',
    topic: 'Orden público',
    difficulty: 2,
    firstMidterm: true,
    role: 'Asesor legal de la constructora',
    scenario:
      'Un contratista acuerda por escrito con sus obreros que renuncian a las vacaciones pagas a cambio de un bono de fin de obra. Todos firmaron sin presiones.',
    prompt: '¿Es válida la cláusula de renuncia a las vacaciones?',
    answer: 'No: los mínimos laborales son de orden público e irrenunciables',
    distractors: [
      'Sí: hubo acuerdo libre y una contraprestación económica',
      'Sí, siempre que el bono supere el valor de las vacaciones',
      'Sólo es válida si la homologa el escribano de la empresa',
    ],
    at: 1,
    explanation:
      'Los derechos laborales mínimos son de orden público: las partes no pueden dejarlos sin efecto (art. 12 CCyCN y art. 12 LCT). Es el ejemplo de clase para explicar qué es el orden público.',
    legalRef: 'Art. 12 CCyCN; art. 12 LCT',
  }),
  cs({
    id: 'u1-cs-02',
    topic: 'Ramas del Derecho',
    difficulty: 1,
    firstMidterm: true,
    role: 'Ingeniero gerente de una constructora',
    scenario:
      'Tu empresa compra hierro a un proveedor, se presenta a la licitación de una ruta convocada por Vialidad Nacional, contrata obreros y paga impuestos.',
    prompt: '¿Qué rama del Derecho rige la licitación con Vialidad?',
    answer: 'El Derecho administrativo, que es Derecho público',
    distractors: [
      'El Derecho comercial, porque la constructora es empresa',
      'El Derecho del trabajo, porque intervienen los obreros',
      'El Derecho civil, porque es un contrato entre partes',
    ],
    at: 3,
    explanation:
      'En la licitación el Estado actúa con poder (subordinación): es Derecho administrativo, rama del público. La compra de hierro es privado (civil y comercial), los obreros son Derecho del trabajo y los impuestos, Derecho tributario.',
    legalRef: 'Ejemplos U1 — Ramas en una empresa de ingeniería',
  }),
  cs({
    id: 'u1-cs-03',
    topic: 'Jerarquía normativa',
    difficulty: 3,
    firstMidterm: false,
    role: 'Integrante de la comisión evaluadora',
    scenario:
      'El Pliego de Bases y Condiciones Particulares de una licitación agrega una causal de desestimación no subsanable que el reglamento no prevé.',
    prompt: '¿Qué ocurre con esa causal agregada por el pliego?',
    answer: 'Es inválida: el pliego no puede contradecir el art. 66 Dto. 1030/16',
    distractors: [
      'Es válida, porque el pliego particular es ley para los oferentes',
      'Es válida si se publicó dos días en el Boletín Oficial',
      'Prevalece sobre el reglamento por ser la norma más específica',
    ],
    at: 0,
    explanation:
      'Una norma inferior nunca puede contradecir a una superior (art. 31 CN). El pliego está debajo del Dto. 1030/16, cuyo art. 66 fija una lista cerrada de causales no subsanables que los pliegos no pueden ampliar.',
    legalRef: 'Art. 31 CN; art. 66 Dto. 1030/16',
  }),
  os({
    id: 'u1-os-01',
    topic: 'Formación y sanción de la ley',
    difficulty: 1,
    firstMidterm: false,
    prompt: 'Ordená las etapas por las que pasa un proyecto hasta convertirse en ley vigente.',
    sequenceLabel: 'Primera etapa → última etapa',
    items: [
      'Iniciativa: presentación del proyecto',
      'Aprobación de la Cámara de origen',
      'Aprobación de la Cámara revisora (sanción)',
      'Promulgación por el Poder Ejecutivo',
      'Publicación en el Boletín Oficial',
    ],
    explanation:
      'Presentan el proyecto legisladores, el Ejecutivo o los ciudadanos; lo aprueba la cámara de origen y luego la revisora (sanción); el Ejecutivo la promulga expresa o tácitamente, y se publica en el Boletín Oficial (rige a los 8 días si no dice otra cosa).',
    legalRef: 'Arts. 39, 77–84 CN; art. 5 CCyCN',
  }),
  os({
    id: 'u1-os-02',
    topic: 'Pirámide normativa',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'Ordená estas normas de mayor a menor jerarquía.',
    sequenceLabel: 'Mayor jerarquía → menor jerarquía',
    items: [
      'Constitución Nacional',
      'Ley 24.156 de Administración Financiera',
      'Decreto Delegado 1023/01',
      'Decreto reglamentario 1030/16',
      'Disposición ONC 62/2024',
    ],
    explanation:
      'Es la pirámide que recorre la U5: Constitución → Ley 24.156 → Dto. 1023/01 (delegado, con rango de ley) → Dto. 1030/16 (reglamentario) → Disposición ONC 62/2024. Una norma de abajo nunca puede contradecir a una de arriba (art. 31 CN).',
    legalRef: 'Arts. 31 y 75 inc. 22 CN',
  }),
  dc({
    id: 'u1-dc-01',
    topic: 'Elementos del Estado',
    difficulty: 1,
    firstMidterm: true,
    prompt: 'Completá el esquema conceptual: ¿qué elemento del Estado falta?',
    diagramTitle: 'Elementos del Estado',
    rootLabel: 'Estado',
    rootSubtitle: 'Organización jurídico-política; persona jurídica pública',
    relationLabel: 'se compone de',
    nodes: [
      { label: 'Población', detail: 'Los habitantes' },
      { label: 'Territorio', detail: 'Donde vive la población y se ejerce la soberanía' },
      { label: 'Poder', detail: 'Capacidad del Estado para lograr sus fines' },
      { label: 'Gobierno', detail: 'Los órganos que ejercen el poder: cambian, el Estado permanece', isMissing: true },
    ],
    answer: 'Gobierno',
    distractors: ['Nación', 'Orden público', 'Jurisprudencia'],
    at: 2,
    explanation:
      'El Estado es el grupo de individuos establecidos en un territorio y sujetos a un mismo gobierno: población, territorio, poder y gobierno. La Nación es una comunidad sociológica que puede no tener Estado; el orden público limita la autonomía de la voluntad y la jurisprudencia es una fuente del Derecho.',
    legalRef: 'Notas de clase U1 — elementos del Estado',
  }),
  dc({
    id: 'u1-dc-02',
    topic: 'Elementos del Estado',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Completá la definición conceptual que falta en el esquema del Estado.',
    diagramTitle: 'Elementos del Estado — definiciones',
    rootLabel: 'Estado',
    rootSubtitle: 'Grupo de individuos en un territorio, sujetos a un mismo gobierno',
    relationLabel: 'se compone de',
    nodes: [
      { label: 'Población', detail: 'Los habitantes' },
      { label: 'Territorio', detail: 'Donde vive la población y se ejerce la soberanía' },
      { label: 'Poder', detail: 'Capacidad del Estado para lograr sus fines', isMissing: true, missingTarget: 'detail' },
      { label: 'Gobierno', detail: 'Los órganos que ejercen ese poder' },
    ],
    answer: 'Capacidad del Estado para lograr sus fines',
    distractors: [
      'Comunidad unida por historia, lengua y cultura',
      'Conjunto de normas vigentes en un lugar y tiempo',
      'Órganos que cambian con cada elección periódica',
    ],
    at: 3,
    explanation:
      'Poder es la capacidad del Estado para lograr sus fines; el gobierno son los órganos que lo ejercen (y cambian, mientras el Estado permanece). La comunidad con historia y lengua es la Nación y las normas vigentes forman el orden jurídico.',
    legalRef: 'Cuadro sinóptico U1 — El Estado',
  }),
  dc({
    id: 'u1-dc-03',
    topic: 'Pilares del Derecho',
    difficulty: 1,
    firstMidterm: true,
    prompt: 'Completá el esquema: ¿qué pilar del Derecho falta?',
    diagramTitle: 'Los pilares del Derecho (tres dimensiones)',
    rootLabel: 'Derecho',
    rootSubtitle: 'Estudia la conducta del hombre; no es sólo la ley',
    relationLabel: 'se apoya en',
    nodes: [
      { label: 'Realidad', detail: 'Conductas y hechos: la ley tiene que poder cumplirse' },
      { label: 'Normas', detail: 'Leyes y normas jurídicas, con sanción para quien no cumple', isMissing: true },
      { label: 'Principios', detail: 'Lo justo: no se legaliza algo sólo porque suele pasar' },
    ],
    answer: 'Normas',
    distractors: ['Territorio', 'Doctrina', 'Bien común'],
    at: 1,
    explanation:
      'Los tres pilares vistos en clase son realidad, normas y principios. El territorio es elemento del Estado, la doctrina es una fuente que orienta y el bien común es la causa final del Derecho, no uno de sus pilares.',
    legalRef: 'Cuadro sinóptico U1 — Los pilares del Derecho',
  }),
  dc({
    id: 'u1-dc-04',
    topic: 'Las cuatro causas',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Completá qué corresponde a la causa señalada en el esquema de las cuatro causas.',
    diagramTitle: 'Las cuatro causas del Derecho',
    rootLabel: 'Derecho',
    rootSubtitle: 'Fenómeno complejo definido por sus causas',
    relationLabel: 'causa',
    nodes: [
      { label: 'Material', detail: 'La conducta humana en interferencia intersubjetiva' },
      { label: 'Formal', detail: 'La justicia', isMissing: true, missingTarget: 'detail' },
      { label: 'Eficiente', detail: 'La ley en sentido amplio' },
      { label: 'Final', detail: 'El bien común' },
    ],
    answer: 'La justicia',
    distractors: ['El bien común', 'La conducta humana', 'La ley en sentido amplio'],
    at: 0,
    explanation:
      'Definición de las notas: causa material, la conducta humana en interferencia intersubjetiva; formal, la justicia; eficiente, la ley en sentido amplio; final, el bien común. Los distractores son las otras tres causas.',
    legalRef: 'Notas de clase U1 — definición por causas',
  }),
  mc({
    id: 'u1-mc-12',
    topic: 'Derecho objetivo y subjetivo',
    difficulty: 1,
    firstMidterm: true,
    prompt: 'El derecho del trabajador a cobrar sus vacaciones es un ejemplo de...',
    answer: 'Derecho subjetivo: la facultad que la norma le da',
    distractors: [
      'Derecho objetivo: la norma escrita de la LCT',
      'Derecho natural: un valor sin norma que lo recoja',
      'Fuente indirecta: un criterio de interpretación',
    ],
    at: 0,
    explanation:
      'El derecho objetivo es la norma (por ejemplo, la LCT); el subjetivo es la facultad que esa norma le otorga a una persona, como cobrar las vacaciones. Son dos caras del mismo fenómeno.',
    legalRef: 'Autoevaluación U1 — derecho objetivo y subjetivo',
  }),
  tf({
    id: 'u1-tf-06',
    topic: 'Derecho positivo y natural',
    difficulty: 2,
    firstMidterm: true,
    statement: 'El derecho positivo es el conjunto de normas vigentes en un lugar y tiempo determinados.',
    isTrue: true,
    justification: 'Coincide con el orden jurídico; el derecho natural, en cambio, son los principios de justicia.',
    wrongJustifications: [
      'Es el derecho que rige en todo tiempo y lugar, por encima de las leyes.',
      'Sólo comprende las sentencias firmes dictadas por la Corte Suprema.',
    ],
    at: 2,
    explanation:
      'Las notas definen el orden jurídico como las normas vigentes en un lugar y tiempo, es decir, el derecho positivo. El derecho natural apunta a lo justo con independencia de la norma: es el pilar de los principios.',
    legalRef: 'Notas de clase U1 — orden jurídico (derecho positivo)',
  }),
  mc({
    id: 'u1-mc-13',
    topic: 'Clasificación de las fuentes',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Según la clasificación de la cátedra, la jurisprudencia y la doctrina son fuentes...',
    answer: 'Indirectas: ayudan a crear o interpretar la norma',
    distractors: [
      'Directas: contienen la norma general obligatoria',
      'Primigenias: de ellas derivan todas las demás',
      'Materiales: son los hechos que dan contenido',
    ],
    at: 3,
    explanation:
      'Directas son las que contienen la norma (ley, costumbre); indirectas, las que ayudan a crearla o interpretarla (jurisprudencia, doctrina). Primigenias son costumbres, conductas, principios y virtudes; y la fuente material son los hechos y valores que dan contenido a la norma.',
    legalRef: 'Cuadro sinóptico U1 — Fuentes con la clasificación de la cátedra',
  }),
  tf({
    id: 'u1-tf-07',
    topic: 'Preceptos de Ulpiano',
    difficulty: 1,
    firstMidterm: true,
    statement: 'Pacta sunt servanda es uno de los tres preceptos de Ulpiano.',
    isTrue: false,
    justification: 'Los preceptos son honeste vivere, alterum non laedere y suum cuique tribuere.',
    wrongJustifications: [
      'Es el tercer precepto y reemplaza a dar a cada uno lo suyo.',
      'Ulpiano formuló cuatro preceptos y ese es el más importante.',
    ],
    at: 0,
    explanation:
      'Ulpiano resumió el Derecho en vivir honestamente, no dañar a otro y dar a cada uno lo suyo. Pacta sunt servanda (lo pactado obliga) es el principio de fuerza obligatoria del contrato que se estudia en la U4.',
    legalRef: 'Cuadro sinóptico U1 — Preceptos de Ulpiano',
  }),
  mc({
    id: 'u1-mc-14',
    topic: 'Formación de la ley',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Cuáles son las tres etapas de formación de la ley?',
    answer: 'Iniciativa, constitutiva y de eficacia',
    distractors: [
      'Sanción, veto y derogación expresa',
      'Proyecto, dictamen y sentencia firme',
      'Promulgación, reglamento y costumbre',
    ],
    at: 2,
    explanation:
      'Iniciativa: se presenta el proyecto. Constitutiva: lo aprueban ambas cámaras (sanción) y el Ejecutivo lo promulga o veta. Eficacia: se publica en el Boletín Oficial y rige a los 8 días si no dice otra cosa.',
    legalRef: 'Arts. 39, 77–84 CN; art. 5 CCyCN',
  }),
  mc({
    id: 'u1-mc-15',
    topic: 'Ley, decreto y sentencia',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Qué distingue conceptualmente a la sentencia de la ley y del decreto?',
    answer: 'Resuelve un caso y obliga sólo a las partes del juicio',
    distractors: [
      'La dicta el Ejecutivo y tiene menos jerarquía que la ley',
      'Es general y obliga a todos los habitantes del país',
      'La sancionan ambas cámaras y la promulga el Ejecutivo',
    ],
    at: 1,
    explanation:
      'La ley la sanciona el Congreso y es general; el decreto lo dicta el Ejecutivo y está debajo de la ley; la sentencia resuelve un caso concreto y obliga a las partes: para invocarla en otro caso hay que plantearla en una nueva demanda.',
    legalRef: 'Notas de clase U1 — ley, decreto y sentencia',
  }),
];
