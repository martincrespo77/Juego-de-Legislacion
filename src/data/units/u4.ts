import type { Question, UnitMetadata } from '../../types/game';
import { createUnitQuestionFactory } from '../builders';

export const unitU4: UnitMetadata = {
  id: 'U4',
  number: 4,
  title: 'Contratos',
  subtitle: 'Concepto, principios, elementos, forma, prueba y extinción ★',
  branch: 'privado',
  isFirstMidtermUnit: true,
  summary:
    'El acto jurídico que más usa un ingeniero: cómo se forma (oferta y aceptación), qué lo hace válido (consentimiento, objeto, causa y forma), cómo se clasifica y se prueba, qué defensas hay ante el incumplimiento y cómo termina.',
  keyPoints: [
    'Contrato (art. 957 CCyCN): acto jurídico bilateral por el que dos o más partes consienten crear, regular, modificar, transferir o extinguir relaciones patrimoniales.',
    'Principios: autonomía de la voluntad (perfeccionamiento y configuración), fuerza obligatoria (pacta sunt servanda), buena fe y efecto relativo.',
    'Elementos esenciales: consentimiento (oferta + aceptación), objeto lícito, posible y determinado, causa y, en algunos contratos, forma.',
    'Forma solemne absoluta (nulidad), solemne relativa (obligación de otorgar la forma) y probatoria; quien afirma un hecho, lo prueba.',
    'Ante el incumplimiento: excepción de incumplimiento (art. 1031) para suspender y pacto comisorio para resolver.',
    'Saneamiento: evicción y vicios ocultos (redhibitorios) en obras y materiales.',
    'Rescisión y revocación: ex nunc; resolución: ex tunc; nulidad: defecto de origen.',
  ],
  chalkboard: [
    {
      title: '1. Definición',
      bullets: [
        'CONTRATO (art. 957) = acto jurídico BILATERAL patrimonial',
        'Principios: autonomía · pacta sunt servanda · buena fe',
        'El juez no lo modifica, salvo ley u orden público (art. 960)',
      ],
    },
    {
      title: '2. Clasificación',
      bullets: [
        'Unilateral / bilateral · oneroso / gratuito · conmutativo / aleatorio',
        'Formal { solemne absoluto · solemne relativo · probatorio } / no formal',
        'Nominado / innominado · paritario / por adhesión / de consumo',
        'Extinción { rescisión ex nunc · resolución ex tunc · nulidad }',
      ],
    },
    {
      title: '3. Ejemplo de ingeniería y relación',
      bullets: [
        'Presupuesto con precio y plazo + «aceptamos» = contrato perfeccionado',
        'Compresor no entregado: suspendo el pago (exceptio, art. 1031)',
        '→ U5: si una parte es el Estado, es contrato administrativo',
      ],
    },
  ],
  professorQuestions: [
    {
      question: '¿Qué diferencia hay entre libertad de perfeccionamiento y de configuración?',
      answer:
        'Perfeccionamiento: decidir si contrato, con quién y cuándo nace el contrato. Configuración: diseñar su contenido. En un contrato por adhesión sólo hay libertad de perfeccionamiento: acepto o no.',
    },
    {
      question: 'Si existen contratos unilaterales, ¿por qué el contrato es un acto jurídico bilateral?',
      answer: 'Como acto jurídico siempre necesita dos o más voluntades. Como contrato puede ser unilateral si obliga a una sola parte, como la donación.',
    },
    {
      question: '¿Qué es la responsabilidad precontractual?',
      answer: 'La obligación de reparar los daños causados en las tratativas cuando una parte las rompe sin una buena razón, violando la buena fe.',
    },
    {
      question: '¿Rescisión, resolución y nulidad son lo mismo?',
      answer:
        'No. Rescisión: termina hacia el futuro (ex nunc). Resolución: un contrato válido se disuelve con efecto retroactivo (ex tunc) por un hecho posterior. Nulidad: defecto de origen, como si nunca hubiese existido.',
    },
    {
      question: '¿Cómo se ofrece la prueba en un juicio?',
      answer: 'La prueba documental se ofrece y se adjunta con la demanda; las demás se ofrecen y después se producen.',
    },
    {
      question: '¿Qué significa pacta sunt servanda?',
      answer: 'Que lo pactado debe cumplirse: el contrato válido es ley para las partes.',
    },
    {
      question: '¿Qué dos actos forman el consentimiento?',
      answer: 'La oferta y la aceptación. La aceptación perfecciona el contrato.',
    },
    {
      question: '¿Qué diferencia hay entre forma ad solemnitatem y ad probationem?',
      answer: 'En la solemne la forma es requisito de validez; en la probatoria sólo sirve para probar el contrato, que existe igual.',
    },
    {
      question: '¿Un juez puede cambiar el precio pactado en un contrato?',
      answer: 'En principio no. Sólo si la ley lo autoriza a pedido de parte, o de oficio si se afecta el orden público.',
    },
    {
      question: '¿La rescisión tiene efecto retroactivo?',
      answer: 'No. Opera ex nunc, hacia el futuro. La resolución, en cambio, es retroactiva (ex tunc).',
    },
  ],
  oralScript: [
    {
      column: 'Columna 1 · Qué es',
      speech:
        'El contrato es un acto jurídico bilateral: dos o más partes consienten crear, modificar o extinguir relaciones patrimoniales. Se apoya en la autonomía de la voluntad —libertad de perfeccionamiento, es decir, decidir si contrato, con quién y cuándo nace el contrato, y libertad de configuración, diseñar su contenido—, en la buena fe y en la fuerza obligatoria: pacta sunt servanda, el contrato es ley para las partes. Por eso el juez no puede modificarlo, salvo que lo autorice la ley o se afecte el orden público.',
    },
    {
      column: 'Columna 2 · Elementos y forma',
      speech:
        'Tiene cuatro elementos: consentimiento, que es oferta más aceptación; objeto lícito, posible y determinado; causa lícita; y, en algunos contratos, forma. Comprar un inmueble exige escritura pública; si falta, hay un vicio de forma. Quien afirma un hecho debe probarlo. Y aun antes de firmar hay deberes: quien rompe las tratativas sin motivo responde por responsabilidad precontractual.',
    },
    {
      column: 'Columna 3 · Clasificar y terminar',
      speech:
        'Los contratos se clasifican en pares: unilateral o bilateral, oneroso o gratuito, consensual o real. Si la otra parte no cumple tengo dos defensas: suspender mi prestación con la excepción de incumplimiento o resolver el contrato con el pacto comisorio. Termina por cumplimiento, por rescisión, que vale hacia el futuro, por resolución, que es retroactiva, o por nulidad, que viene de un defecto de origen.',
    },
    {
      column: 'Cierre',
      speech: 'Cuando una de las partes es el Estado, el contrato es administrativo: Unidad 5.',
    },
  ],
  keyPhrases: ['pacta sunt servanda', 'autonomía de la voluntad', 'ex nunc / ex tunc', 'exceptio non adimpleti contractus', 'ad solemnitatem', 'buena fe'],
  synopticCharts: [
    {
      title: 'Principios y límites',
      rootLabel: 'Contrato',
      rootDetail: 'acto jurídico bilateral sobre relaciones patrimoniales (art. 957)',
      branches: [
        {
          label: 'Autonomía de la voluntad',
          children: [
            { label: 'Libertad de perfeccionamiento', detail: 'decidir si contrato y con quién' },
            {
              label: 'Libertad de configuración',
              detail: 'decidir el contenido, dentro de la ley',
              example: 'en un contrato por adhesión (internet, telefonía) sólo hay libertad de aceptar o no',
            },
          ],
        },
        { label: 'Buena fe', detail: 'obliga a celebrar, interpretar y ejecutar lealmente (art. 961)' },
        { label: 'Fuerza obligatoria', detail: 'todo contrato válido obliga; sólo se modifica por acuerdo o por la ley (art. 959)' },
        {
          label: 'Facultad del juez',
          detail: 'no puede modificar lo convenido (art. 960)',
          children: [
            { label: 'Excepción 1', detail: 'cuando la ley lo autoriza y a pedido de parte', example: 'reducir intereses desproporcionados' },
            {
              label: 'Excepción 2',
              detail: 'cuando se afecta el orden público, incluso de oficio',
              example: 'cláusulas abusivas en contratos de consumo',
            },
          ],
        },
        { label: 'Invalidez', detail: 'incapacidad, error, fraude, simulación, causa ilícita' },
      ],
    },
    {
      title: 'Elementos esenciales',
      rootLabel: 'Elementos',
      branches: [
        {
          label: 'Consentimiento',
          detail: 'se forma con dos actos unilaterales',
          children: [
            {
              label: 'Oferta',
              detail: 'dirigida a persona determinada o determinable, con intención de obligarse y las precisiones necesarias (art. 972)',
            },
            { label: 'Aceptación', detail: 'conformidad con la oferta, expresa o tácita; perfecciona el contrato' },
          ],
        },
        {
          label: 'Objeto',
          detail: 'cosas o servicios lícitos, posibles y determinados o determinables',
          children: [
            { label: 'Excluidos', detail: 'cosas imposibles o fuera del comercio; herencia futura' },
            { label: 'Admitidos con aviso', detail: 'bienes futuros (si llegan a existir), ajenos o litigiosos' },
            { label: 'Cuerpo humano', detail: 'sin valor comercial; sólo según leyes especiales', example: 'ley de trasplante de órganos' },
          ],
        },
        { label: 'Causa', detail: 'el por qué y para qué se contrata; ilícita = nulidad' },
        {
          label: 'Forma',
          detail: 'medio por el que se exterioriza el consentimiento',
          children: [
            {
              label: 'Formales',
              children: [
                { label: 'Ad solemnitatem', detail: 'la forma es requisito de validez', example: 'donación de inmuebles en escritura pública' },
                { label: 'Ad probationem', detail: 'la forma sirve para probar el contrato' },
              ],
            },
            { label: 'No formales', detail: 'las partes eligen la forma', example: 'comprar una amoladora en una ferretería' },
          ],
        },
      ],
    },
    {
      title: 'Prueba de los contratos',
      rootLabel: 'Prueba',
      rootDetail: 'demostrar existencia y alcance del contrato',
      branches: [
        {
          label: 'Medios',
          detail:
            'instrumento público (escritura), instrumento privado, libros contables, testigos, confesión de parte, informes, reconocimiento judicial',
        },
        { label: 'Carga', detail: 'quien afirma un hecho controvertido debe probarlo' },
        { label: 'Ofrecimiento', detail: 'la documental se ofrece y se adjunta con la demanda; las demás se ofrecen y después se producen' },
      ],
    },
    {
      title: 'Cláusulas esenciales, naturales y accidentales',
      rootLabel: 'Cláusulas',
      rootDetail: 'definen obligaciones, previenen conflictos y dan seguridad jurídica',
      branches: [
        { label: 'Esenciales', detail: 'sin ellas el contrato no tiene sentido', example: 'objeto, precio, plazo y forma de pago' },
        {
          label: 'Naturales o tácitas',
          detail: 'se entienden incluidas por ley o costumbre aunque no se escriban',
          example: 'el pacto comisorio tácito; el salario mínimo en un contrato de trabajo',
        },
        {
          label: 'Accidentales',
          detail: 'las agregan las partes',
          children: [
            { label: 'Penal', detail: 'fija de antemano la indemnización por incumplimiento' },
            { label: 'Arbitraje', detail: 'los conflictos los resuelve un árbitro, no un juez' },
            { label: 'Exclusividad', detail: 'una parte no negocia con competidores' },
            { label: 'Confidencialidad', detail: 'la información no se revela a terceros' },
            { label: 'Pacto comisorio expreso', detail: 'facultad de resolver, escrita en el contrato (art. 1086)' },
          ],
        },
      ],
    },
  ],
  comparisonTables: [
    {
      title: 'Clasificación de los contratos',
      headers: ['Par', 'Criterio', 'Ejemplo'],
      rows: [
        [
          'Unilateral / bilateral',
          'Obligaciones para una sola parte o para ambas. El bilateral imperfecto nace unilateral y luego genera obligaciones para la otra parte.',
          'Donación sin cargo / compraventa, locación, obra. Imperfecto: mandato con gastos a reembolsar.',
        ],
        ['Consensual / real', 'Se perfecciona con el consentimiento o con la entrega de la cosa', 'Compraventa / comodato, depósito (según la cursada)'],
        ['Conmutativo / aleatorio', 'Ventajas conocidas al contratar o dependientes de un hecho incierto', 'Compraventa / juego, apuesta, rifa'],
        ['Oneroso / gratuito', 'Sacrificio con contraprestación o liberalidad', 'Locación de obra / donación'],
        ['Formal / no formal', 'La ley exige una forma o no', 'Compraventa de inmuebles / compra en el supermercado'],
        ['Nominado / innominado', 'Regulado o no por el Código', 'Compraventa / hospedaje, espectáculo público'],
        ['Ejecución inmediata / diferida', 'Efectos desde la celebración o desde un plazo', 'Compra en el supermercado / locación que empieza en 30 días'],
      ],
    },
    {
      title: 'Rescisión, resolución y nulidad',
      headers: ['Aspecto', 'Rescisión', 'Resolución', 'Nulidad'],
      rows: [
        [
          'Causa',
          'Acuerdo de partes o voluntad unilateral autorizada',
          'Hecho sobreviniente (incumplimiento, condición)',
          'Defecto originario en los elementos del acto',
        ],
        ['Efectos', 'Ex nunc: hacia el futuro', 'Ex tunc: retroactivos', 'Se declara por sentencia; el acto cae desde el origen'],
        ['Supone', 'Contrato válido, de tracto sucesivo', 'Contrato válido + acreedor cumplidor', 'Contrato inválido'],
        [
          'Ejemplo',
          'El inquilino deja la oficina a los 8 meses: los alquileres pagados quedan firmes',
          'El comprador no paga y se resuelve: se restituye lo recibido',
          'Compraventa firmada por un menor no emancipado',
        ],
      ],
    },
    {
      title: 'Pacto comisorio y excepción de incumplimiento',
      headers: ['Aspecto', 'Pacto comisorio', 'Exceptio non adimpleti contractus'],
      rows: [
        ['Qué permite', 'Resolver (terminar) el contrato si la otra parte incumple', 'Suspender mi prestación hasta que la otra cumpla u ofrezca cumplir'],
        [
          'Fuente',
          'Tácito: implícito en contratos con prestaciones recíprocas (arts. 1087–1089). Expreso: cláusula del contrato (art. 1086)',
          'Art. 1031 CCyCN; se plantea como acción o como excepción',
        ],
        [
          'Requisitos',
          'Incumplimiento de la otra parte y parte cumplidora',
          'Prestaciones simultáneas, incumplimiento grave y que quien la opone no esté en falta (Mosset Iturraspe)',
        ],
        ['Variante', '—', 'Non rite adimpleti: cumplimiento parcial o defectuoso (art. 1075)'],
      ],
    },
  ],
  classNotes: [
    'El contrato siempre es un acto jurídico bilateral: deben participar dos o más partes; si no, no es contrato. Como contrato, puede ser unilateral si obliga a una sola parte (la donación).',
    'Responsabilidad precontractual: obligación de pagar los daños causados durante las negociaciones previas, cuando una parte las rompe sin una buena razón.',
    'Sólo se puede exigir que la otra parte cumpla si uno ya cumplió; si no, los dos están en falta. La excepción de incumplimiento no puede usarse en forma abusiva.',
    'Las pruebas documentales se ofrecen y se adjuntan con la demanda; las demás se ofrecen y luego se producen.',
    'Resolución: el contrato se disuelve. Nulidad: es como si nunca hubiese existido.',
    'Un catálogo general sin destinatario no es oferta: es sólo una invitación a ofertar.',
  ],
  conceptMap: {
    caption: 'El contrato es un acto jurídico (U2) que crea obligaciones (U3). Sus principios explican por qué obliga; sus elementos, cuándo es válido.',
    rootLabel: 'Contrato',
    rootDetail: 'acto jurídico por el que dos o más partes consienten crear, regular, modificar, transferir o extinguir relaciones patrimoniales (art. 957)',
    rootRelation: 'se estudia por',
    branches: [
      {
        relation: 'son',
        label: 'Principios',
        children: [
          { label: 'Autonomía de la voluntad', detail: 'libertad de celebrar y de configurar el contenido' },
          { label: 'Buena fe', detail: 'al celebrar, interpretar y ejecutar' },
          { label: 'Fuerza obligatoria', detail: 'pacta sunt servanda: ley entre las partes' },
        ],
      },
      {
        relation: 'son',
        label: 'Elementos esenciales',
        children: [
          { label: 'Consentimiento', detail: 'oferta + aceptación' },
          { label: 'Objeto', detail: 'lícito, posible, determinado o determinable' },
          { label: 'Causa', detail: 'el por qué y para qué; debe ser lícita' },
          { label: 'Forma', detail: 'sólo cuando la ley la exige' },
        ],
      },
      {
        relation: 'en pares',
        label: 'Clasificación',
        children: [
          { label: 'Unilateral / bilateral' },
          { label: 'Oneroso / gratuito' },
          { label: 'Conmutativo / aleatorio' },
          { label: 'Formal / no formal' },
        ],
      },
      {
        relation: 'permite',
        label: 'Ante el incumplimiento',
        children: [
          { label: 'Pacto comisorio', detail: 'resolver el contrato' },
          { label: 'Excepción de incumplimiento', detail: 'suspender mi prestación (art. 1031)' },
        ],
      },
      {
        relation: 'por',
        label: 'Extinción',
        children: [
          { label: 'Cumplimiento', detail: 'modo normal' },
          { label: 'Rescisión', detail: 'hacia el futuro (ex nunc)' },
          { label: 'Resolución', detail: 'retroactiva (ex tunc)' },
          { label: 'Nulidad', detail: 'defecto de origen' },
        ],
      },
    ],
  },
  solvedExamples: [
    {
      title: '¿Hay oferta?',
      situation: 'Un proveedor envía a una empresa un presupuesto con precio, cantidad y plazo de entrega; la empresa contesta “aceptamos”.',
      solution: 'Sí: la oferta estaba dirigida a una persona determinada y tenía las precisiones necesarias. La aceptación perfeccionó el contrato. Un catálogo general sin destinatario sería sólo una invitación a ofertar.',
    },
    {
      title: 'Excepción de incumplimiento',
      situation: 'Compraventa de un compresor con pago contra entrega. El vendedor no entrega, pero reclama el precio.',
      solution: 'El comprador puede suspender el pago hasta que el vendedor entregue u ofrezca entregar (art. 1031).',
    },
    {
      title: 'Pacto comisorio',
      situation: 'El comprador de un terreno en cuotas deja de pagar.',
      solution: 'El vendedor puede resolver: con pacto tácito, intimando previamente; con pacto expreso, comunicando su decisión de resolver.',
    },
    {
      title: 'Responsabilidad precontractual',
      situation: 'Una empresa negocia durante meses una obra, hace que el contratista prepare estudios de suelo y corta las tratativas sin motivo.',
      solution: 'Debe reparar el daño por violar la buena fe en las tratativas (arts. 990–993 CCyCN): gastos hechos por confiar en el contrato. Complemento',
    },
  ],
};

