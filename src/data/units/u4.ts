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
  ],
};

const { mc, tf, cs, os } = createUnitQuestionFactory('U4');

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
];
