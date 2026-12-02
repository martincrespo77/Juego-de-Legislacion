import type { Question, UnitMetadata } from '../../types/game';
import { createUnitQuestionFactory } from '../builders';

export const unitU3: UnitMetadata = {
  id: 'U3',
  number: 3,
  title: 'Obligaciones y responsabilidad civil',
  subtitle: 'Obligaciones, pago, incumplimiento y responsabilidad ★',
  branch: 'privado',
  isFirstMidtermUnit: true,
  summary:
    'El vínculo acreedor–deudor: cómo nace (causa fuente), cómo se cumple (pago), qué pasa si no se cumple (mora, ejecución, indemnización) y cuándo alguien debe reparar un daño (responsabilidad civil), distinguiendo la respuesta civil de la penal.',
  keyPoints: [
    'Obligación (art. 724 CCyCN): relación jurídica por la que el acreedor exige al deudor una prestación y, si no cumple, la obtiene forzadamente.',
    'Elementos: sujetos, objeto (dar, hacer, no hacer), vínculo y causa fuente; el deudor responde con todo su patrimonio.',
    'Pago: identidad, integridad, puntualidad y localización; la prueba es del deudor (recibo).',
    'Mora del deudor automática como regla; incumplimiento inimputable: caso fortuito, imposibilidad, imprevisión y mora del acreedor.',
    'Ejecución directa (forzada, por tercero, astreintes, multas) e indirecta (individual, colectiva, indemnización, cláusula penal).',
    'Responsabilidad civil: antijuridicidad, daño, relación causal y factor de atribución (subjetivo u objetivo).',
    'Civil = resarcir a la víctima; penal = retribuir con una pena al autor, con tipicidad y ley previa.',
  ],
  chalkboard: [
    {
      title: '1. Definición',
      bullets: [
        'OBLIGACIÓN (art. 724): acreedor —exige→ deudor',
        'Elementos: sujetos · objeto · vínculo · causa',
        'Objeto { dar · hacer · no hacer }',
        'Responsabilidad civil: alterum non laedere',
      ],
    },
    {
      title: '2. Clasificación',
      bullets: [
        'Medios / resultado · mancomunadas / solidarias · divisibles / indivisibles',
        'Incumplimiento { imputable → mora → daños } { inimputable → caso fortuito, imprevisión }',
        'Ejecución { directa: forzada, tercero, astreintes } { indirecta: embargo → subasta }',
        '4 presupuestos + factor { subjetivo: culpa/dolo } { objetivo: riesgo }',
      ],
    },
    {
      title: '3. Ejemplo de ingeniería y relación',
      bullets: [
        'Herramienta que cae de un andamio: responsabilidad objetiva por riesgo',
        'Mismo hecho → juicio civil (plata) + causa penal (pena)',
        '→ U4: la fuente más común de obligaciones es el contrato',
      ],
    },
  ],
  professorQuestions: [
    {
      question: '¿Cómo responden lo civil y lo penal frente a un mismo daño?',
      answer:
        'Lo civil es resarcitorio: mira a la víctima y busca reparar el daño con dinero. Lo penal es retributivo: mira al autor, exige una ley previa que tipifique la conducta y le impone una pena. «En lo civil uno va a buscar plata; en lo penal, una pena».',
    },
    {
      question: '¿Puede haber responsabilidad civil sin culpa? ¿Y penal?',
      answer: 'Civil sí: con factor objetivo (riesgo o vicio de la cosa) se responde sin culpa. Penal no: si no hubo dolo ni culpa, no hay delito.',
    },
    {
      question: '¿Qué es el caso fortuito?',
      answer: 'Un hecho que no pudo preverse o que, previsto, no pudo evitarse. El deudor no responde (art. 1730), salvo que ya estuviera en mora.',
    },
    {
      question: '¿Qué diferencia hay entre dolo y culpa?',
      answer: 'Dolo: intención de dañar. Culpa: no hay intención, pero el daño se produce por negligencia, imprudencia o impericia.',
    },
    {
      question: 'Si el juez penal absuelve, ¿se termina el juicio civil?',
      answer:
        'Depende: si dice que el hecho no existió o que el acusado no participó, eso no se discute en lo civil. Si absuelve porque no es delito, igual puede haber responsabilidad civil (arts. 1776–1777).',
    },
    {
      question: '¿Qué son las astreintes?',
      answer: 'Condenas pecuniarias que fija el juez por cada día de retardo en cumplir un mandato judicial. Presionan al deudor sin reemplazar la obligación.',
    },
  ],
};