const { mc, tf, cs, os, dc } = createUnitQuestionFactory('U4');

export const questionsU4: readonly Question[] = [
  mc({
    id: 'u4-mc-01',
    topic: 'Concepto de contrato',
    difficulty: 1,
    firstMidterm: true,
    prompt: 'Según el art. 957 CCyCN, el contrato es...',
    answer: 'El acto jurídico con el que dos o más partes regulan relaciones patrimoniales',
    distractors: [
      'El acto unilateral con el que una persona dispone de sus bienes a futuro',
      'La relación jurídica que nace siempre de un hecho ilícito dañoso',
      'El poder directo de una persona sobre una cosa, oponible a todos',
    ],
    at: 3,
    explanation:
      'Contrato es el acto jurídico mediante el cual dos o más partes manifiestan su consentimiento para crear, regular, modificar, transferir o extinguir relaciones jurídicas patrimoniales. El testamento es unilateral y el poder sobre la cosa es un derecho real.',
    legalRef: 'Art. 957 CCyCN',
  }),
  mc({
    id: 'u4-mc-02',
    topic: 'Principios contractuales',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Qué principio expresa que el contrato válido es ley para las partes?',
    answer: 'Fuerza obligatoria (pacta sunt servanda)',
    distractors: [
      'Efecto relativo (res inter alios acta)',
      'Buena fe en la ejecución del contrato',
      'Libertad de configuración del contenido',
    ],
    at: 0,
    explanation:
      'Todo contrato válidamente celebrado es obligatorio para las partes y sólo se modifica o extingue por acuerdo o en los supuestos legales (art. 959). El efecto relativo indica que no alcanza a terceros.',
    legalRef: 'Arts. 959 y 1021 CCyCN',
  }),
  mc({
    id: 'u4-mc-03',
    topic: 'Contratos por adhesión',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'En un contrato por adhesión (telefonía, internet), ¿qué libertad conserva el adherente?',
    answer: 'Sólo la de perfeccionamiento: aceptar o no',
    distractors: [
      'Sólo la de configuración: redactar cláusulas',
      'Ambas: negociar cada cláusula y el precio',
      'Ninguna: el contrato se le impone por ley',
    ],
    at: 2,
    explanation:
      'En la adhesión una parte redacta unilateralmente las cláusulas generales y la otra sólo decide si contrata. Por eso la ley controla las cláusulas abusivas, que se tienen por no escritas.',
    legalRef: 'Arts. 984–989 CCyCN',
  }),
  mc({
    id: 'u4-mc-04',
    topic: 'Oferta',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Cuándo una propuesta es oferta según el art. 972 CCyCN?',
    answer: 'Si va a persona determinada o determinable, con intención de obligarse y precisiones necesarias',
    distractors: [
      'Si se publica en un catálogo general dirigido al público, sin destinatario ni plazo',
      'Si el oferente la firma ante escribano, aunque no indique el precio ni la cantidad',
      'Si el destinatario la acepta tácitamente, aunque no tenga ningún contenido concreto',
    ],
    at: 1,
    explanation:
      'La oferta es la manifestación dirigida a persona determinada o determinable, con intención de obligarse y con las precisiones necesarias para establecer los efectos del contrato. Un catálogo general sin destinatario es sólo invitación a ofertar.',
    legalRef: 'Arts. 972 y 973 CCyCN',
  }),
  mc({
    id: 'u4-mc-05',
    topic: 'Objeto del contrato',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Qué requisitos debe reunir el objeto del contrato?',
    answer: 'Ser lícito, posible y determinado o determinable',
    distractors: [
      'Ser registrable, fungible y de alto valor económico',
      'Ser formal, solemne y otorgado ante un escribano',
      'Ser mueble, consumible y estar dentro del país',
    ],
    at: 3,
    explanation:
      'El objeto debe ser lícito, posible, determinado o determinable, susceptible de valoración económica y corresponder a un interés de las partes. Quedan excluidas las cosas fuera del comercio y la herencia futura.',
    legalRef: 'Arts. 1003 y 1004 CCyCN',
  }),
  mc({
    id: 'u4-mc-06',
    topic: 'Forma de los contratos',
    difficulty: 3,
    firstMidterm: true,
    prompt: 'Se dona un inmueble por instrumento privado, sin escritura pública. ¿Qué ocurre?',
    answer: 'Es nula: la escritura es forma solemne absoluta',
    distractors: [
      'Vale como obligación de otorgar la escritura',
      'Es válida si se prueba con dos testigos hábiles',
      'Vale como compraventa por el valor fiscal',
    ],
    at: 0,
    explanation:
      'La donación de inmuebles exige escritura pública bajo pena de nulidad: forma solemne absoluta. En la compraventa de inmuebles (solemne relativa) el instrumento privado vale como obligación de otorgar la escritura (art. 1018).',
    legalRef: 'Arts. 969, 1018 y 1552 CCyCN',
  }),
  mc({
    id: 'u4-mc-07',
    topic: 'Clasificación de los contratos',
    difficulty: 1,
    firstMidterm: true,
    prompt: 'Una apuesta, cuyas ventajas dependen de un acontecimiento incierto, es un contrato...',
    answer: 'Aleatorio',
    distractors: ['Conmutativo', 'Gratuito', 'Real'],
    at: 1,
    explanation:
      'Es aleatorio cuando las ventajas o pérdidas, para una o todas las partes, dependen de un acontecimiento incierto (juego, apuesta, rifa). En el conmutativo las ventajas se conocen al contratar, como en la compraventa.',
    legalRef: 'Art. 968 CCyCN',
  }),
  mc({
    id: 'u4-mc-08',
    topic: 'Seña',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'Si el contrato no dice nada, ¿cómo se interpreta la seña entregada?',
    answer: 'Como confirmatoria del acto',
    distractors: [
      'Como penitencial: cualquiera se arrepiente',
      'Como cláusula penal que reemplaza la deuda',
      'Como un depósito que se devuelve siempre',
    ],
    at: 2,
    explanation:
      'La señal o arras se interpreta como confirmatoria del acto, salvo que las partes pacten la facultad de arrepentirse (penitencial): quien la entregó la pierde y quien la recibió la devuelve doblada. Si el contrato se cumple, se imputa a la prestación.',
    legalRef: 'Art. 1059 CCyCN',
  }),
  mc({
    id: 'u4-mc-09',
    topic: 'Extinción del contrato',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Qué efecto tiene la resolución de un contrato por incumplimiento?',
    answer: 'Retroactivo (ex tunc): se restituye lo recibido',
    distractors: [
      'Sólo hacia el futuro (ex nunc), igual que la rescisión',
      'Ninguno hasta que el Congreso dicte una ley especial',
      'Convierte al contrato en uno a título gratuito',
    ],
    at: 3,
    explanation:
      'La resolución disuelve un contrato válido por un hecho posterior (incumplimiento, condición) con efecto retroactivo entre las partes. La rescisión unilateral y la revocación sólo producen efectos para el futuro.',
    legalRef: 'Arts. 1079 y 1080 CCyCN',
  }),
  mc({
    id: 'u4-mc-10',
    topic: 'Obligación de saneamiento',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'La viga de acero entregada tiene una fisura interna que no se veía al recibirla. ¿Qué garantía se invoca?',
    answer: 'Vicios ocultos o redhibitorios',
    distractors: ['Evicción por turbación de derecho', 'Excepción de incumplimiento', 'Responsabilidad precontractual'],
    at: 0,
    explanation:
      'Los vicios ocultos son defectos no ostensibles al recibir la cosa que la hacen impropia para su destino o disminuyen su utilidad. La evicción, en cambio, protege frente a una turbación de derecho de un tercero sobre la cosa.',
    legalRef: 'Arts. 1033, 1044 y 1051 CCyCN',
  }),
  tf({
    id: 'u4-tf-01',
    topic: 'Bilateralidad del acto',
    difficulty: 2,
    firstMidterm: true,
    statement: 'Aunque existan contratos unilaterales, todo contrato es un acto jurídico bilateral.',
    isTrue: true,
    justification: 'Como acto siempre requiere dos o más voluntades; como contrato puede obligar a una sola parte.',
    wrongJustifications: [
      'Todos los contratos generan obligaciones recíprocas para ambas partes.',
      'La donación es un contrato bilateral perfecto porque hay dos personas.',
    ],
    at: 1,
    explanation:
      'La clasificación unilateral/bilateral de los contratos mira a quién queda obligado (la donación obliga sólo al donante). Como acto jurídico, en cambio, el contrato siempre necesita el consentimiento de dos o más partes.',
    legalRef: 'Arts. 957 y 966 CCyCN',
  }),
  tf({
    id: 'u4-tf-02',
    topic: 'Facultades del juez',
    difficulty: 2,
    firstMidterm: true,
    statement: 'Un juez puede cambiar libremente el precio pactado si le parece injusto.',
    isTrue: false,
    justification: 'Sólo puede hacerlo si la ley lo autoriza a pedido de parte o si se afecta el orden público.',
    wrongJustifications: [
      'Puede porque el juez es la autoridad máxima sobre todo contrato.',
      'Puede siempre que una de las partes sea un profesional matriculado.',
    ],
    at: 0,
    explanation:
      'Los jueces no tienen facultades para modificar las estipulaciones de los contratos, excepto a pedido de una parte cuando la ley lo autoriza, o de oficio cuando se afecta, de modo manifiesto, el orden público.',
    legalRef: 'Art. 960 CCyCN',
  }),
  tf({
    id: 'u4-tf-03',
    topic: 'Forma y prueba',
    difficulty: 2,
    firstMidterm: true,
    statement: 'Si un contrato con forma ad probationem no la cumple, el contrato es nulo.',
    isTrue: false,
    justification: 'La forma probatoria sólo sirve para probar el contrato, que existe igual.',
    wrongJustifications: [
      'Es nulo porque toda forma exigida por la ley es solemne absoluta.',
      'Es nulo porque sin forma escrita no existe consentimiento válido.',
    ],
    at: 2,
    explanation:
      'En la forma ad solemnitatem la forma es requisito de validez; en la ad probationem sólo es un medio de prueba: el contrato vale y puede probarse por otros medios, como un principio de prueba por escrito.',
    legalRef: 'Arts. 969 y 1020 CCyCN',
  }),
  tf({
    id: 'u4-tf-04',
    topic: 'Rescisión',
    difficulty: 1,
    firstMidterm: false,
    statement: 'La rescisión produce efectos sólo hacia el futuro.',
    isTrue: true,
    justification: 'Opera ex nunc: las prestaciones ya cumplidas quedan firmes.',
    wrongJustifications: [
      'Supone un vicio de origen que destruye el contrato desde el inicio.',
      'Sólo procede en los contratos gratuitos y nunca en los onerosos.',
    ],
    at: 0,
    explanation:
      'Si el inquilino deja la oficina a los 8 meses, los alquileres pagados quedan firmes. La rescisión supone un contrato válido de tracto sucesivo; el vicio de origen es propio de la nulidad.',
    legalRef: 'Art. 1079 CCyCN',
  }),
  tf({
    id: 'u4-tf-05',
    topic: 'Pacto comisorio implícito',
    difficulty: 3,
    firstMidterm: false,
    statement: 'Con pacto comisorio implícito la parte cumplidora puede resolver sin intimar previamente.',
    isTrue: false,
    justification: 'Debe intimar a cumplir en un plazo no menor de 15 días, salvo las excepciones del art. 1088.',
    wrongJustifications: [
      'La resolución opera de pleno derecho con el solo incumplimiento.',
      'El pacto implícito tiene siempre los efectos del pacto expreso.',
    ],
    at: 1,
    explanation:
      'En la cláusula resolutoria implícita se requiere intimación con plazo no menor de 15 días, salvo plazo esencial vencido, negativa a cumplir o imposibilidad. Con pacto expreso basta comunicar la decisión de resolver (art. 1086).',
    legalRef: 'Arts. 1086–1088 CCyCN',
  }),
  cs({
    id: 'u4-cs-01',
    topic: 'Formación del consentimiento',
    difficulty: 1,
    firstMidterm: true,
    role: 'Jefe de compras de una empresa',
    scenario:
      'Un proveedor te envía un presupuesto dirigido a tu empresa con precio, cantidad y plazo de entrega de 20 tableros eléctricos. Respondés por correo: «Aceptamos».',
    prompt: '¿Hay contrato?',
    answer: 'Sí: la oferta tenía las precisiones necesarias y la aceptación lo perfeccionó',
    distractors: [
      'No: toda compraventa de equipos necesita escritura pública para existir',
      'No: un presupuesto es siempre una mera invitación a ofertar al público',
      'Recién al pagar el precio, porque la compraventa es un contrato real',
    ],
    at: 3,
    explanation:
      'La oferta estaba dirigida a persona determinada y tenía las precisiones necesarias; la aceptación conforme perfeccionó el contrato. La compraventa es consensual: no requiere entrega ni pago para nacer.',
    legalRef: 'Arts. 971, 972 y 978 CCyCN',
  }),
  cs({
    id: 'u4-cs-02',
    topic: 'Excepción de incumplimiento',
    difficulty: 2,
    firstMidterm: true,
    role: 'Comprador de un compresor industrial',
    scenario:
      'Compraste un compresor con pago contra entrega. El vendedor no lo entregó, pero te intima a pagar el precio completo.',
    prompt: '¿Qué defensa tenés?',
    answer: 'Suspender el pago con la excepción de incumplimiento',
    distractors: [
      'Pagar igual y reclamar después por la cláusula penal',
      'Resolver ya sin intimar, porque el pacto es implícito',
      'Pedir la nulidad del contrato por un vicio de la voluntad',
    ],
    at: 1,
    explanation:
      'En los contratos bilaterales con prestaciones simultáneas, una parte puede suspender su cumplimiento hasta que la otra cumpla u ofrezca cumplir (exceptio non adimpleti contractus). No debe usarse en forma abusiva.',
    legalRef: 'Art. 1031 CCyCN',
  }),
  cs({
    id: 'u4-cs-03',
    topic: 'Responsabilidad precontractual',
    difficulty: 2,
    firstMidterm: true,
    role: 'Contratista de obra',
    scenario:
      'Una empresa negocia con vos durante meses la construcción de una nave, te hace encargar estudios de suelo y luego corta las tratativas sin motivo.',
    prompt: '¿Qué responsabilidad tiene la empresa?',
    answer: 'Precontractual: repara los gastos hechos por confiar en el contrato',
    distractors: [
      'Ninguna: sin contrato firmado no existe deber jurídico alguno',
      'Contractual: debe pagar el precio total de la obra negociada',
      'Penal: rompió las tratativas con dolo y comete un delito',
    ],
    at: 2,
    explanation:
      'Durante las tratativas las partes deben obrar de buena fe. Quien las rompe sin una buena razón responde por el daño de quien confió en la celebración del contrato (gastos como los estudios de suelo), no por el precio de la obra.',
    legalRef: 'Arts. 990–993 CCyCN',
  }),
  os({
    id: 'u4-os-01',
    topic: 'Vida del contrato',
    difficulty: 1,
    firstMidterm: true,
    prompt: 'Ordená cronológicamente la vida normal de un contrato.',
    sequenceLabel: 'Primera etapa → última etapa',
    items: [
      'Tratativas preliminares',
      'Oferta',
      'Aceptación que perfecciona el contrato',
      'Ejecución de las prestaciones',
      'Extinción por cumplimiento',
    ],
    explanation:
      'Primero hay tratativas (con deber de buena fe), luego oferta y aceptación (el consentimiento se forma y el contrato se perfecciona), después se ejecutan las prestaciones y el modo normal de extinción es el cumplimiento.',
    legalRef: 'Arts. 971, 990 y 1079 CCyCN',
  }),
  os({
    id: 'u4-os-02',
    topic: 'Pacto comisorio implícito',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'Ordená los pasos para resolver un contrato por la cláusula resolutoria implícita.',
    sequenceLabel: 'Primer paso → último paso',
    items: [
      'Incumplimiento de la otra parte',
      'Intimación a cumplir en un plazo no menor de 15 días',
      'Vencimiento del plazo sin cumplimiento',
      'Resolución del contrato y restitución de prestaciones',
    ],
    explanation:
      'El acreedor cumplidor intima a cumplir con un plazo no menor de 15 días; si vence sin cumplimiento, el contrato queda resuelto y se restituyen las prestaciones (efecto retroactivo de la resolución).',
    legalRef: 'Arts. 1079, 1088 y 1089 CCyCN',
  }),
  dc({
    id: 'u4-dc-01',
    topic: 'Elementos esenciales del contrato',
    difficulty: 1,
    firstMidterm: true,
    prompt: 'Completá el esquema: ¿qué elemento esencial del contrato falta?',
    diagramTitle: 'Elementos esenciales del contrato',
    rootLabel: 'Contrato',
    rootSubtitle: 'Art. 957 CCyCN',
    relationLabel: 'requiere',
    nodes: [
      { label: 'Consentimiento', detail: 'Oferta + aceptación', isMissing: true },
      { label: 'Objeto', detail: 'Lícito, posible, determinado o determinable' },
      { label: 'Causa', detail: 'El por qué y para qué; debe ser lícita' },
      { label: 'Forma', detail: 'Sólo cuando la ley la exige' },
    ],
    answer: 'Consentimiento',
    distractors: ['Precio', 'Garantía', 'Seña'],
    at: 3,
    explanation:
      'Los elementos esenciales son consentimiento (oferta + aceptación), objeto, causa y forma (cuando la ley la exige). El precio es elemento de algunos contratos (compraventa), y la garantía y la seña son cláusulas o refuerzos accidentales.',
    legalRef: 'Arts. 957, 971, 1003, 1012 y 1015 CCyCN',
  }),
  dc({
    id: 'u4-dc-02',
    topic: 'Principios contractuales',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Completá la definición conceptual del principio señalado.',
    diagramTitle: 'Autonomía de la voluntad y principios del contrato',
    rootLabel: 'Principios del contrato',
    rootSubtitle: 'Explican por qué el contrato obliga',
    relationLabel: 'comprende',
    nodes: [
      { label: 'Libertad de perfeccionamiento', detail: 'Decidir si contrato, con quién y cuándo nace' },
      { label: 'Libertad de configuración', detail: 'Diseñar el contenido, dentro de la ley' },
      { label: 'Buena fe', detail: 'Celebrar, interpretar y ejecutar lealmente' },
      {
        label: 'Fuerza obligatoria — pacta sunt servanda',
        detail: 'El contrato válido es ley para las partes',
        isMissing: true,
        missingTarget: 'detail',
      },
    ],
    answer: 'El contrato válido es ley para las partes',
    distractors: [
      'Celebrar, interpretar y ejecutar con lealtad',
      'El juez puede reescribir lo que estime injusto',
      'Cada parte puede dejarlo sin efecto cuando quiera',
    ],
    at: 1,
    explanation:
      'Pacta sunt servanda: todo contrato válido obliga y sólo se modifica por acuerdo o por la ley (art. 959). El juez no puede modificarlo salvo que la ley lo autorice o se afecte el orden público (art. 960). La lealtad es la buena fe.',
    legalRef: 'Arts. 958–961 CCyCN',
  }),
  dc({
    id: 'u4-dc-03',
    topic: 'Cláusulas del contrato',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Completá el esquema: ¿qué clase de cláusula falta?',
    diagramTitle: 'Cláusulas del contrato',
    rootLabel: 'Cláusulas',
    rootSubtitle: 'Definen obligaciones y dan seguridad jurídica',
    relationLabel: 'pueden ser',
    nodes: [
      { label: 'Esenciales', detail: 'Sin ellas el contrato no tiene sentido: objeto, precio, plazo' },
      { label: 'Naturales o tácitas', detail: 'Incluidas por ley o costumbre aunque no se escriban', isMissing: true },
      { label: 'Accidentales', detail: 'Las agregan las partes: penal, arbitraje, confidencialidad' },
    ],
    answer: 'Naturales o tácitas',
    distractors: ['Exorbitantes', 'Leoninas', 'Abusivas'],
    at: 0,
    explanation:
      'Las cláusulas se clasifican en esenciales, naturales o tácitas (el pacto comisorio tácito, el salario mínimo en un contrato de trabajo) y accidentales. Las exorbitantes son propias del contrato administrativo (U5); leoninas y abusivas son cláusulas inválidas, no una categoría de la clasificación.',
    legalRef: 'Cuadro sinóptico U4 — Cláusulas',
  }),
  dc({
    id: 'u4-dc-04',
    topic: 'Extinción del contrato',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Completá el esquema: ¿qué vicisitud extintiva corresponde al nodo faltante?',
    diagramTitle: 'Vicisitudes extintivas e invalidez',
    rootLabel: 'Extinción del contrato',
    rootSubtitle: 'Además del cumplimiento, modo normal',
    relationLabel: 'por',
    nodes: [
      { label: 'Rescisión', detail: 'Hacia el futuro (ex nunc)' },
      { label: 'Resolución', detail: 'Retroactiva (ex tunc) por un hecho posterior', isMissing: true },
      { label: 'Nulidad', detail: 'Defecto de origen: como si nunca hubiese existido' },
    ],
    answer: 'Resolución',
    distractors: ['Novación', 'Revocación', 'Rescisión'],
    at: 2,
    explanation:
      'Rescisión: termina hacia el futuro (ex nunc). Resolución: el contrato válido se disuelve con efecto retroactivo (ex tunc) por un hecho sobreviniente como el incumplimiento. Nulidad: defecto originario. La novación es un modo de extinción de obligaciones (U3).',
    legalRef: 'Arts. 1076–1079 CCyCN; tabla U4 — Rescisión, resolución y nulidad',
  }),
  mc({
    id: 'u4-mc-11',
    topic: 'Bilateral imperfecto',
    difficulty: 3,
    firstMidterm: true,
    prompt: '¿Qué es un contrato bilateral imperfecto?',
    answer: 'El que nace unilateral y luego obliga también a la otra parte',
    distractors: [
      'El que obliga a ambas partes desde que se celebra',
      'El acto jurídico que sólo requiere una voluntad',
      'El que se perfecciona con la entrega de la cosa',
    ],
    at: 0,
    explanation:
      'El bilateral imperfecto nace unilateral y después genera obligaciones para la otra parte: por ejemplo, el mandato cuando el mandante debe reembolsar gastos. El que obliga a ambas desde el inicio es bilateral; el que se perfecciona con la entrega, real.',
    legalRef: 'Tabla U4 — Clasificación de los contratos',
  }),
  mc({
    id: 'u4-mc-12',
    topic: 'Consensuales y reales',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Según la cursada, el comodato y el depósito son contratos...',
    answer: 'Reales: se perfeccionan con la entrega de la cosa',
    distractors: [
      'Consensuales: alcanza con el acuerdo de voluntades',
      'Aleatorios: dependen de un acontecimiento incierto',
      'Formales: exigen siempre escritura pública',
    ],
    at: 3,
    explanation:
      'Consensual es el que se perfecciona con el consentimiento (compraventa); real, el que requiere la entrega de la cosa (comodato, depósito, según la cursada). Aleatorio es el que depende de un hecho incierto (juego, apuesta).',
    legalRef: 'Tabla U4 — Clasificación de los contratos',
  }),
  tf({
    id: 'u4-tf-06',
    topic: 'Forma solemne y probatoria',
    difficulty: 2,
    firstMidterm: true,
    statement: 'Si falta la forma ad probationem, el contrato no existe.',
    isTrue: false,
    justification: 'Esa forma sólo sirve para probarlo; la que es requisito de validez es la ad solemnitatem.',
    wrongJustifications: [
      'Toda forma exigida por la ley es siempre requisito de validez del acto.',
      'La forma probatoria sólo se aplica a los contratos administrativos.',
    ],
    at: 1,
    explanation:
      'En la forma solemne (ad solemnitatem) la forma es requisito de validez: la donación de inmuebles sin escritura es nula. En la probatoria (ad probationem) el contrato existe igual y la forma sólo sirve para probarlo.',
    legalRef: 'Arts. 969 y 1015–1020 CCyCN',
  }),
  mc({
    id: 'u4-mc-13',
    topic: 'Facultades del juez',
    difficulty: 3,
    firstMidterm: true,
    prompt: 'Según el art. 960 CCyCN, ¿cuándo puede el juez modificar un contrato de oficio?',
    answer: 'Cuando se afecta, de modo manifiesto, el orden público',
    distractors: [
      'Cuando una de las partes lo considera injusto',
      'Siempre que el contrato sea de ejecución diferida',
      'Cuando lo piden los acreedores de una de las partes',
    ],
    at: 2,
    explanation:
      'La regla es que el juez no modifica lo convenido. Excepciones: a pedido de parte cuando la ley lo autoriza (reducir intereses desproporcionados) y de oficio cuando se afecta de modo manifiesto el orden público (cláusulas abusivas de consumo).',
    legalRef: 'Art. 960 CCyCN',
  }),
  tf({
    id: 'u4-tf-07',
    topic: 'Ofrecimiento de la prueba',
    difficulty: 2,
    firstMidterm: true,
    statement: 'La prueba documental se ofrece y se adjunta con la demanda.',
    isTrue: true,
    justification: 'Los demás medios se ofrecen al demandar y se producen después.',
    wrongJustifications: [
      'Se presenta recién al alegar, cuando termina el período de prueba.',
      'La documental la incorpora el juez de oficio, sin ofrecimiento.',
    ],
    at: 2,
    explanation:
      'Nota de clase: las pruebas documentales se ofrecen y se adjuntan con la demanda; las demás (testigos, informes, pericias) se ofrecen y luego se producen. Rige además la carga: quien afirma un hecho controvertido debe probarlo.',
    legalRef: 'Notas de clase U4 — prueba',
  }),
  tf({
    id: 'u4-tf-08',
    topic: 'Conmutativos y aleatorios',
    difficulty: 1,
    firstMidterm: true,
    statement: 'La compraventa es un contrato conmutativo porque las ventajas se conocen al contratar.',
    isTrue: true,
    justification: 'En el conmutativo las ventajas son ciertas; en el aleatorio dependen de un hecho incierto.',
    wrongJustifications: [
      'Es conmutativo porque se perfecciona con la entrega de la cosa vendida.',
      'Es conmutativo porque obliga sólo al vendedor a entregar la cosa.',
    ],
    at: 0,
    explanation:
      'Conmutativo/aleatorio clasifica según que las ventajas se conozcan al contratar (compraventa) o dependan de un acontecimiento incierto (juego, apuesta, rifa). La entrega de la cosa define al contrato real, y obligar a una sola parte, al unilateral.',
    legalRef: 'Art. 968 CCyCN; tabla U4 — Clasificación',
  }),
];
