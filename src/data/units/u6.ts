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
    'Derecho real (art. 1882 CCyCN): poder jurídico directo sobre una cosa, con persecución y preferencia, oponible erga omnes. Elementos: Sujeto (titular) y Objeto (la cosa, art. 1883).',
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
        'ELEMENTOS: Sujeto (titular) · Objeto (la cosa, art. 1883)',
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
    {
      question: '¿Qué significa numerus clausus?',
      answer: 'Que sólo existen los derechos reales que crea la ley; las partes no pueden inventar otros.',
    },
    {
      question: 'Nombrá tres derechos reales de garantía.',
      answer: 'Hipoteca, prenda y anticresis.',
    },
    {
      question: '¿Por qué la prenda industrial debe inscribirse?',
      answer: 'Para que sea válida y oponible a terceros: la publicidad registral reemplaza la entrega de la cosa.',
    },
  ],
  oralScript: [
    {
      column: 'Columna 1 · Qué son',
      speech:
        'Un derecho real es un poder directo e inmediato de una persona sobre una cosa. Sus elementos son el sujeto, que es el titular, y el objeto, que es la cosa. Se diferencia del derecho personal, que es una relación entre dos personas, acreedor y deudor. Sólo existen los que crea la ley —numerus clausus— y se oponen a todos: si la cosa pasa a otro, el titular la persigue, y frente a otros acreedores tiene preferencia.',
    },
    {
      column: 'Columna 2 · Cuáles',
      speech:
        'Se agrupan en tres: sobre cosa propia, como el dominio o la propiedad horizontal; sobre cosa ajena, como el usufructo o la servidumbre; y de garantía: la hipoteca, sobre inmuebles, y la prenda, sobre muebles. Si una pyme hipoteca su nave y después la vende, el banco igual puede ejecutarla.',
    },
    {
      column: 'Columna 3 · Hecho y práctica',
      speech:
        'Hay que distinguir posesión, que es tener la cosa comportándose como dueño, de tenencia, que es tenerla reconociendo que el dueño es otro, como el inquilino. Sólo el poseedor puede usucapir, con 20 años de posesión pacífica y continua. Un boleto de compraventa no te hace dueño: es un derecho personal; el inmueble se adquiere con escritura pública. En ingeniería aparecen la prenda industrial, donde la máquina garantiza el crédito y sigue produciendo, y la servidumbre de electroducto.',
    },
    {
      column: 'Cierre',
      speech: 'Las garantías reales aseguran las obligaciones de la Unidad 3.',
    },
  ],
  keyPhrases: ['numerus clausus', 'erga omnes', 'persecución y preferencia', 'animus domini', 'iura in re propria / in re aliena', 'usucapión'],
  synopticCharts: [
    {
      title: 'Derechos reales: elementos, caracteres y enumeración (art. 1887)',
      rootLabel: 'Derecho real',
      rootDetail: 'relación directa e inmediata entre persona y cosa (art. 1882)',
      branches: [
        {
          label: 'Elementos',
          children: [
            { label: 'Sujeto', detail: 'titular del derecho' },
            { label: 'Objeto', detail: 'una cosa, total o parcialmente (art. 1883)' },
          ],
        },
        {
          label: 'Caracteres',
          children: [
            { label: 'Numerus clausus', detail: 'regulados por normas de orden público; no se pueden crear nuevos (art. 1884)' },
            { label: 'Persecución y preferencia', detail: 'art. 1886' },
            { label: 'Absoluto', detail: 'oponible a todos (erga omnes)' },
            { label: 'Transmisible', detail: 'salvo que la ley diga lo contrario' },
            { label: 'Publicidad', detail: 'por registros o por la posesión' },
          ],
        },
        {
          label: 'Enumeración (art. 1887)',
          detail:
            'dominio, condominio, propiedad horizontal, conjuntos inmobiliarios, tiempo compartido, cementerio privado, superficie, usufructo, uso, habitación, servidumbre, hipoteca, anticresis, prenda',
        },
      ],
    },
    {
      title: 'Breve reseña de cada derecho: cosa propia, cosa ajena y garantía',
      rootLabel: 'Derechos reales',
      branches: [
        {
          label: 'Sobre cosa propia',
          detail: 'iura in re propria',
          children: [
            { label: 'Dominio', detail: 'la cosa queda sometida a la voluntad y acción de una persona: usar, gozar y disponer' },
            { label: 'Condominio', detail: 'propiedad de varias personas por partes indivisas' },
            { label: 'Propiedad horizontal', detail: 'partes privativas + partes comunes de un edificio, inseparables' },
            { label: 'Conjuntos inmobiliarios', detail: 'barrios cerrados, clubes de campo, parques industriales' },
          ],
        },
        {
          label: 'Sobre cosa ajena',
          detail: 'iura in re aliena',
          children: [
            {
              label: 'Usufructo',
              detail: 'usar y gozar de una cosa ajena sin alterar su sustancia',
              example: 'un padre dona la casa al hijo y se reserva el usufructo',
            },
            { label: 'Uso', detail: 'servirse de la cosa ajena con los límites del título' },
            { label: 'Habitación', detail: 'morar en un inmueble ajeno; sólo persona humana, carácter alimentario' },
            {
              label: 'Servidumbre',
              detail: 'usar un inmueble ajeno o impedir que el dueño ejerza alguna facultad',
              example: 'paso por el terreno vecino para un predio encerrado',
            },
          ],
        },
        {
          label: 'De garantía',
          children: [
            { label: 'Hipoteca', detail: 'sobre inmuebles que siguen en poder del deudor; asegura un crédito en dinero' },
            { label: 'Prenda', detail: 'el deudor entrega una cosa mueble o un crédito; en la prenda con registro conserva la cosa' },
            { label: 'Anticresis', detail: 'el acreedor cobra con los frutos del inmueble' },
          ],
        },
      ],
    },
    {
      title: 'Prenda industrial: los 5 pasos',
      rootLabel: 'Prenda industrial',
      rootDetail: 'usar los activos de la empresa como garantía para conseguir capital de trabajo',
      branches: [
        { label: '1. Necesidad', detail: 'calcular el capital de trabajo y decidir un crédito con garantía mobiliaria' },
        { label: '2. Entidad y peritaje', detail: 'el banco tasa los bienes (maquinaria, equipos, insumos, producción)' },
        { label: '3. Inscripción', detail: 'en el Registro de Prenda al valor de tasación; esencial para la validez' },
        { label: '4. Constitución', detail: 'instrumento privado legalizado, o escritura pública si el monto es alto' },
        { label: '5. Cumplimiento', detail: 'la prenda es indivisible: los bienes no se venden ni se deterioran hasta cancelar' },
      ],
    },
    {
      title: 'Servidumbre administrativa de electroducto',
      rootLabel: 'Electroducto',
      rootDetail: 'régimen de derechos y deberes entre concesionarios eléctricos y dueños de los campos (fundos sirvientes)',
      branches: [
        {
          label: 'Normas',
          detail:
            'Ley 19.552 (1972, líneas de 500 kV del Comahue); Ley 24.065 art. 83; ENRE Res. 602/2001 (coeficientes de restricción); especificación técnica T-80 (franja de seguridad)',
        },
        { label: 'Afectaciones al dueño', detail: 'daños durante la obra, restricciones al uso y goce, acceso permanente para mantenimiento' },
        { label: 'Compensación', detail: 'resarcimiento económico y resguardos de seguridad' },
        { label: 'Conflicto', detail: 'interés de la comunidad frente al derecho de propiedad y de igualdad del particular' },
      ],
    },
  ],
  comparisonTables: [
    {
      title: 'Posesión y tenencia',
      headers: ['Aspecto', 'Posesión', 'Tenencia'],
      rows: [
        [
          'Elementos',
          'Corpus + animus domini: se comporta como dueño, lo sea o no (art. 1909)',
          'Corpus sin animus domini: reconoce a otro como poseedor (art. 1910)',
        ],
        [
          'Ejemplos',
          'Quien compró con boleto y recibió las llaves; el usurpador (poseedor ilegítimo de mala fe)',
          'El inquilino; el depositario; el comodatario',
        ],
        ['Usucapión', 'Puede adquirir el dominio: 20 años de posesión, o 10 con justo título y buena fe', 'Nunca, mientras sea tenedor'],
      ],
    },
    {
      title: 'Derecho real y derecho personal',
      headers: ['Aspecto', 'Derecho real', 'Derecho personal (crédito)'],
      rows: [
        ['Relación', 'Persona ↔ cosa', 'Acreedor ↔ deudor'],
        ['Oponibilidad', 'Contra todos (erga omnes)', 'Sólo contra el deudor'],
        ['Creación', 'Sólo por ley (numerus clausus)', 'Libre, por autonomía de la voluntad'],
        ['Persecución y preferencia', 'Sí', 'No (salvo privilegios legales)'],
        ['Publicidad', 'Registros o posesión', 'No requiere'],
        ['Ejemplo', 'Hipoteca sobre una nave industrial', 'Crédito por el precio de una obra'],
      ],
    },
  ],
  classNotes: [
    'Derecho real sobre la cosa propia (iura in re propria), como el dominio; sobre la cosa ajena (iura in re aliena), como la hipoteca.',
    'El patrimonio del deudor siempre garantiza sus deudas, pero quien tiene hipoteca cobra con prioridad frente a otros acreedores. En la hipoteca el propietario sigue siendo el deudor.',
    'Hipoteca = bien inmueble. Prenda = bien mueble.',
    'Se puede vender la casa hipotecada, revisando las cláusulas del contrato y hablando con el acreedor. Venderla sin declarar la hipoteca es delito penal: estelionato (art. 173 inc. 9 CP).',
    'El boleto de compraventa no es una escritura: es una promesa, un derecho personal.',
    'Obligación propter rem: sigue a la cosa. En clase se dio el ejemplo de las multas del auto; el ejemplo más seguro son las expensas.',
    'Usucapión: la propiedad pasa a quien la poseyó 20 años, en forma pacífica e ininterrumpida y como dueño. El inquilino no puede usucapir.',
    'Hay bienes del Estado de dominio público (una plaza) y de dominio privado (por ejemplo, el edificio del Estado Mayor).',
    'A confirmar con el profesor: en las notas figura que «no se admiten grados en la hipoteca», pero el CCyCN permite varias hipotecas sobre el mismo inmueble, con prioridad según la fecha de inscripción.',
  ],
  conceptMap: {
    caption: 'Los bienes y cosas de la U2 son el objeto de los derechos reales; las garantías reales aseguran las obligaciones de la U3.',
    rootLabel: 'Derecho real',
    rootDetail: 'poder jurídico directo e inmediato de una persona sobre una cosa (art. 1882)',
    rootRelation: 'se caracteriza por',
    branches: [
      {
        relation: 'tiene',
        label: 'Caracteres',
        children: [
          { label: 'Numerus clausus', detail: 'sólo existen los que crea la ley' },
          { label: 'Persecución', detail: 'sigue a la cosa en manos de quien esté' },
          { label: 'Preferencia', detail: 'primero en el tiempo, mejor en el derecho' },
          { label: 'Oponible a todos', detail: 'erga omnes; requiere publicidad' },
        ],
      },
      {
        relation: 'se agrupan en',
        label: 'Clases',
        children: [
          { label: 'Sobre cosa propia', detail: 'dominio, condominio, propiedad horizontal' },
          { label: 'Sobre cosa ajena', detail: 'usufructo, uso, habitación, servidumbre' },
          { label: 'De garantía', detail: 'hipoteca, prenda, anticresis' },
        ],
      },
      {
        relation: 'puede ser',
        label: 'Relación de hecho',
        children: [
          { label: 'Posesión', detail: 'corpus + ánimo de dueño' },
          { label: 'Tenencia', detail: 'corpus, reconociendo a otro como dueño' },
        ],
      },
      {
        relation: 'aparece en',
        label: 'En ingeniería',
        children: [
          { label: 'Prenda industrial', detail: 'la máquina garantiza el crédito y sigue produciendo' },
          { label: 'Servidumbre de electroducto', detail: 'líneas eléctricas sobre campos privados (Ley 19.552)' },
        ],
      },
    ],
  },
  solvedExamples: [
    {
      title: 'Hipoteca y persecución',
      situation: 'Una pyme hipoteca su nave industrial y luego la vende sin cancelar el crédito.',
      solution: 'La hipoteca sigue a la cosa: el banco puede ejecutar la nave aunque ahora sea de otro (persecución) y cobra antes que otros acreedores (preferencia).',
    },
    {
      title: 'Prenda industrial',
      situation: 'Un taller necesita capital y prenda su centro de mecanizado.',
      solution: 'Sigue usándolo para producir, pero no puede venderlo ni dejar que pierda valor hasta cancelar la deuda.',
    },
    {
      title: 'Electroducto',
      situation: 'Una línea de alta tensión atraviesa un campo.',
      solution: 'El dueño debe tolerar la franja de seguridad y el acceso para mantenimiento; a cambio recibe una indemnización según los coeficientes de restricción del ENRE.',
    },
    {
      title: '¿Poseedor o tenedor?',
      situation: 'Un inquilino vive 25 años en una casa y pretende quedarse con ella por usucapión.',
      solution: 'No puede: es tenedor, porque reconoce al locador como dueño. La usucapión exige posesión con ánimo de dueño.',
    },
  ],
};