const { mc, tf, cs, os } = createUnitQuestionFactory('U3');

export const questionsU3: readonly Question[] = [
  mc({
    id: 'u3-mc-01',
    topic: 'Concepto de obligación',
    difficulty: 1,
    firstMidterm: true,
    prompt: 'Según el art. 724 CCyCN, la obligación es...',
    answer: 'Una relación jurídica por la que el acreedor exige una prestación al deudor',
    distractors: [
      'Un deber moral que el deudor cumple sólo si quiere hacerlo',
      'Un poder directo sobre una cosa, oponible a todos los terceros',
      'Un acto unilateral del deudor que no admite ejecución forzada',
    ],
    at: 0,
    explanation:
      'El art. 724 define la obligación como relación jurídica en virtud de la cual el acreedor tiene derecho a exigir del deudor una prestación destinada a satisfacer un interés lícito y, ante el incumplimiento, a obtener forzadamente su satisfacción.',
    legalRef: 'Art. 724 CCyCN',
  }),
  mc({
    id: 'u3-mc-02',
    topic: 'Obligaciones de hacer',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Contratás a un ingeniero estructuralista por su prestigio personal. Esa obligación de hacer es...',
    answer: 'Intuitu personae: no puede cumplirla un tercero',
    distractors: [
      'Fungible: cualquier profesional puede reemplazarlo',
      'De dar cosa cierta: se cumple entregando planos',
      'Facultativa: puede liberarse pagando su valor',
    ],
    at: 2,
    explanation:
      'Cuando el deudor fue elegido por sus cualidades personales, la prestación es intuitu personae y no puede ejecutarla otro. Si fuera fungible, el acreedor podría hacerla cumplir por un tercero a costa del deudor.',
    legalRef: 'Arts. 776 y 777 CCyCN',
  }),
  mc({
    id: 'u3-mc-03',
    topic: 'Medios y resultado',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Qué tipo de obligación asume el ingeniero que promete una obra terminada y sin defectos?',
    answer: 'De resultado: responde si la obra no se logra',
    distractors: [
      'De medios: sólo debe poner la diligencia debida',
      'Natural: no puede exigirse ante un juez',
      'Alternativa: elige qué parte de la obra entrega',
    ],
    at: 1,
    explanation:
      'En las obligaciones de resultado basta con que no se logre lo prometido para que haya incumplimiento (ingeniero, arquitecto, cirugía estética). En las de medios (abogado, médico clínico) hay que probar la falta de diligencia.',
    legalRef: 'Art. 774 CCyCN; comparación medios/resultado U3',
  }),
  mc({
    id: 'u3-mc-04',
    topic: 'Obligaciones solidarias',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'En una obligación solidaria con varios deudores, el acreedor puede...',
    answer: 'Exigir el total de la deuda a cualquiera de ellos',
    distractors: [
      'Exigir a cada deudor sólo su parte proporcional',
      'Cobrar únicamente al deudor que firmó primero',
      'Reclamar sólo tras ejecutar a todos juntos',
    ],
    at: 3,
    explanation:
      'En la solidaridad pasiva cada deudor debe el total y el acreedor elige a quién reclamar. En la simplemente mancomunada, la deuda se fracciona entre los deudores. La solidaridad no se presume: surge de la ley o del título.',
    legalRef: 'Arts. 825, 827 y 828 CCyCN',
  }),
  mc({
    id: 'u3-mc-05',
    topic: 'Astreintes',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Qué son las astreintes?',
    answer: 'Condenas en dinero que fija el juez por cada día de retardo',
    distractors: [
      'Multas que impone la ONC a los proveedores del Estado',
      'Indemnizaciones por daño emergente y lucro cesante',
      'Penas pactadas de antemano por las partes del contrato',
    ],
    at: 2,
    explanation:
      'Las astreintes son sanciones conminatorias: el juez impone una condena pecuniaria por día (o período) de retardo en cumplir un mandato judicial. La pena pactada de antemano por las partes es la cláusula penal.',
    legalRef: 'Art. 804 CCyCN; Mapa conceptual Ejecuciones 2021',
  }),
  mc({
    id: 'u3-mc-06',
    topic: 'Principios del pago',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'El acreedor de 100 bolsas de cemento recibe 60 y se niega a dar la deuda por pagada. ¿Qué principio del pago invoca?',
    answer: 'Integridad: el pago debe ser completo',
    distractors: [
      'Identidad: puede recibir otra prestación',
      'Puntualidad: se pagó fuera del plazo',
      'Localización: se pagó en otro lugar',
    ],
    at: 0,
    explanation:
      'Por el principio de integridad el acreedor no está obligado a recibir pagos parciales. Identidad: se debe entregar exactamente lo debido. Puntualidad: en el tiempo fijado. Localización: en el lugar acordado.',
    legalRef: 'Arts. 868, 869, 871 y 873 CCyCN',
  }),
  mc({
    id: 'u3-mc-07',
    topic: 'Mora del deudor',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Cuál es la regla general para la mora del deudor en el CCyCN?',
    answer: 'Es automática: se produce con el solo vencimiento del plazo',
    distractors: [
      'Requiere siempre una intimación judicial previa al deudor',
      'Sólo existe si el contrato la pacta de forma expresa',
      'Se produce recién cuando el acreedor sufre un daño',
    ],
    at: 3,
    explanation:
      'La mora del deudor se produce por el solo transcurso del tiempo fijado para el cumplimiento (art. 886). La interpelación se necesita en las excepciones del art. 887 (plazo tácito o indeterminado).',
    legalRef: 'Arts. 886 y 887 CCyCN',
  }),
  mc({
    id: 'u3-mc-08',
    topic: 'Imprevisión',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Qué figura permite pedir la revisión del contrato cuando la prestación se vuelve excesivamente onerosa por un hecho extraordinario ajeno a las partes?',
    answer: 'La imprevisión (art. 1091)',
    distractors: ['La lesión (art. 332)', 'La novación (art. 933)', 'La compensación (art. 921)'],
    at: 1,
    explanation:
      'La imprevisión opera cuando una alteración extraordinaria de las circunstancias, ajena a las partes, vuelve excesivamente onerosa la prestación: se puede pedir la resolución o la adecuación. La lesión, en cambio, es un vicio de origen.',
    legalRef: 'Art. 1091 CCyCN',
  }),
  mc({
    id: 'u3-mc-09',
    topic: 'Modos de extinción',
    difficulty: 1,
    firstMidterm: true,
    prompt: 'Debo $30.000 a una empresa que, a su vez, me debe $7.000. ¿Qué modo de extinción opera?',
    answer: 'Compensación: pago sólo $23.000',
    distractors: [
      'Novación: nace una deuda de $37.000',
      'Confusión: se extinguen las dos deudas',
      'Remisión: la empresa me perdona todo',
    ],
    at: 2,
    explanation:
      'Hay compensación cuando dos personas son recíprocamente acreedoras y deudoras: las deudas se extinguen hasta el monto menor. La novación reemplaza una obligación por otra; la confusión reúne en una persona las calidades de acreedor y deudor.',
    legalRef: 'Arts. 921, 931 y 933 CCyCN',
  }),
  mc({
    id: 'u3-mc-10',
    topic: 'Presupuestos de la responsabilidad civil',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Cuáles son los cuatro presupuestos de la responsabilidad civil?',
    answer: 'Antijuridicidad, daño, relación causal y factor de atribución',
    distractors: [
      'Tipicidad, culpabilidad, punibilidad y pena de prisión',
      'Oferta, aceptación, objeto lícito y forma solemne',
      'Dolo, mora del deudor, cláusula penal y caso fortuito',
    ],
    at: 0,
    explanation:
      'La responsabilidad civil exige un hecho antijurídico (todo daño no justificado), un daño resarcible, una relación de causalidad adecuada y un factor de atribución subjetivo (culpa o dolo) u objetivo (riesgo, vicio de la cosa, garantía).',
    legalRef: 'Arts. 1716, 1717, 1721, 1726 y 1737 CCyCN',
  }),
  mc({
    id: 'u3-mc-11',
    topic: 'Condena civil y penal',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Qué busca la condena civil, a diferencia de la penal?',
    answer: 'Resarcir a la víctima; la penal retribuye con una pena al autor',
    distractors: [
      'Castigar al autor; la penal sólo busca indemnizar a la víctima',
      'Lo mismo: ambas exigen una ley previa que tipifique la conducta',
      'Prevenir delitos; la penal sólo repara el daño en dinero',
    ],
    at: 3,
    explanation:
      'Lo civil es resarcitorio: se mide por el daño, lo impulsa el damnificado, se puede asegurar y pasa a los herederos. Lo penal es retributivo: se mide por la culpabilidad, exige tipicidad en ley previa y la pena es personal.',
    legalRef: 'Arts. 1708 y 1740 CCyCN; arts. 2 y 59 CP',
  }),
  mc({
    id: 'u3-mc-12',
    topic: 'Factor objetivo',
    difficulty: 3,
    firstMidterm: true,
    prompt: '¿Cómo se libera el responsable cuando el factor de atribución es objetivo?',
    answer: 'Probando la ruptura del nexo causal: caso fortuito, tercero o la víctima',
    distractors: [
      'Probando que actuó con toda la diligencia que exigía la tarea',
      'Probando que tenía la autorización administrativa de la obra',
      'Probando que cumplió todas las normas de seguridad vigentes',
    ],
    at: 1,
    explanation:
      'Con factor objetivo la culpa es irrelevante: el responsable sólo se libera demostrando causa ajena (caso fortuito, hecho de un tercero o de la víctima). Cumplir la autorización administrativa o las normas de prevención no alcanza.',
    legalRef: 'Arts. 1722 y 1757 CCyCN',
  }),
  mc({
    id: 'u3-mc-13',
    topic: 'Funciones de la responsabilidad civil',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Qué funciones cumple la responsabilidad civil en el CCyCN?',
    answer: 'Preventiva y resarcitoria',
    distractors: ['Retributiva y punitiva', 'Disciplinaria y tributaria', 'Sólo sancionatoria'],
    at: 1,
    explanation:
      'El CCyCN unifica las órbitas contractual y extracontractual y asigna a la responsabilidad civil dos funciones: prevenir el daño (deber de evitarlo, acción preventiva) y resarcirlo con reparación plena. Retribuir con una pena es propio de lo penal.',
    legalRef: 'Arts. 1708, 1710 y 1740 CCyCN',
  }),
  tf({
    id: 'u3-tf-01',
    topic: 'Responsabilidad sin culpa',
    difficulty: 2,
    firstMidterm: true,
    statement: 'En lo civil puede haber responsabilidad aunque no haya culpa.',
    isTrue: true,
    justification: 'Con factor objetivo (riesgo o vicio de la cosa) se responde sin necesidad de culpa.',
    wrongJustifications: [
      'En lo civil la culpa se presume siempre y no admite prueba en contrario.',
      'La responsabilidad civil exige siempre una ley penal previa que la tipifique.',
    ],
    at: 1,
    explanation:
      'Es una diferencia clave con lo penal: si se prueba que no hubo dolo ni culpa, no hay delito; en cambio, en lo civil quien se sirve de una cosa riesgosa o realiza una actividad riesgosa responde objetivamente.',
    legalRef: 'Arts. 1722 y 1757 CCyCN',
  }),
  tf({
    id: 'u3-tf-02',
    topic: 'Condena civil y penal',
    difficulty: 2,
    firstMidterm: true,
    statement: 'La pena impuesta en sede penal se transmite a los herederos del condenado.',
    isTrue: false,
    justification: 'La pena es personal y la muerte extingue la acción penal; la deuda civil sí pasa a los herederos.',
    wrongJustifications: [
      'Se transmite porque integra el patrimonio como cualquier otra deuda.',
      'Se transmite sólo si el condenado no tenía un seguro de responsabilidad.',
    ],
    at: 0,
    explanation:
      'La indemnización civil integra la herencia y puede asegurarse; la pena no: es personal, no se asegura y la muerte del imputado extingue la acción penal (art. 59 CP).',
    legalRef: 'Art. 59 CP; cuadro civil vs penal U3',
  }),
  tf({
    id: 'u3-tf-03',
    topic: 'Mora y caso fortuito',
    difficulty: 3,
    firstMidterm: true,
    statement: 'El deudor que ya estaba en mora queda liberado si la cosa se destruye por caso fortuito.',
    isTrue: false,
    justification: 'La mora previa le hace asumir el riesgo: el caso fortuito ya no lo exime.',
    wrongJustifications: [
      'Se libera porque el caso fortuito exime siempre, en cualquier situación.',
      'Se libera porque la mora del deudor traslada el riesgo al acreedor.',
    ],
    at: 2,
    explanation:
      'El caso fortuito exime de responsabilidad salvo pacto o mora previa del deudor. El deudor moroso asume el riesgo de pérdida de la cosa, incluso por caso fortuito.',
    legalRef: 'Arts. 1730 y 1733 CCyCN',
  }),
  tf({
    id: 'u3-tf-04',
    topic: 'Daño patrimonial',
    difficulty: 1,
    firstMidterm: true,
    statement: 'El daño patrimonial comprende el daño emergente y el lucro cesante.',
    isTrue: true,
    justification: 'Daño emergente es lo perdido o gastado; lucro cesante, la ganancia que se dejó de obtener.',
    wrongJustifications: [
      'El lucro cesante es el daño moral que sufre la víctima del hecho.',
      'El daño emergente es la pérdida de chances futuras de la víctima.',
    ],
    at: 0,
    explanation:
      'En el accidente de obra la víctima reclama gastos médicos (daño emergente), los días sin trabajar (lucro cesante) y, además, el daño extrapatrimonial o moral, que es una categoría distinta.',
    legalRef: 'Art. 1738 CCyCN',
  }),
  tf({
    id: 'u3-tf-05',
    topic: 'Cláusula penal',
    difficulty: 2,
    firstMidterm: true,
    statement: 'La cláusula penal es la condena que fija el juez por cada día de retardo.',
    isTrue: false,
    justification: 'Eso son las astreintes; la cláusula penal la pactan las partes de antemano.',
    wrongJustifications: [
      'Es cierto, pero sólo se aplica a las obligaciones de no hacer.',
      'Es cierto, porque la cláusula penal y la multa administrativa coinciden.',
    ],
    at: 1,
    explanation:
      'Por la cláusula penal una persona, para asegurar el cumplimiento, se sujeta a una pena o multa en caso de retardo o inejecución: la fijan las partes y funciona como indemnización anticipada.',
    legalRef: 'Arts. 790 y 804 CCyCN',
  }),
  tf({
    id: 'u3-tf-06',
    topic: 'Mora del acreedor',
    difficulty: 2,
    firstMidterm: true,
    statement: 'Si el acreedor rechaza sin justa causa el pago, el deudor puede liberarse consignando.',
    isTrue: true,
    justification: 'Es mora del acreedor: el deudor se libera consignando judicialmente lo debido.',
    wrongJustifications: [
      'La mora del acreedor extingue la deuda sin necesidad de ningún pago.',
      'El deudor puede quedarse la cosa y considerarla donada a su favor.',
    ],
    at: 2,
    explanation:
      'Hay mora del acreedor cuando no coopera o rechaza injustificadamente el pago. El riesgo pasa al acreedor, que responde por los daños, y el deudor se libera mediante la consignación judicial.',
    legalRef: 'Arts. 886, 904 y 906 CCyCN',
  }),
  cs({
    id: 'u3-cs-01',
    topic: 'Responsabilidad objetiva',
    difficulty: 2,
    firstMidterm: true,
    role: 'Responsable legal de la constructora',
    scenario:
      'Desde un andamio de tu obra cae una herramienta y lesiona a un peatón que pasaba por la vereda. El operario no actuó con negligencia demostrable.',
    prompt: '¿Qué régimen se aplica y cómo podría liberarse la empresa?',
    answer: 'Responsabilidad objetiva por riesgo: sólo se libera rompiendo el nexo causal',
    distractors: [
      'Responsabilidad subjetiva: se libera probando que el operario no tuvo culpa',
      'No hay responsabilidad civil: sólo corresponde una causa penal por lesiones',
      'Responsabilidad contractual: el peatón debe probar un contrato con la empresa',
    ],
    at: 0,
    explanation:
      'Es responsabilidad extracontractual objetiva por actividad riesgosa: el peatón no prueba culpa. La empresa sólo se libera con caso fortuito, hecho de un tercero o de la víctima. Reclama daño emergente, lucro cesante y moral; prescribe a los 3 años.',
    legalRef: 'Arts. 1757, 1758 y 2561 CCyCN',
  }),
  cs({
    id: 'u3-cs-02',
    topic: 'Mora y caso fortuito',
    difficulty: 3,
    firstMidterm: true,
    role: 'Comprador de equipamiento eléctrico',
    scenario:
      'Un proveedor se atrasa en entregar un transformador. Días después del vencimiento, una inundación lo destruye en su depósito.',
    prompt: '¿Qué consecuencia tiene la destrucción del transformador?',
    answer: 'Debe indemnizar: al estar en mora asumió el riesgo del caso fortuito',
    distractors: [
      'Se libera: la inundación es caso fortuito y siempre lo exime',
      'Se libera si devuelve el anticipo sin intereses ni daños',
      'Sólo responde si la inundación era previsible para el comprador',
    ],
    at: 2,
    explanation:
      'La mora del deudor es automática al vencer el plazo y le hace asumir el riesgo de pérdida de la cosa, incluso por caso fortuito. Si no hubiera estado en mora, la inundación lo habría liberado.',
    legalRef: 'Arts. 886, 1730 y 1733 CCyCN',
  }),
  cs({
    id: 'u3-cs-03',
    topic: 'Medios de compulsión',
    difficulty: 2,
    firstMidterm: true,
    role: 'Abogado del municipio',
    scenario:
      'Una sentencia firme ordena a una empresa retirar los escombros que dejó sobre la vereda. Pasan las semanas y no cumple.',
    prompt: '¿Qué medio presiona a la empresa sin reemplazar la obligación?',
    answer: 'Astreintes: una suma por cada día de retardo hasta que cumpla',
    distractors: [
      'Cláusula penal: la pena que fijaron las partes en el contrato',
      'Novación: se sustituye por una obligación de dar dinero',
      'Compensación: se descuentan los escombros de otra deuda',
    ],
    at: 3,
    explanation:
      'Las astreintes son condenas conminatorias fijadas por el juez por cada día de retardo: presionan sin sustituir la obligación. Como la prestación es fungible, también podría hacerse cumplir por un tercero a costa del deudor.',
    legalRef: 'Art. 804 CCyCN; Mapa conceptual Ejecuciones 2021',
  }),
  os({
    id: 'u3-os-01',
    topic: 'Ejecución individual',
    difficulty: 1,
    firstMidterm: true,
    prompt: 'Ordená las etapas de la ejecución indirecta individual sobre el patrimonio del deudor.',
    sequenceLabel: 'Primera etapa → última etapa',
    items: ['Embargo', 'Subasta', 'Liquidación', 'Cobro del crédito'],
    explanation:
      'En la ejecución indirecta se recurre a la vía judicial para ejecutar el patrimonio del deudor. Individual: embargo → subasta → liquidación → cobro del crédito. Si el patrimonio es insuficiente se abre la ejecución colectiva.',
    legalRef: 'Mapa conceptual Ejecuciones 2021 — Ejecución indirecta',
  }),
  os({
    id: 'u3-os-02',
    topic: 'Ejecución colectiva',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Ordená las etapas de la ejecución colectiva cuando el patrimonio del deudor es insuficiente.',
    sequenceLabel: 'Primera etapa → última etapa',
    items: [
      'Estado de cesación de pagos del deudor',
      'Apertura del concurso o la quiebra',
      'Desapoderamiento de los bienes del deudor',
      'Pago a los acreedores a prorrata y según privilegios',
    ],
    explanation:
      'Cuando el patrimonio no alcanza (cesación de pagos) se abre concurso o quiebra, se desapodera al deudor de sus bienes y se paga a los acreedores a prorrata, respetando los privilegios.',
    legalRef: 'Mapa conceptual Ejecuciones 2021 — Ejecución colectiva',
  }),
];
