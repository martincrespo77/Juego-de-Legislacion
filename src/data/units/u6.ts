import type { Question, UnitMetadata } from '../../types/game';
import { createUnitQuestionFactory } from '../builders';

export const unitU6: UnitMetadata = {
  id: 'U6',
  number: 6,
  title: 'Derechos reales',
  subtitle: 'Poder sobre las cosas, posesión y tenencia, garantías reales',
  branch: 'privado',
  isFirstMidtermUnit: false,
  summary:
    'El poder jurídico de una persona sobre una cosa: qué lo distingue del derecho personal, cuáles son los 14 derechos reales del CCyCN, cómo se adquieren (título y modo), la diferencia entre posesión y tenencia y cómo aparecen en ingeniería (hipoteca, prenda industrial, servidumbre de electroducto).',
  keyPoints: [
    'Derecho real (art. 1882 CCyCN): poder jurídico de estructura legal sobre un objeto, con persecución y preferencia, oponible erga omnes.',
    'Numerus clausus: sólo existen los que crea la ley (orden público); el derecho personal nace de la autonomía de la voluntad.',
    'Adquisición derivada entre vivos: título suficiente + modo suficiente (tradición); inscripción declarativa (inmuebles) o constitutiva (automotores).',
    'Posesión = comportarse como titular (animus domini); tenencia = reconocer a otro como poseedor (el inquilino); servidor de la posesión.',
    'Sobre cosa propia: dominio, condominio, propiedad horizontal, superficie…; sobre cosa ajena: usufructo, uso, habitación, servidumbre; de garantía: hipoteca, prenda, anticresis.',
    'Usucapión: 20 años de posesión, o 10 con justo título y buena fe; nunca el tenedor.',
    'Acciones reales: reivindicatoria, negatoria, confesoria y de deslinde.',
  ],
  chalkboard: [
    {
      title: '1. Definición',
      bullets: [
        'PERSONA —poder directo→ COSA (art. 1882)',
        '≠ derecho personal: acreedor ↔ deudor',
        'numerus clausus · persecución · preferencia · erga omnes · publicidad',
      ],
    },
    {
      title: '2. Clasificación',
      bullets: [
        'Cosa propia { dominio · condominio · PH · superficie }',
        'Cosa ajena { usufructo · uso · habitación · servidumbre }',
        'Garantía { hipoteca → inmueble · prenda → mueble · anticresis }',
        'POSESIÓN = corpus + animus · TENENCIA = corpus sin animus',
      ],
    },
    {
      title: '3. Ejemplo de ingeniería y relación',
      bullets: [
        'Prenda industrial: la máquina garantiza y sigue produciendo',
        'Servidumbre administrativa de electroducto (Ley 19.552)',
        '→ U3: las garantías reales aseguran las obligaciones',
      ],
    },
  ],
  professorQuestions: [
    {
      question: '¿Un boleto de compraventa te hace dueño?',
      answer: 'No. Es un derecho personal: una promesa de escriturar. El dominio de un inmueble se adquiere con escritura pública traslativa y tradición.',
    },
    {
      question: '¿Se puede vender una casa hipotecada?',
      answer:
        'Sí: la hipoteca sigue al inmueble (persecución). Venderla como libre, ocultando la hipoteca, es delito: estelionato (art. 173 inc. 9 CP).',
    },
    {
      question: '¿Qué es una obligación propter rem?',
      answer: 'La que sigue a la cosa: la debe quien sea su titular en cada momento. Ejemplo típico: las expensas de un departamento.',
    },
    {
      question: '¿Qué diferencia hay entre iura in re propria e iura in re aliena?',
      answer: 'Derechos sobre la cosa propia (dominio) y sobre la cosa ajena (usufructo, servidumbre, hipoteca).',
    },
    {
      question: '¿Qué distingue la posesión de la tenencia?',
      answer: 'El animus domini: el poseedor se comporta como dueño; el tenedor reconoce que el dueño es otro, como el inquilino.',
    },
  ],
};

const { mc, tf, cs, os } = createUnitQuestionFactory('U6');

