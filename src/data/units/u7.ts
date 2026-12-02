import type { Question, UnitMetadata } from '../../types/game';
import { createUnitQuestionFactory } from '../builders';

export const unitU7: UnitMetadata = {
  id: 'U7',
  number: 7,
  title: 'Sociedades en el Código Civil y Comercial',
  subtitle: 'Ley General de Sociedades 19.550, tipos, Sección IV y contabilidad',
  branch: 'privado',
  isFirstMidtermUnit: false,
  summary:
    'Qué es una sociedad (art. 1 LGS), qué cambió con la Ley 26.994 (unificación, fin de las sociedades civiles, SAU), qué tipos hay, qué pasa con las sociedades informales de la Sección IV, qué son las UT y quiénes están obligados a llevar contabilidad (art. 320 CCyCN).',
  keyPoints: [
    'Art. 1 LGS: una o más personas, organizadas según un tipo legal, hacen aportes para producir o intercambiar bienes o servicios y participan de beneficios y pérdidas.',
    'Ley 26.994 (vigente desde el 1/8/2015): unificó civil y comercial, derogó las sociedades civiles y creó la sociedad anónima unipersonal (SAU).',
    'La sociedad tiene personalidad diferenciada de sus socios; si se la usa para un fraude, rige la inoponibilidad de la personalidad jurídica.',
    'Elementos: affectio societatis, aportes y capital, tipicidad; son nulas las cláusulas leoninas.',
    'Regulares: SC, SCS, SCI, SRL (cuotas, hasta 50 socios), SA (acciones) y SCA; informales de la Sección IV: atípicas, de hecho, no inscriptas.',
    'UT: contrato asociativo sin personalidad jurídica, típico para licitaciones; debe llevar contabilidad.',
    'Art. 320 CCyCN: obligadas las personas jurídicas privadas y quienes tienen actividad económica organizada; excluidos profesionales liberales y agro sin empresa.',
  ],
  chalkboard: [
    {
      title: '1. Definición',
      bullets: [
        'SOCIEDAD (art. 1 LGS): 1 o más personas + tipo + aportes',
        '+ producir o intercambiar + beneficios y pérdidas',
        'Persona jurídica privada con personalidad propia',
        'Unipersonal → sólo SA (SAU)',
      ],
    },
    {
      title: '2. Clasificación',
      bullets: [
        'Regulares { SC · SCS · SCI · SRL (cuotas) · SA (acciones) · SCA }',
        'Informales Sección IV { atípicas · de hecho · no inscriptas }',
        'Contabilidad (art. 320) { obligados: PJ privadas, UT, empresa · excluidos: liberales, agro }',
      ],
    },
    {
      title: '3. Ejemplo de ingeniería y relación',
      bullets: [
        'Dos constructoras forman una UT para licitar un hospital',
        'Ingeniero independiente: excluido, pero puede llevar libros voluntariamente',
        '→ U4, U5 y U8: las sociedades contratan, licitan y emplean',
      ],
    },
  ],
  professorQuestions: [
    {
      question: '¿Qué es una UT?',
      answer:
        'Una unión transitoria: contrato asociativo entre empresas para una obra o servicio concreto, por ejemplo una licitación. No es persona jurídica, pero debe llevar contabilidad.',
    },
    {
      question: '¿Una sociedad de hecho es persona jurídica?',
      answer: 'Sí. Es una sociedad de la Sección IV de la LGS: informal, pero sigue siendo persona jurídica privada y debe llevar libros.',
    },
    {
      question: '¿Los socios responden con su patrimonio?',
      answer:
        'Depende del tipo: en la SRL y la SA, limitado a lo que suscribieron; en la colectiva, en forma ilimitada. Si usan la sociedad para un fraude, responden igual (inoponibilidad).',
    },
    {
      question: '¿Puede una sociedad tener un solo socio?',
      answer: 'Sí, pero bajo la LGS sólo como sociedad anónima unipersonal, y no puede constituirla otra sociedad unipersonal.',
    },
    {
      question: '¿Quiénes quedan excluidos de llevar contabilidad?',
      answer:
        'Las personas humanas con profesiones liberales y las actividades agropecuarias no organizadas como empresa; además, la jurisdicción local puede eximir por bajo volumen de giro.',
    },
  ],
};