const { mc, tf, cs, os, dc } = createUnitQuestionFactory('U6');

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
  dc({
    id: 'u6-dc-01',
    topic: 'Elementos del derecho real',
    difficulty: 1,
    firstMidterm: false,
    prompt: 'Completá el esquema: ¿qué elemento del derecho real falta?',
    diagramTitle: 'Elementos del derecho real (arts. 1882–1883 CCyCN)',
    rootLabel: 'Derecho real',
    rootSubtitle: 'Relación directa e inmediata entre persona y cosa',
    relationLabel: 'se compone de',
    nodes: [
      { label: 'Sujeto', detail: 'Titular del derecho' },
      { label: 'Objeto: la cosa', detail: 'Cosa cierta, total o parcialmente (art. 1883)', isMissing: true },
      { label: 'Poder directo e inmediato', detail: 'Se ejerce sin intermediario sobre la cosa' },
    ],
    answer: 'Objeto: la cosa',
    distractors: ['Deudor obligado', 'Prestación de hacer', 'Causa fuente'],
    at: 3,
    explanation:
      'El derecho real tiene dos elementos: el sujeto (titular) y el objeto, que es la cosa, total o parcialmente (art. 1883); el poder se ejerce en forma directa, sin intermediario. Deudor, prestación y causa fuente son elementos de la obligación (derecho personal, U3).',
    legalRef: 'Arts. 1882–1883 CCyCN',
  }),
  dc({
    id: 'u6-dc-02',
    topic: 'Caracteres del derecho real',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'Completá la definición conceptual del carácter señalado.',
    diagramTitle: 'Caracteres del derecho real',
    rootLabel: 'Derecho real',
    rootSubtitle: 'Arts. 1884–1886 CCyCN',
    relationLabel: 'se caracteriza por',
    nodes: [
      { label: 'Numerus clausus', detail: 'Sólo existen los que crea la ley', isMissing: true, missingTarget: 'detail' },
      { label: 'Persecución', detail: 'Sigue a la cosa en manos de quien esté' },
      { label: 'Preferencia', detail: 'Primero en el tiempo, mejor en el derecho' },
      { label: 'Oponibilidad erga omnes', detail: 'Se opone a todos' },
      { label: 'Publicidad', detail: 'Por registros o por la posesión' },
    ],
    answer: 'Sólo existen los que crea la ley',
    distractors: [
      'Sigue a la cosa en manos de quien esté',
      'Primero en el tiempo, mejor en el derecho',
      'Las partes pueden crearlos libremente',
    ],
    at: 0,
    explanation:
      'Numerus clausus: los derechos reales están regulados por normas de orden público y sólo existen los que crea la ley (art. 1884). Que las partes los creen libremente describe al derecho personal; persecución y preferencia son otros caracteres (art. 1886).',
    legalRef: 'Arts. 1884 y 1886 CCyCN',
  }),
  dc({
    id: 'u6-dc-03',
    topic: 'Clases de derechos reales',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'Completá el esquema: ¿qué grupo de derechos reales falta?',
    diagramTitle: 'Clases de derechos reales',
    rootLabel: 'Derechos reales',
    rootSubtitle: 'Enumeración del art. 1887',
    relationLabel: 'se agrupan en',
    nodes: [
      { label: 'Sobre cosa propia', detail: 'Dominio, condominio, PH, superficie' },
      { label: 'Sobre cosa ajena de disfrute', detail: 'Usufructo, uso, habitación, servidumbre' },
      { label: 'De garantía', detail: 'Hipoteca, prenda, anticresis', isMissing: true },
    ],
    answer: 'De garantía',
    distractors: ['Personales o créditos', 'De tenencia', 'Intelectuales'],
    at: 2,
    explanation:
      'Los derechos reales se agrupan en sobre cosa propia (iura in re propria), sobre cosa ajena y de garantía (hipoteca sobre inmuebles, prenda sobre muebles, anticresis). Los créditos y los derechos intelectuales son otros bienes (U2) y la tenencia es una relación de hecho.',
    legalRef: 'Art. 1887 CCyCN; cuadro sinóptico U6 — Breve reseña',
  }),
  dc({
    id: 'u6-dc-04',
    topic: 'Posesión y tenencia',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'Completá el esquema comparativo: ¿qué elemento caracteriza a la tenencia?',
    diagramTitle: 'Posesión vs. tenencia',
    rootLabel: 'Relaciones de poder',
    rootSubtitle: 'Arts. 1909–1910 CCyCN',
    relationLabel: 'se distinguen por',
    nodes: [
      { label: 'Corpus', detail: 'Poder de hecho sobre la cosa: está en ambas' },
      { label: 'Animus domini en la posesión', detail: 'Se comporta como dueño, lo sea o no' },
      { label: 'Reconocimiento de señorío ajeno', detail: 'El tenedor reconoce a otro como dueño', isMissing: true },
      { label: 'Efecto sobre la usucapión', detail: 'Sólo el poseedor puede usucapir' },
    ],
    answer: 'Reconocimiento de señorío ajeno',
    distractors: ['Justo título y buena fe', 'Inscripción registral', 'Animus domini'],
    at: 1,
    explanation:
      'Posesión = corpus + animus domini; tenencia = corpus reconociendo a otro como poseedor (el inquilino, el depositario). Por eso el tenedor nunca usucape. Justo título y buena fe acortan la usucapión del poseedor a 10 años.',
    legalRef: 'Arts. 1909–1910 CCyCN',
  }),
  tf({
    id: 'u6-tf-05',
    topic: 'Derecho real y derecho personal',
    difficulty: 1,
    firstMidterm: false,
    statement: 'El derecho personal, como el real, es oponible a todos (erga omnes).',
    isTrue: false,
    justification: 'El derecho personal sólo se opone al deudor; el real es el oponible a todos.',
    wrongJustifications: [
      'Ambos son oponibles a todos desde que se firma el contrato.',
      'El derecho personal se opone a todos si consta en instrumento privado.',
    ],
    at: 0,
    explanation:
      'Derecho real: persona ↔ cosa, oponible erga omnes, creado sólo por ley, con persecución, preferencia y publicidad. Derecho personal: acreedor ↔ deudor, se opone sólo al deudor y nace libremente de la autonomía de la voluntad.',
    legalRef: 'Tabla U6 — Derecho real y derecho personal',
  }),
  mc({
    id: 'u6-mc-11',
    topic: 'Iura in re propria e in re aliena',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Cuál de estos es un derecho real sobre cosa ajena (iura in re aliena)?',
    answer: 'La hipoteca',
    distractors: ['El dominio', 'El condominio', 'La propiedad horizontal'],
    at: 0,
    explanation:
      'Iura in re propria: derechos sobre la cosa propia (dominio, condominio, PH). Iura in re aliena: sobre la cosa ajena, como el usufructo, la servidumbre o la hipoteca, en la que el propietario sigue siendo el deudor.',
    legalRef: 'Notas de clase U6; art. 1888 CCyCN',
  }),
  mc({
    id: 'u6-mc-12',
    topic: 'Condominio y propiedad horizontal',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Qué define a la propiedad horizontal?',
    answer: 'Partes privativas y comunes de un edificio, inseparables',
    distractors: [
      'Propiedad de varias personas por partes indivisas',
      'Derecho a morar en un inmueble ajeno de por vida',
      'Cobro del crédito con los frutos del inmueble',
    ],
    at: 1,
    explanation:
      'En la propiedad horizontal cada titular tiene su unidad privativa más partes comunes, inseparables. El condominio es la propiedad de varios por partes indivisas; la habitación es morar en inmueble ajeno; la anticresis es cobrar con los frutos.',
    legalRef: 'Arts. 1983 y 2037 CCyCN',
  }),
  mc({
    id: 'u6-mc-13',
    topic: 'Usufructo y habitación',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'Un padre dona la casa a su hijo y se reserva el derecho de usarla y gozarla sin alterar su sustancia. ¿Qué derecho real se reservó?',
    answer: 'Usufructo',
    distractors: ['Habitación', 'Anticresis', 'Servidumbre'],
    at: 2,
    explanation:
      'Usufructo: usar y gozar de una cosa ajena sin alterar su sustancia (ejemplo del cuadro). La habitación sólo permite morar y es de carácter alimentario, únicamente para persona humana; la servidumbre recae sobre otro inmueble y la anticresis es de garantía.',
    legalRef: 'Arts. 2129 y 2158 CCyCN',
  }),
  mc({
    id: 'u6-mc-14',
    topic: 'Anticresis',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Qué caracteriza a la anticresis como derecho real de garantía?',
    answer: 'El acreedor cobra con los frutos del inmueble',
    distractors: [
      'El deudor conserva la cosa mueble prendada',
      'El inmueble queda en poder del deudor sin más',
      'Permite pasar por el terreno de un vecino',
    ],
    at: 3,
    explanation:
      'En la anticresis el acreedor recibe el inmueble y cobra su crédito con los frutos. En la hipoteca el inmueble sigue en poder del deudor; en la prenda con registro el deudor conserva la cosa mueble; el paso por un terreno ajeno es una servidumbre.',
    legalRef: 'Art. 2212 CCyCN; cuadro sinóptico U6 — Breve reseña',
  }),
  mc({
    id: 'u6-mc-15',
    topic: 'Estelionato',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Qué delito comete quien vende como libre una casa hipotecada, ocultando el gravamen?',
    answer: 'Estelionato (art. 173 inc. 9 CP)',
    distractors: ['Hurto (art. 162 CP)', 'Usurpación (art. 181 CP)', 'Robo (art. 164 CP)'],
    at: 1,
    explanation:
      'La casa hipotecada se puede vender: la hipoteca la sigue (persecución). Pero venderla como libre, ocultando la hipoteca, es estelionato, una forma de defraudación del art. 173 inc. 9 del Código Penal.',
    legalRef: 'Art. 173 inc. 9 CP',
  }),
  tf({
    id: 'u6-tf-06',
    topic: 'Prenda industrial',
    difficulty: 2,
    firstMidterm: false,
    statement: 'La prenda industrial es válida aunque no se inscriba en el Registro de Prenda.',
    isTrue: false,
    justification: 'La inscripción es esencial: la publicidad registral reemplaza la entrega de la cosa.',
    wrongJustifications: [
      'Basta con que el banco tase la maquinaria para que sea oponible.',
      'La inscripción sólo se exige cuando el bien prendado es un inmueble.',
    ],
    at: 1,
    explanation:
      'Pasos: necesidad, peritaje, inscripción en el Registro de Prenda (esencial para la validez y la oponibilidad), constitución y cumplimiento. Además la prenda es indivisible: los bienes no se venden ni se deterioran hasta cancelar.',
    legalRef: 'Cuadro sinóptico U6 — Prenda industrial',
  }),
  tf({
    id: 'u6-tf-07',
    topic: 'Servidumbre de electroducto',
    difficulty: 2,
    firstMidterm: false,
    statement: 'La Ley 19.552 de servidumbre de electroducto nació en 1972 con las líneas de 500 kV del Comahue.',
    isTrue: true,
    justification: 'Fija el régimen entre concesionarios eléctricos y dueños de los fundos sirvientes, con compensación.',
    wrongJustifications: [
      'Es una servidumbre privada que el dueño del campo puede negar.',
      'Sólo rige para líneas de baja tensión dentro de las ciudades.',
    ],
    at: 2,
    explanation:
      'La servidumbre administrativa de electroducto obliga al dueño del campo a tolerar la franja de seguridad (T-80) y el acceso para mantenimiento; a cambio recibe una indemnización según los coeficientes de restricción del ENRE (Res. 602/2001).',
    legalRef: 'Ley 19.552; Ley 24.065 art. 83; ENRE Res. 602/2001',
  }),
];