export const questionsU6: readonly Question[] = [
  mc({
    id: 'u6-mc-01',
    topic: 'Concepto de derecho real',
    difficulty: 1,
    firstMidterm: false,
    prompt: '¿Qué es un derecho real según el art. 1882 CCyCN?',
    answer: 'Un poder jurídico de estructura legal sobre un objeto, con persecución y preferencia',
    distractors: [
      'Un vínculo entre acreedor y deudor que sólo puede oponerse a ese deudor',
      'Un derecho que las partes crean libremente en cualquier tipo de contrato',
      'Una facultad del Estado para expropiar bienes de los particulares',
    ],
    at: 2,
    explanation:
      'El derecho real es un poder jurídico de estructura legal que se atribuye a su titular sobre un objeto en forma autónoma y le confiere persecución y preferencia. El vínculo acreedor–deudor es el derecho personal.',
    legalRef: 'Art. 1882 CCyCN',
  }),
  mc({
    id: 'u6-mc-02',
    topic: 'Numerus clausus',
    difficulty: 1,
    firstMidterm: false,
    prompt: '¿Qué significa que los derechos reales son numerus clausus?',
    answer: 'Sólo existen los que crea la ley; las partes no pueden inventar otros',
    distractors: [
      'Pueden crearse libremente si se inscriben en el registro correspondiente',
      'Su cantidad depende de lo que pacten las partes en cada contrato',
      'Sólo pueden constituirse sobre una cantidad limitada de cosas',
    ],
    at: 0,
    explanation:
      'Los derechos reales sólo pueden ser creados por ley; su estructura es de orden público. Es nula la configuración de un derecho real no previsto o la modificación de su estructura.',
    legalRef: 'Arts. 1884 y 1887 CCyCN',
  }),
  mc({
    id: 'u6-mc-03',
    topic: 'Posesión y tenencia',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Qué distingue la posesión de la tenencia?',
    answer: 'El poseedor se comporta como titular; el tenedor reconoce a otro como poseedor',
    distractors: [
      'El poseedor siempre tiene escritura; el tenedor nunca tiene un título',
      'El tenedor puede usucapir; el poseedor no adquiere por el paso del tiempo',
      'La posesión recae sobre muebles; la tenencia sólo sobre inmuebles',
    ],
    at: 3,
    explanation:
      'Posesión: corpus + animus domini, comportarse como titular de un derecho real, lo sea o no. Tenencia: corpus sin animus, se reconoce a otro como poseedor (inquilino, depositario, comodatario).',
    legalRef: 'Arts. 1909 y 1910 CCyCN',
  }),
  mc({
    id: 'u6-mc-04',
    topic: 'Título y modo',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'En la adquisición derivada entre vivos del dominio de un inmueble, ¿qué se necesita?',
    answer: 'Título suficiente (escritura) y modo suficiente (tradición)',
    distractors: [
      'Sólo un boleto de compraventa firmado por las partes',
      'Sólo la inscripción registral, aunque no haya escritura',
      'Sólo la entrega de las llaves, sin ningún otro requisito',
    ],
    at: 1,
    explanation:
      'Se requiere título suficiente (acto jurídico con las formas legales, la escritura pública) y modo suficiente (la tradición posesoria). En inmuebles la inscripción registral es declarativa: da oponibilidad a terceros.',
    legalRef: 'Arts. 1892 y 1893 CCyCN',
  }),
  mc({
    id: 'u6-mc-05',
    topic: 'Inscripción registral',
    difficulty: 3,
    firstMidterm: false,
    prompt: '¿Qué carácter tiene la inscripción registral en la transferencia de un automotor?',
    answer: 'Constitutivo: sin inscripción no se adquiere el dominio',
    distractors: [
      'Declarativo: sólo sirve para oponerlo a terceros',
      'Facultativo: depende de lo que acuerden las partes',
      'Probatorio: sólo importa en un juicio posterior',
    ],
    at: 2,
    explanation:
      'Para los automotores la ley especial hace de la inscripción el modo suficiente: es constitutiva. En los inmuebles, en cambio, la inscripción es declarativa: el derecho nace con título y tradición.',
    legalRef: 'Art. 1892 CCyCN; Dto.-Ley 6582/58',
  }),
  mc({
    id: 'u6-mc-06',
    topic: 'Derechos reales de garantía',
    difficulty: 1,
    firstMidterm: false,
    prompt: '¿Sobre qué recae la hipoteca y sobre qué la prenda?',
    answer: 'La hipoteca sobre inmuebles; la prenda sobre muebles o créditos',
    distractors: [
      'La hipoteca sobre muebles; la prenda sobre inmuebles registrables',
      'Ambas recaen sólo sobre inmuebles inscriptos en el registro',
      'Ambas recaen sólo sobre dinero depositado en un banco',
    ],
    at: 0,
    explanation:
      'Hipoteca = inmueble, que sigue en poder del deudor. Prenda = cosa mueble o crédito; en la prenda con registro el deudor conserva la cosa. La anticresis permite al acreedor cobrarse con los frutos de un inmueble.',
    legalRef: 'Arts. 2205, 2212 y 2219 CCyCN',
  }),
  mc({
    id: 'u6-mc-07',
    topic: 'Dominio',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'El dominio perfecto es...',
    answer: 'Perpetuo, exclusivo y excluyente',
    distractors: ['Temporario, compartido y revocable', 'Personal, relativo e intransferible', 'Precario, gratuito y condicional'],
    at: 3,
    explanation:
      'El dominio perfecto otorga usar, gozar y disponer: es perpetuo (no se extingue por no uso), exclusivo (no puede haber dos dueños de la totalidad) y excluyente. Es imperfecto si es revocable, fiduciario o desmembrado.',
    legalRef: 'Arts. 1941–1946 CCyCN',
  }),
  mc({
    id: 'u6-mc-08',
    topic: 'Usucapión',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Qué plazo exige la usucapión larga de un inmueble?',
    answer: '20 años de posesión ostensible y continua',
    distractors: [
      '10 años de tenencia como locatario',
      '5 años con boleto de compraventa',
      '2 años con justo título y buena fe',
    ],
    at: 1,
    explanation:
      'La prescripción adquisitiva larga exige 20 años de posesión pacífica, ostensible y continua como dueño; la breve, 10 años con justo título y buena fe. No confundir con la prescripción liberatoria, que extingue acciones.',
    legalRef: 'Arts. 1897–1899 CCyCN',
  }),
  mc({
    id: 'u6-mc-09',
    topic: 'Acciones reales',
    difficulty: 3,
    firstMidterm: false,
    prompt: '¿Qué acción real defiende al titular frente a una desposesión total o parcial?',
    answer: 'La acción reivindicatoria',
    distractors: ['La acción negatoria', 'La acción confesoria', 'La acción de deslinde'],
    at: 2,
    explanation:
      'Reivindicatoria: contra la desposesión. Negatoria: contra una lesión que no es desposesión (ej. alguien pretende una servidumbre). Confesoria: contra el impedimento de ejercer un derecho real (ej. una servidumbre). Deslinde: incertidumbre de límites.',
    legalRef: 'Arts. 2247–2248 CCyCN',
  }),
  mc({
    id: 'u6-mc-10',
    topic: 'Superficie',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Qué derecho real permite construir sobre un inmueble ajeno y tener la propiedad temporaria de lo construido?',
    answer: 'El derecho de superficie',
    distractors: ['El derecho de habitación', 'La anticresis', 'La servidumbre de paso'],
    at: 0,
    explanation:
      'La superficie es un derecho real temporario sobre un inmueble ajeno que permite usar, gozar y disponer de lo plantado, forestado o construido. Es útil para proyectos de inversión en terrenos de terceros.',
    legalRef: 'Art. 2114 CCyCN',
  }),
  tf({
    id: 'u6-tf-01',
    topic: 'Tenencia y usucapión',
    difficulty: 1,
    firstMidterm: false,
    statement: 'El inquilino que vive 25 años en una casa puede adquirirla por usucapión.',
    isTrue: false,
    justification: 'Es tenedor: reconoce al locador como dueño, y la usucapión exige posesión.',
    wrongJustifications: [
      'Puede porque superó los 20 años de ocupación continua del inmueble.',
      'Puede si pagó todos los alquileres puntualmente durante ese tiempo.',
    ],
    at: 0,
    explanation:
      'Sólo el poseedor puede usucapir. El inquilino tiene corpus pero no animus domini: reconoce al locador. Mientras sea tenedor no corre a su favor la prescripción adquisitiva, por más años que pasen.',
    legalRef: 'Arts. 1899 y 1910 CCyCN',
  }),
  tf({
    id: 'u6-tf-02',
    topic: 'Hipoteca y persecución',
    difficulty: 2,
    firstMidterm: false,
    statement: 'Una casa hipotecada puede venderse.',
    isTrue: true,
    justification: 'La hipoteca sigue al inmueble (persecución); ocultarla al vender sería estelionato.',
    wrongJustifications: [
      'La hipoteca se extingue automáticamente con la venta del inmueble.',
      'Con la venta el banco pierde su preferencia frente al comprador.',
    ],
    at: 2,
    explanation:
      'El deudor sigue siendo dueño y puede vender; el acreedor hipotecario conserva la persecución y la preferencia. En la práctica el contrato con el banco suele condicionarlo; venderla como libre es delito (art. 173 inc. 9 CP).',
    legalRef: 'Art. 1886 CCyCN; art. 173 inc. 9 CP',
  }),
  tf({
    id: 'u6-tf-03',
    topic: 'Boleto de compraventa',
    difficulty: 1,
    firstMidterm: false,
    statement: 'El boleto de compraventa hace dueño del inmueble al comprador.',
    isTrue: false,
    justification: 'Es un derecho personal: el dominio se adquiere con escritura pública y tradición.',
    wrongJustifications: [
      'Lo hace dueño porque todo boleto se inscribe en el Registro de la Propiedad.',
      'Lo hace dueño porque el boleto es la forma solemne de la compraventa.',
    ],
    at: 1,
    explanation:
      'El boleto es una promesa de escriturar: crea derechos personales. Quien recibió las llaves con boleto puede ser poseedor, pero el dominio se adquiere con título suficiente (escritura) y modo (tradición).',
    legalRef: 'Arts. 1017 y 1892 CCyCN',
  }),
  tf({
    id: 'u6-tf-04',
    topic: 'Obligaciones propter rem',
    difficulty: 2,
    firstMidterm: false,
    statement: 'Las expensas de un departamento son una obligación propter rem.',
    isTrue: true,
    justification: 'Siguen a la cosa: las debe quien sea su titular en cada momento.',
    wrongJustifications: [
      'Las expensas son un derecho real de garantía a favor del consorcio.',
      'Las debe siempre y únicamente el primer comprador del edificio.',
    ],
    at: 2,
    explanation:
      'La obligación propter rem es un derecho personal que se transmite con la cosa: quien adquiere la unidad responde por las expensas, aun devengadas antes. El ejemplo de clase más seguro son las expensas.',
    legalRef: 'Arts. 1937 y 2048–2050 CCyCN',
  }),
  cs({
    id: 'u6-cs-01',
    topic: 'Hipoteca: persecución y preferencia',
    difficulty: 2,
    firstMidterm: false,
    role: 'Oficial de créditos del banco',
    scenario: 'Una pyme hipotecó su nave industrial para obtener un crédito y luego la vendió a otra empresa sin cancelar la deuda.',
    prompt: '¿Qué puede hacer el banco ante la falta de pago?',
    answer: 'Ejecutar la nave aunque sea de otro y cobrar con preferencia',
    distractors: [
      'Nada: la venta liberó a la nave de la hipoteca constituida',
      'Sólo reclamarle a la pyme como un acreedor común más',
      'Pedir la nulidad de la venta y quedarse con la nave',
    ],
    at: 3,
    explanation:
      'La hipoteca sigue a la cosa: el banco ejecuta la nave aunque ahora sea de otro (persecución) y cobra antes que otros acreedores (preferencia). El acreedor no se queda con la cosa: cobra del producido de la ejecución.',
    legalRef: 'Arts. 1886 y 2205 CCyCN',
  }),
  cs({
    id: 'u6-cs-02',
    topic: 'Servidumbre de electroducto',
    difficulty: 2,
    firstMidterm: false,
    role: 'Ingeniero del concesionario eléctrico',
    scenario: 'Una línea de alta tensión de 500 kV debe atravesar el campo de un productor agropecuario.',
    prompt: '¿Qué figura jurídica se aplica al campo?',
    answer: 'Servidumbre administrativa de electroducto, con indemnización',
    distractors: [
      'Expropiación total del campo sin ninguna indemnización',
      'Usufructo gratuito a favor de la empresa concesionaria',
      'Condominio entre el dueño y el concesionario eléctrico',
    ],
    at: 1,
    explanation:
      'El dueño (fundo sirviente) debe tolerar la franja de seguridad y el acceso para mantenimiento; a cambio recibe una indemnización según los coeficientes de restricción del ENRE (Res. 602/2001).',
    legalRef: 'Ley 19.552; art. 83 Ley 24.065; Res. ENRE 602/2001',
  }),
  cs({
    id: 'u6-cs-03',
    topic: 'Prenda industrial',
    difficulty: 2,
    firstMidterm: false,
    role: 'Dueño de un taller metalúrgico',
    scenario: 'Necesitás capital de trabajo y el banco te ofrece un crédito con prenda con registro sobre tu centro de mecanizado CNC.',
    prompt: '¿Qué podés hacer con la máquina mientras dure el crédito?',
    answer: 'Seguir usándola, pero sin venderla ni dejar que pierda valor',
    distractors: [
      'Entregarla al banco hasta cancelar la totalidad del crédito',
      'Venderla libremente, porque la prenda es un derecho personal',
      'Hipotecarla también, porque es una máquina de gran porte',
    ],
    at: 2,
    explanation:
      'En la prenda con registro el deudor conserva la cosa y sigue produciendo; la inscripción reemplaza la entrega y da oponibilidad. La prenda es indivisible: los bienes no se venden ni se deterioran hasta cancelar.',
    legalRef: 'Art. 2219 CCyCN; Dto.-Ley 15.348/46 (prenda con registro)',
  }),
  os({
    id: 'u6-os-01',
    topic: 'Adquisición de un inmueble',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'Ordená los pasos típicos para adquirir el dominio de un inmueble y hacerlo oponible a terceros.',
    sequenceLabel: 'Primer paso → último paso',
    items: [
      'Boleto de compraventa (derecho personal)',
      'Escritura pública traslativa de dominio (título)',
      'Tradición o entrega de la posesión (modo)',
      'Inscripción en el Registro de la Propiedad (oponibilidad)',
    ],
    explanation:
      'El boleto sólo obliga a escriturar. El dominio nace con título suficiente (escritura) y modo suficiente (tradición). La inscripción en el registro inmobiliario es declarativa: hace oponible el derecho a terceros interesados.',
    legalRef: 'Arts. 1892 y 1893 CCyCN',
  }),
  os({
    id: 'u6-os-02',
    topic: 'Derechos de disfrute',
    difficulty: 3,
    firstMidterm: false,
    prompt: 'Ordená estos derechos reales de mayor a menor amplitud de facultades sobre la cosa.',
    sequenceLabel: 'Más amplio → más restringido',
    items: ['Dominio perfecto', 'Usufructo', 'Uso', 'Habitación'],
    explanation:
      'El dominio da usar, gozar y disponer. El usufructo, usar y gozar sin alterar la sustancia. El uso, servirse de la cosa ajena con los límites del título. La habitación sólo permite morar en un inmueble ajeno.',
    legalRef: 'Arts. 1941, 2129, 2154 y 2158 CCyCN',
  }),
];
