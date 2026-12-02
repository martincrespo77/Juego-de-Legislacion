import type { Question, UnitMetadata } from '../../types/game';
import { createUnitQuestionFactory } from '../builders';

export const unitU2: UnitMetadata = {
  id: 'U2',
  number: 2,
  title: 'Sujetos del derecho, hechos y actos jurídicos, bienes y cosas',
  subtitle: 'Persona humana y jurídica; vicios de la voluntad ★',
  branch: 'privado',
  isFirstMidtermUnit: true,
  summary:
    'Quién puede tener derechos (personas humanas y jurídicas, con sus atributos y capacidad), cómo nacen y se transforman los derechos (hechos y actos jurídicos, con sus vicios) y sobre qué recaen (bienes y cosas).',
  keyPoints: [
    'Persona: todo ente susceptible de adquirir derechos y contraer obligaciones; humana (concepción → muerte) o jurídica (constitución → disolución).',
    'Atributos: nombre, domicilio (real, legal, especial), patrimonio, capacidad (de derecho y de hecho) y estado civil (sólo la humana).',
    'La persona jurídica tiene capacidad de derecho limitada por su objeto (especialidad) y actúa por sus representantes.',
    'Personas jurídicas responden en lo contractual, extracontractual y penal (multa, inhabilitación, clausura, suspensión; nunca prisión).',
    'Hecho voluntario = discernimiento + intención + libertad + manifestación exterior; el acto jurídico es el voluntario lícito que busca efectos jurídicos.',
    'Vicios de la voluntad: error, dolo (principal o incidental) y violencia; vicios del acto: lesión, simulación y fraude.',
    'Cosas: muebles/inmuebles, fungibles, consumibles, divisibles, principales/accesorias, frutos/productos; bienes del dominio público y privado del Estado.',
  ],
  chalkboard: [
    {
      title: '1. Definición',
      bullets: [
        'PERSONA = apta para adquirir derechos y contraer obligaciones',
        'Humana: concepción → muerte · Jurídica: constitución → disolución',
        'ACTO JURÍDICO (art. 259) = acto voluntario lícito con fin jurídico',
      ],
    },
    {
      title: '2. Clasificación',
      bullets: [
        'PJ pública { Estado, autárquicas, Iglesia Católica } · privada { sociedades, fundaciones, consorcio PH }',
        'Capacidad { de derecho → ser titular · de hecho → ejercer por sí }',
        'Hecho → jurídico → humano → voluntario → lícito (acto) / ilícito',
        'Vicios { error · dolo · violencia } { lesión · simulación · fraude }',
        'Cosas { muebles/inmuebles · fungibles · consumibles · frutos/productos }',
      ],
    },
    {
      title: '3. Ejemplo de ingeniería y relación',
      bullets: [
        'Horómetro adulterado de una retroexcavadora = dolo principal',
        'Cemento: mueble, fungible, consumible · Grúa torre: no fungible',
        '→ U3/U4: el acto jurídico más importante es el contrato, que crea obligaciones',
      ],
    },
  ],
  professorQuestions: [
    {
      question: 'Dame un ejemplo de incapacidad de derecho.',
      answer:
        'Los hermanos no pueden casarse entre sí; históricamente, la mujer sin derecho a voto. Un bebé no es ejemplo: tiene derechos, le falta capacidad de hecho.',
    },
    {
      question: '¿Qué diferencia hay entre un instrumento público y uno privado?',
      answer:
        'El público lo otorga un oficial público (escribano), queda en la matriz del protocolo, hace plena fe y sólo se ataca por redargución de falsedad. El privado lo firman las partes; la certificación de firma le da autenticidad y fecha cierta, pero no garantiza el contenido.',
    },
    {
      question: '¿El error de derecho sirve de excusa?',
      answer: 'No: la ley se presume conocida y nadie puede alegar su propia torpeza. El error de hecho sí anula si es esencial y excusable.',
    },
    {
      question: '¿El dolo se presume?',
      answer: 'No. Hay que probarlo con actos que muestren la intención de engañar o de dañar.',
    },
    {
      question: '¿Los socios responden por las deudas de la persona jurídica?',
      answer:
        'En principio no, porque tiene personalidad distinta. Sí responden si la usaron para un fraude: inoponibilidad de la personalidad jurídica (art. 144 CCyCN).',
    },
    {
      question: '¿Qué diferencia hay entre autarquía y autonomía?',
      answer:
        'Autarquía: el ente se administra dentro de normas que le dan. Autonomía: además dicta sus propias normas (universidades nacionales y municipios desde 1994).',
    },
  ],
};