const { mc, tf, cs, os } = createUnitQuestionFactory('U7');

export const questionsU7: readonly Question[] = [
  mc({
    id: 'u7-mc-01',
    topic: 'Concepto de sociedad',
    difficulty: 1,
    firstMidterm: false,
    prompt: '¿Qué exige el concepto de sociedad del art. 1 LGS?',
    answer: 'Organización según un tipo legal, aportes y participar de beneficios y pérdidas',
    distractors: [
      'Al menos tres socios, inscripción fiscal y reparto sólo de las ganancias',
      'Un contrato verbal entre amigos, sin aportes ni riesgo de pérdidas',
      'Un patrimonio afectado a un fin benéfico, sin socios ni ganancias',
    ],
    at: 1,
    explanation:
      'Hay sociedad si una o más personas, en forma organizada conforme a un tipo legal, se obligan a realizar aportes para la producción o intercambio de bienes o servicios, participando de los beneficios y soportando las pérdidas.',
    legalRef: 'Art. 1 Ley 19.550 (LGS)',
  }),
  mc({
    id: 'u7-mc-02',
    topic: 'Sociedad unipersonal',
    difficulty: 1,
    firstMidterm: false,
    prompt: 'Dentro de la LGS, ¿qué tipo admite un único socio?',
    answer: 'Sólo la sociedad anónima (SAU)',
    distractors: ['Sólo la SRL unipersonal', 'La sociedad colectiva', 'Cualquier tipo societario'],
    at: 3,
    explanation:
      'La sociedad unipersonal sólo puede constituirse como anónima y no puede constituirla otra sociedad unipersonal. No existe la SRL unipersonal; fuera de la LGS, la SAS (Ley 27.349) también admite un socio.',
    legalRef: 'Art. 1 LGS (texto Ley 26.994)',
  }),
  mc({
    id: 'u7-mc-03',
    topic: 'Reforma de la Ley 26.994',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Qué cambio introdujo la Ley 26.994 en materia societaria?',
    answer: 'Derogó las sociedades civiles y convirtió la Ley 19.550 en Ley General de Sociedades',
    distractors: [
      'Creó las sociedades civiles y derogó toda la Ley de Sociedades Comerciales',
      'Prohibió las sociedades anónimas y creó la SRL unipersonal obligatoria',
      'Eliminó la personalidad jurídica de todas las sociedades comerciales',
    ],
    at: 0,
    explanation:
      'El CCyCN (vigente desde el 1/8/2015) unificó el derecho civil y comercial, derogó las sociedades civiles y modificó la Ley 19.550, que pasó a llamarse Ley General de Sociedades e incorporó la SAU.',
    legalRef: 'Ley 26.994; LGS 19.550',
  }),
  mc({
    id: 'u7-mc-04',
    topic: 'SRL',
    difficulty: 1,
    firstMidterm: false,
    prompt: '¿Cuántos socios puede tener como máximo una SRL?',
    answer: '50 socios',
    distractors: ['20 socios', '100 socios', 'Sin ningún límite'],
    at: 2,
    explanation:
      'En la SRL el capital se divide en cuotas, los socios limitan su responsabilidad a la integración de las que suscriban y el número de socios no puede exceder de 50. La administración está a cargo de la gerencia.',
    legalRef: 'Arts. 146 y 157 LGS',
  }),
  mc({
    id: 'u7-mc-05',
    topic: 'Unión transitoria',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Qué es una Unión Transitoria (UT)?',
    answer: 'Un contrato asociativo sin personalidad jurídica, obligado a llevar contabilidad',
    distractors: [
      'Una sociedad anónima transitoria con personalidad jurídica propia',
      'Una persona jurídica pública creada para una licitación concreta',
      'Una asociación civil sin fines de lucro entre empresas del rubro',
    ],
    at: 1,
    explanation:
      'La UT reúne empresas para desarrollar una obra, servicio o suministro concreto. Los contratos asociativos no son sociedades ni personas jurídicas, pero la ley los considera entes contables obligados a llevar libros.',
    legalRef: 'Arts. 1442 y 1463 CCyCN; art. 320 CCyCN',
  }),
  mc({
    id: 'u7-mc-06',
    topic: 'Sociedades de la Sección IV',
    difficulty: 3,
    firstMidterm: false,
    prompt: '¿Cómo responden como regla los socios de una sociedad de la Sección IV frente a terceros?',
    answer: 'En forma mancomunada y por partes iguales, salvo pacto o reglas del tipo',
    distractors: [
      'En forma ilimitada y solidaria en todos los casos, sin excepción',
      'Limitada a sus aportes, igual que en una sociedad anónima inscripta',
      'No responden, porque la sociedad no inscripta no es sujeto de derecho',
    ],
    at: 3,
    explanation:
      'Los socios de las sociedades de la Sección IV responden frente a terceros como obligados simplemente mancomunados y por partes iguales, salvo que la solidaridad o una proporción distinta surja de estipulación expresa o de las reglas del tipo.',
    legalRef: 'Arts. 21–26 LGS (art. 24)',
  }),
  mc({
    id: 'u7-mc-07',
    topic: 'Obligados a llevar contabilidad',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Quién está EXCLUIDO de la obligación de llevar contabilidad (art. 320 CCyCN)?',
    answer: 'Un ingeniero que ejerce su profesión liberal sin empresa',
    distractors: [
      'Una sociedad de hecho integrada por tres socios',
      'Una unión transitoria formada para una obra',
      'Un martillero que actúa como auxiliar del comercio',
    ],
    at: 0,
    explanation:
      'Están obligadas todas las personas jurídicas privadas (incluso las informales), los entes contables como las UT, quienes tienen actividad económica organizada y los martilleros y corredores. Quedan excluidos los profesionales liberales y el agro no organizado como empresa.',
    legalRef: 'Art. 320 CCyCN',
  }),
  mc({
    id: 'u7-mc-08',
    topic: 'Registros contables',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Cuáles son los registros indispensables del art. 322 CCyCN?',
    answer: 'El Diario y el de Inventario y Balances',
    distractors: [
      'El libro de sueldos y el de actas de directorio',
      'El registro de marcas y el libro de quejas',
      'El libro de obra y el de órdenes de servicio',
    ],
    at: 2,
    explanation:
      'Son registros indispensables el Diario, el de Inventario y Balances, los que correspondan a una adecuada integración del sistema contable y los que exijan leyes especiales.',
    legalRef: 'Art. 322 CCyCN',
  }),
  mc({
    id: 'u7-mc-09',
    topic: 'Cláusulas leoninas',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Qué estipulación del contrato social es nula por leonina?',
    answer: 'Que un socio quede excluido de todo beneficio',
    distractors: [
      'Que la gerencia la ejerza uno de los socios',
      'Que los aportes se hagan en bienes y dinero',
      'Que el capital se divida en cuotas iguales',
    ],
    at: 1,
    explanation:
      'Son nulas las estipulaciones por las que un socio recibe todos los beneficios o se lo excluye de ellos, o se lo libera de contribuir a las pérdidas. Contradicen la esencia de la sociedad: participar de beneficios y pérdidas.',
    legalRef: 'Art. 13 LGS',
  }),
  mc({
    id: 'u7-mc-10',
    topic: 'Inoponibilidad de la personalidad',
    difficulty: 3,
    firstMidterm: false,
    prompt: '¿Qué permite la inoponibilidad de la personalidad jurídica?',
    answer: 'Imputar la actuación a los socios que usaron la sociedad para un fraude',
    distractors: [
      'Que la sociedad deje de llevar contabilidad durante un ejercicio',
      'Que los acreedores cobren a cualquier socio sin demostrar nada',
      'Que la sociedad cambie de tipo sin pasar por la asamblea',
    ],
    at: 3,
    explanation:
      'La sociedad tiene personalidad diferenciada (art. 2 LGS; art. 143 CCyCN). Pero si se la usa para fines extrasocietarios, violar la ley o frustrar derechos de terceros, la actuación se imputa a quienes la hicieron posible, que responden solidariamente.',
    legalRef: 'Art. 54 LGS; art. 144 CCyCN',
  }),
  tf({
    id: 'u7-tf-01',
    topic: 'Contabilidad de sociedades informales',
    difficulty: 1,
    firstMidterm: false,
    statement: 'Una sociedad de hecho no inscripta igual debe llevar contabilidad.',
    isTrue: true,
    justification: 'Es persona jurídica privada (Sección IV) y el art. 320 alcanza a todas ellas.',
    wrongJustifications: [
      'Toda persona humana está obligada a llevar contabilidad sin excepción.',
      'La autoridad fiscal la exige aunque la sociedad no sea persona jurídica.',
    ],
    at: 1,
    explanation:
      'Las sociedades informales de la Sección IV, pese a su informalidad, son personas jurídicas privadas y, por el primer párrafo del art. 320, deben llevar libros.',
    legalRef: 'Art. 320 CCyCN; Sección IV LGS',
  }),
  tf({
    id: 'u7-tf-02',
    topic: 'SAU',
    difficulty: 2,
    firstMidterm: false,
    statement: 'Una sociedad anónima unipersonal puede ser constituida por otra sociedad unipersonal.',
    isTrue: false,
    justification: 'El art. 1 LGS lo prohíbe expresamente.',
    wrongJustifications: [
      'Es posible porque la SAU admite cualquier socio único sin restricciones.',
      'Es posible siempre que ambas sociedades estén inscriptas en el registro.',
    ],
    at: 0,
    explanation:
      'El art. 1 LGS establece que la sociedad unipersonal sólo puede constituirse como anónima y que no puede constituirse por una sociedad unipersonal, para evitar cadenas de sociedades de un solo socio.',
    legalRef: 'Art. 1 LGS',
  }),
  tf({
    id: 'u7-tf-03',
    topic: 'Formalidades contables',
    difficulty: 2,
    firstMidterm: false,
    statement: 'En los libros contables se permite dejar espacios en blanco para completarlos luego.',
    isTrue: false,
    justification: 'Está prohibido dejar blancos, alterar el orden, interlinear, raspar o enmendar.',
    wrongJustifications: [
      'Se permite siempre que el contador firme cada una de las hojas.',
      'Se permite en los libros de las SRL, pero no en los de las SA.',
    ],
    at: 2,
    explanation:
      'Los libros deben llevarse en forma cronológica y sin alteraciones: se prohíbe alterar el orden de los asientos, dejar blancos, interlinear, raspar, enmendar o tachar, mutilar hojas o alterar la encuadernación.',
    legalRef: 'Arts. 323 y 324 CCyCN',
  }),
  tf({
    id: 'u7-tf-04',
    topic: 'Eficacia probatoria',
    difficulty: 3,
    firstMidterm: false,
    statement: 'La contabilidad llevada en forma legal puede usarse como medio de prueba en juicio.',
    isTrue: true,
    justification: 'El art. 330 CCyCN la admite; además prueba en contra de quien la lleva.',
    wrongJustifications: [
      'Hace plena fe como un instrumento público frente a cualquier persona.',
      'Sólo puede usarse en juicios penales y nunca en los civiles o comerciales.',
    ],
    at: 0,
    explanation:
      'La contabilidad obligada o voluntaria llevada en forma legal puede ser admitida en juicio como medio de prueba; sus registros prueban contra quien la lleva o sus sucesores, aunque no estén en forma.',
    legalRef: 'Art. 330 CCyCN',
  }),
  cs({
    id: 'u7-cs-01',
    topic: 'Sociedad unipersonal',
    difficulty: 1,
    firstMidterm: false,
    role: 'Ingeniero emprendedor',
    scenario: 'Querés crear una empresa de ingeniería sin socios y con responsabilidad limitada, usando un tipo de la Ley General de Sociedades.',
    prompt: '¿Qué tipo societario podés usar?',
    answer: 'Una sociedad anónima unipersonal (SAU)',
    distractors: [
      'Una SRL unipersonal de cuota única',
      'Una sociedad colectiva de un solo socio',
      'Ninguno: toda sociedad exige dos socios',
    ],
    at: 2,
    explanation:
      'Dentro de la LGS sólo la sociedad anónima puede ser unipersonal (SAU). No existe la SRL unipersonal. Fuera de la LGS, la SAS de la Ley 27.349 también admite un único socio.',
    legalRef: 'Art. 1 LGS; Ley 27.349',
  }),
  cs({
    id: 'u7-cs-02',
    topic: 'Unión transitoria',
    difficulty: 2,
    firstMidterm: false,
    role: 'Gerente de licitaciones de una constructora',
    scenario: 'Tu empresa y otra constructora quieren presentarse juntas en la licitación pública de un hospital, sin fusionarse.',
    prompt: '¿Qué figura les conviene?',
    answer: 'Una UT: contrato asociativo sin personalidad jurídica',
    distractors: [
      'Fusionarse en una nueva sociedad anónima',
      'Presentarse como simple asociación civil',
      'Constituir un consorcio de propiedad horizontal',
    ],
    at: 0,
    explanation:
      'La unión transitoria se crea para desarrollar o ejecutar una obra, servicio o suministro concreto, como una licitación. No es persona jurídica ni sociedad, pero debe llevar contabilidad como ente contable.',
    legalRef: 'Arts. 1442 y 1463–1469 CCyCN',
  }),
  cs({
    id: 'u7-cs-03',
    topic: 'Sociedad de hecho',
    difficulty: 2,
    firstMidterm: false,
    role: 'Contador asesor de tres socios',
    scenario: 'Tres amigos abrieron un taller de reparación de maquinaria vial sin inscribir ningún contrato social. Un proveedor les reclama una deuda.',
    prompt: '¿Cuál es la situación jurídica del taller?',
    answer: 'Sociedad de la Sección IV: persona jurídica que puede subsanarse',
    distractors: [
      'No hay sociedad: cada amigo es un comerciante aislado',
      'Es una UT: contrato asociativo que no necesita registros',
      'Es una SRL regular porque tiene menos de 50 socios',
    ],
    at: 3,
    explanation:
      'Es una sociedad de hecho de la Sección IV: persona jurídica privada informal que debe llevar libros. Puede subsanarse adoptando un tipo, y los socios responden en forma mancomunada salvo estipulación o reglas del tipo.',
    legalRef: 'Arts. 21–26 LGS',
  }),
  os({
    id: 'u7-os-01',
    topic: 'Vida de una sociedad',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'Ordená cronológicamente la vida de una SRL.',
    sequenceLabel: 'Primera etapa → última etapa',
    items: [
      'Contrato constitutivo con los aportes',
      'Inscripción en el Registro Público',
      'Actuación como sociedad regular',
      'Disolución',
      'Liquidación',
      'Cancelación de la inscripción',
    ],
    explanation:
      'La sociedad se constituye por contrato, queda regularmente constituida con la inscripción y actúa; disuelta, conserva su personalidad a los fines de la liquidación, y al terminar ésta se cancela la inscripción.',
    legalRef: 'Arts. 4, 7, 94, 101 y 112 LGS',
  }),
  os({
    id: 'u7-os-02',
    topic: 'Contabilidad voluntaria',
    difficulty: 3,
    firstMidterm: false,
    prompt: 'Un ingeniero independiente quiere llevar contabilidad voluntaria. Ordená los pasos.',
    sequenceLabel: 'Primer paso → último paso',
    items: [
      'Solicitud de inscripción en el Registro Público',
      'Habilitación de registros o rúbrica de libros',
      'Asientos cronológicos en el libro Diario',
      'Confección del Inventario y Balance del ejercicio',
    ],
    explanation:
      'Cualquier persona puede llevar contabilidad si solicita su inscripción y la habilitación de sus registros o la rúbrica de sus libros. Luego asienta las operaciones día por día y al cierre confecciona inventario y balance.',
    legalRef: 'Arts. 320, 321 y 326 CCyCN',
  }),
];