const { mc, tf, cs, os } = createUnitQuestionFactory('U2');

export const questionsU2: readonly Question[] = [
  mc({
    id: 'u2-mc-01',
    topic: 'Concepto de persona',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Qué es persona para el Derecho?',
    answer: 'Todo ente susceptible de adquirir derechos y contraer obligaciones',
    distractors: [
      'Sólo el ser humano mayor de edad y con plena capacidad',
      'Únicamente quien está inscripto en el Registro Civil',
      'Todo ente que tenga un patrimonio propio registrado',
    ],
    at: 1,
    explanation:
      'Persona es todo ente susceptible de adquirir derechos y contraer obligaciones. Comprende a la humana (desde la concepción) y a la jurídica (ente al que la ley da aptitud para actuar según su objeto).',
    legalRef: 'Arts. 19 y 141 CCyCN; Ayuda memoria Persona 2020',
  }),
  mc({
    id: 'u2-mc-02',
    topic: 'Capacidad de derecho y de hecho',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Un bebé hereda un inmueble. ¿Qué capacidad le falta?',
    answer: 'La de hecho o ejercicio: actúan por él sus representantes',
    distractors: [
      'La de derecho: no puede ser titular de ningún bien',
      'Ambas: no puede heredar ni actuar por sí mismo',
      'Ninguna: puede vender por sí con autorización judicial',
    ],
    at: 3,
    explanation:
      'Capacidad de derecho es la aptitud para ser titular; la de hecho, para ejercer por sí. El bebé es dueño (tiene capacidad de derecho) pero no puede ejercer: la falta se suple con un representante.',
    legalRef: 'Arts. 22–24 CCyCN',
  }),
  mc({
    id: 'u2-mc-03',
    topic: 'Domicilio',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Qué domicilio eligen las partes en un contrato para los efectos de ese contrato?',
    answer: 'El domicilio especial',
    distractors: ['El domicilio real', 'El domicilio legal', 'El domicilio de origen'],
    at: 0,
    explanation:
      'El domicilio especial se constituye en un contrato para sus efectos (por ejemplo, el domicilio electrónico en COMPR.AR). El real es la residencia habitual y el legal lo fija la ley sin admitir prueba en contrario (ej. el del funcionario público).',
    legalRef: 'Arts. 73–75 CCyCN',
  }),
  mc({
    id: 'u2-mc-04',
    topic: 'Personas jurídicas públicas',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Cuál de estas es persona jurídica pública?',
    answer: 'La Iglesia Católica',
    distractors: ['Una fundación', 'Una mutual', 'Un consorcio de propiedad horizontal'],
    at: 2,
    explanation:
      'Son públicas el Estado nacional, provincias, CABA, municipios, entidades autárquicas, Estados extranjeros, organismos internacionales y la Iglesia Católica. Fundaciones, mutuales y el consorcio de propiedad horizontal son privadas.',
    legalRef: 'Arts. 146 y 148 CCyCN',
  }),
  mc({
    id: 'u2-mc-05',
    topic: 'Responsabilidad penal de la persona jurídica',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Qué sanción NO puede recibir una persona jurídica en sede penal?',
    answer: 'Prisión',
    distractors: ['Multa', 'Clausura', 'Inhabilitación'],
    at: 3,
    explanation:
      'Hoy se acepta la responsabilidad penal de las personas jurídicas: no tienen castigo de prisión, pero pueden recibir multa, inhabilitación, clausura o suspensión.',
    legalRef: 'Ayuda memoria Persona 2020 — Responsabilidad penal',
  }),
  mc({
    id: 'u2-mc-06',
    topic: 'Hechos voluntarios',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Qué hace voluntario a un hecho humano?',
    answer: 'Discernimiento, intención y libertad, más una manifestación exterior',
    distractors: [
      'Capacidad de derecho, patrimonio y domicilio, más un instrumento',
      'Oferta, aceptación y causa fin, más una forma solemne absoluta',
      'Dolo, culpa y negligencia, más un daño que sea resarcible',
    ],
    at: 1,
    explanation:
      'El acto voluntario se ejecuta con discernimiento, intención y libertad, y se manifiesta por un hecho exterior. Si falta alguno de esos elementos internos el hecho es involuntario y, en principio, no obliga.',
    legalRef: 'Arts. 260 y 261 CCyCN',
  }),
  mc({
    id: 'u2-mc-07',
    topic: 'Dolo',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Qué efecto tiene el dolo incidental?',
    answer: 'No anula el acto, pero obliga a reparar los daños',
    distractors: [
      'Anula el acto y además obliga a reparar los daños',
      'Anula el acto, pero no genera ninguna indemnización',
      'Ninguno, porque el dolo incidental se presume siempre',
    ],
    at: 0,
    explanation:
      'El dolo principal o esencial determina el acto: da nulidad más daños. El incidental no lo determina (el acto se hubiera hecho igual, en otras condiciones): sólo da derecho a reparación. Además, el dolo nunca se presume.',
    legalRef: 'Arts. 271–275 CCyCN',
  }),
  mc({
    id: 'u2-mc-08',
    topic: 'Error',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Sirve el error de derecho como excusa para anular un acto?',
    answer: 'No, porque la ley se presume conocida por todos',
    distractors: [
      'Sí, siempre que el error sea esencial y reconocible',
      'Sí, si quien se equivocó no tenía un abogado propio',
      'Sólo si el acto se otorgó en un instrumento privado',
    ],
    at: 2,
    explanation:
      'La ignorancia de las leyes no sirve de excusa (art. 8 CCyCN). El error de hecho, en cambio, anula el acto si es esencial y reconocible por el destinatario (el material de cátedra lo expresa como esencial y excusable); además, nadie puede alegar su propia torpeza.',
    legalRef: 'Arts. 8, 265 y 266 CCyCN',
  }),
  mc({
    id: 'u2-mc-09',
    topic: 'Instrumentos públicos y privados',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Cómo se ataca la fe de un instrumento público?',
    answer: 'Sólo por redargución de falsedad',
    distractors: [
      'Con el simple desconocimiento de la firma',
      'Con un testigo que declare lo contrario',
      'Pidiendo la certificación de otro escribano',
    ],
    at: 1,
    explanation:
      'El instrumento público lo otorga un oficial público y hace plena fe: sólo se destruye por redargución de falsedad. El privado vale una vez reconocida la firma; desconocerla es la vía para atacarlo.',
    legalRef: 'Arts. 289, 296 y 314 CCyCN',
  }),
  mc({
    id: 'u2-mc-10',
    topic: 'Frutos y productos',
    difficulty: 1,
    firstMidterm: false,
    prompt: '¿Qué distingue a un fruto de un producto?',
    answer: 'El fruto se renueva sin alterar la cosa; el producto la agota',
    distractors: [
      'El fruto es inmueble; el producto siempre es cosa mueble',
      'El fruto es del Estado; el producto es del particular',
      'El fruto es fungible; el producto nunca puede serlo',
    ],
    at: 3,
    explanation:
      'Los frutos (naturales, industriales o civiles) se producen periódicamente sin alterar la sustancia de la cosa, como una cosecha o un alquiler. El producto, una vez extraído, no se regenera, como el mineral de una mina.',
    legalRef: 'Art. 233 CCyCN',
  }),
  mc({
    id: 'u2-mc-11',
    topic: 'Bienes del Estado',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Puede venderse una plaza pública?',
    answer: 'No mientras sea del dominio público: antes debe desafectarse por ley',
    distractors: [
      'Sí, porque todos los bienes del Estado son de dominio privado',
      'Sí, con la sola decisión del intendente y sin ninguna ley',
      'No, nunca, aunque una ley la desafecte del uso público',
    ],
    at: 0,
    explanation:
      'Los bienes del dominio público (ríos, calles, plazas) son de uso de todos y están fuera del comercio: son inenajenables mientras no se desafecten por ley. Los del dominio privado del Estado se tienen como un particular.',
    legalRef: 'Arts. 235–237 CCyCN',
  }),
  tf({
    id: 'u2-tf-01',
    topic: 'Capacidad de la persona jurídica',
    difficulty: 2,
    firstMidterm: true,
    statement: 'La persona jurídica tiene capacidad de hecho para actuar por sí misma.',
    isTrue: false,
    justification: 'Actúa siempre por sus representantes u órganos; tiene capacidad de derecho limitada por su objeto.',
    wrongJustifications: [
      'Tiene capacidad de hecho porque cuenta con un domicilio real propio.',
      'Tiene capacidad de hecho porque la ley le reconoce un estado civil.',
    ],
    at: 2,
    explanation:
      'Según la clase, esa es la diferencia principal con la persona humana: la jurídica no puede actuar por sí misma, siempre lo hace por representantes, y sólo dentro de su objeto (principio de especialidad).',
    legalRef: 'Art. 141 CCyCN; notas de clase U2',
  }),
  tf({
    id: 'u2-tf-02',
    topic: 'Dolo',
    difficulty: 1,
    firstMidterm: true,
    statement: 'El dolo no se presume: quien lo alega debe probarlo.',
    isTrue: true,
    justification: 'Hay que demostrar con hechos concretos la intención de engañar o de dañar.',
    wrongJustifications: [
      'El dolo sólo existe en el derecho penal y no en los actos civiles.',
      'Basta con acreditar que el acto resultó perjudicial para presumirlo.',
    ],
    at: 0,
    explanation:
      'El dolo es engaño, artificio u ocultamiento para lograr el acto. Como no se presume, la víctima debe probar la maquinación. Un acto perjudicial no implica por sí mismo que hubo dolo.',
    legalRef: 'Art. 271 CCyCN; notas de clase U2',
  }),
  tf({
    id: 'u2-tf-03',
    topic: 'Violencia',
    difficulty: 2,
    firstMidterm: true,
    statement: 'La violencia, sea fuerza física o intimidación, permite anular el acto y reclamar daños.',
    isTrue: true,
    justification: 'Vicia la libertad del agente; el acto es nulo y el autor debe reparar el daño.',
    wrongJustifications: [
      'Es un vicio de la buena fe, igual que la simulación y el fraude.',
      'Sólo produce efectos si el acto se otorgó en instrumento público.',
    ],
    at: 1,
    explanation:
      'La fuerza irresistible y las amenazas que generan temor fundado de sufrir un mal grave vician la libertad: el acto es nulo y además hay daños. La simulación y el fraude son vicios de la buena fe, no de la voluntad.',
    legalRef: 'Arts. 276–278 CCyCN',
  }),
  tf({
    id: 'u2-tf-04',
    topic: 'Personalidad diferenciada',
    difficulty: 2,
    firstMidterm: true,
    statement: 'Los socios responden siempre con su patrimonio por las deudas de la persona jurídica.',
    isTrue: false,
    justification: 'Tiene personalidad diferenciada; sólo responden si la usaron para un fraude (art. 144).',
    wrongJustifications: [
      'Responden siempre porque la persona jurídica carece de patrimonio propio.',
      'Responden siempre porque sólo ellos tienen capacidad de hecho.',
    ],
    at: 0,
    explanation:
      'La persona jurídica tiene personalidad distinta de la de sus miembros (art. 143). Si se la usa para fines ajenos a su objeto o para violar la ley, la actuación se imputa a quienes la hicieron posible (inoponibilidad, art. 144).',
    legalRef: 'Arts. 143 y 144 CCyCN',
  }),
  tf({
    id: 'u2-tf-05',
    topic: 'Clasificación de las cosas',
    difficulty: 1,
    firstMidterm: false,
    statement: 'Las bolsas de cemento de una obra son cosas no fungibles.',
    isTrue: false,
    justification: 'Son fungibles: cada bolsa equivale a otra de la misma especie y cantidad.',
    wrongJustifications: [
      'Son no fungibles porque cada bolsa lleva impreso su número de lote.',
      'Son no fungibles porque se consumen al primer uso en la obra.',
    ],
    at: 2,
    explanation:
      'Fungibles son las cosas en que todo individuo de la especie equivale a otro y pueden sustituirse. El cemento es mueble, fungible, consumible y divisible. Consumible y fungible son categorías distintas.',
    legalRef: 'Arts. 231 y 232 CCyCN',
  }),
  cs({
    id: 'u2-cs-01',
    topic: 'Principio de especialidad',
    difficulty: 2,
    firstMidterm: true,
    role: 'Asesor de una SRL constructora',
    scenario:
      'Una SRL cuyo objeto social es la construcción de obras civiles quiere empezar a vender seguros a sus clientes para aumentar ingresos.',
    prompt: '¿Puede hacerlo sin cambiar su objeto?',
    answer: 'No: la persona jurídica sólo actúa dentro de su objeto',
    distractors: [
      'Sí: tiene plena capacidad de hecho como cualquier persona',
      'Sí, si lo aprueba la mayoría de los socios en una reunión',
      'Sí, porque el objeto social sólo obliga a los socios',
    ],
    at: 2,
    explanation:
      'Por el principio de especialidad la capacidad de derecho de la persona jurídica está limitada a su objeto. Una constructora no puede vender seguros, igual que una aseguradora no puede operar como banco.',
    legalRef: 'Art. 141 CCyCN',
  }),
  cs({
    id: 'u2-cs-02',
    topic: 'Vicios de la voluntad',
    difficulty: 2,
    firstMidterm: true,
    role: 'Abogado del comprador de maquinaria',
    scenario:
      'Tu cliente compró una retroexcavadora usada. Después descubre que el vendedor adulteró el horómetro para mostrar menos horas de uso; sin esa maniobra no la hubiera comprado.',
    prompt: '¿Qué vicio hay y qué puede reclamar?',
    answer: 'Dolo principal: nulidad del acto y reparación de daños',
    distractors: [
      'Dolo incidental: sólo cabe pedir una rebaja del precio',
      'Error de derecho: no hay acción porque la ley se presume',
      'Lesión: debe probar que explotaron su inexperiencia',
    ],
    at: 1,
    explanation:
      'El engaño determinó la voluntad: sin él no habría comprado. Es dolo esencial o principal, que da nulidad más daños. Si la hubiera comprado igual pero más barata, el dolo sería incidental: sólo daños.',
    legalRef: 'Arts. 271–275 CCyCN; comparación de vicios U2',
  }),
  cs({
    id: 'u2-cs-03',
    topic: 'Simulación y fraude',
    difficulty: 3,
    firstMidterm: true,
    role: 'Abogado de los acreedores',
    scenario:
      'Un empresario muy endeudado «vende» su camioneta a su cuñado por un precio simbólico para que sus acreedores no se la embarguen. La camioneta la sigue usando él.',
    prompt: '¿Cómo calificás el acto y qué pueden pedir los acreedores?',
    answer: 'Simulación en fraude de acreedores: piden la inoponibilidad',
    distractors: [
      'Acto válido: el dueño dispone libremente de sus bienes',
      'Lesión: sólo el cuñado puede pedir que se anule el acto',
      'Error esencial: el vendedor puede anularlo cuando quiera',
    ],
    at: 3,
    explanation:
      'Se oculta un acto bajo la apariencia de otro (simulación) y, además, el deudor enajena bienes en perjuicio de sus acreedores (fraude). Los acreedores pueden pedir que el acto les sea declarado inoponible.',
    legalRef: 'Arts. 333–342 CCyCN',
  }),
  os({
    id: 'u2-os-01',
    topic: 'Del hecho al acto jurídico',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Ordená la clasificación de los hechos, de lo más general a lo más específico, hasta llegar al acto jurídico.',
    sequenceLabel: 'Más general → más específico',
    items: ['Hecho', 'Hecho jurídico', 'Hecho humano', 'Hecho humano voluntario', 'Acto voluntario lícito', 'Acto jurídico'],
    explanation:
      'Todo acontecimiento es un hecho; si produce efectos jurídicos es hecho jurídico; puede ser humano; si hay discernimiento, intención y libertad es voluntario; si es lícito y busca de modo inmediato un efecto jurídico, es acto jurídico (art. 259).',
    legalRef: 'Arts. 257–259 CCyCN',
  }),
  os({
    id: 'u2-os-02',
    topic: 'Imputación de las consecuencias',
    difficulty: 3,
    firstMidterm: false,
    prompt: 'Ordená las consecuencias de un hecho voluntario, de la más próxima a la más lejana.',
    sequenceLabel: 'Más próxima → más lejana',
    items: ['Consecuencias inmediatas', 'Consecuencias mediatas', 'Consecuencias casuales', 'Consecuencias remotas'],
    explanation:
      'Inmediatas: ocurren con el hecho (animales enfermos entregados). Mediatas: por conexión con otro hecho (contagian al rodeo). Casuales: mediatas imprevisibles (el comprador se vuelve insolvente). Remotas: muy lejanas, no se imputan.',
    legalRef: 'Art. 1727 CCyCN; cuadro de imputación U2',
  }),
];
