import type { Question, UnitMetadata } from '../../types/game';
import { createUnitQuestionFactory } from '../builders';

export const unitU8: UnitMetadata = {
  id: 'U8',
  number: 8,
  title: 'Contrato de trabajo',
  subtitle: 'Ley de Contrato de Trabajo 20.744: principios, sujetos, capacidad y modalidades',
  branch: 'laboral',
  isFirstMidtermUnit: false,
  summary:
    'El contrato con relación de dependencia: rama del Derecho privado con fuerte orden público laboral, sus principios protectorios, la diferencia entre contrato y relación de trabajo, la capacidad de las partes, el ius variandi y las modalidades contractuales previstas en la LCT.',
  keyPoints: [
    'Para la cátedra el Derecho laboral es Derecho privado, atravesado por normas de orden público que fijan mínimos inderogables.',
    'Principios: protectorio (in dubio pro operario, norma más favorable, condición más beneficiosa), irrenunciabilidad, continuidad, primacía de la realidad, buena fe, no discriminación y gratuidad.',
    'Contrato (art. 21 LCT) y relación de trabajo (art. 22); la prestación de servicios hace presumir el contrato (art. 23).',
    'Dependencia con triple subordinación: jurídica, económica y técnica; el trabajador es siempre persona humana.',
    'Capacidad plena a los 18; de 16 a 18 con autorización; de 14 a 16 sólo en empresa familiar (3 h diarias, 15 semanales).',
    'Ius variandi (art. 66): razonable, sin alterar modalidades esenciales y sin perjuicio material ni moral.',
    'Modalidades: indeterminado (regla, con período de prueba), plazo fijo (escrito, hasta 5 años), temporada, eventual, tiempo parcial (< 2/3) y de equipo.',
  ],
  chalkboard: [
    {
      title: '1. Definición',
      bullets: [
        'CONTRATO DE TRABAJO (art. 21 LCT): persona humana presta servicios',
        'a otra, bajo DEPENDENCIA, a cambio de REMUNERACIÓN',
        'Forma libre · primacía de la realidad · presunción (art. 23)',
      ],
    },
    {
      title: '2. Clasificación',
      bullets: [
        'Capacidad { plena 18 · limitada 16–18 · empresa familiar 14–16 }',
        'Modalidades { indeterminado (regla) · plazo fijo · temporada · eventual · equipo · tiempo parcial }',
        'NO laborales { pasantía · beca }',
      ],
    },
    {
      title: '3. Ejemplo de ingeniería y relación',
      bullets: [
        'Técnico «monotributista» con horario y órdenes = contrato de trabajo',
        'Subcontratista de obra: solidaridad del contratista principal (art. 30)',
        '→ U1: el trabajador es la parte débil; sus normas son de orden público',
      ],
    },
  ],
  professorQuestions: [
    {
      question: '¿El Derecho laboral es público o privado?',
      answer:
        'La cátedra lo ubica en el Derecho privado. Tiene muchas normas de orden público que protegen al trabajador; por eso algunos autores lo llaman derecho social.',
    },
    {
      question: '¿Qué pasa si no se preavisa el fin de un contrato a plazo fijo?',
      answer: 'Se convierte en un contrato por tiempo indeterminado (salvo que dure menos de un mes).',
    },
    {
      question: 'Un técnico factura como monotributista pero cumple horario y recibe órdenes. ¿Qué es?',
      answer: 'Un contrato de trabajo: importa la dependencia real, no el nombre que le pusieron (primacía de la realidad, arts. 21 y 23 LCT).',
    },
    {
      question: '¿Puede un empleador ser persona jurídica? ¿Y el trabajador?',
      answer: 'El empleador sí. El trabajador siempre es una persona humana, porque presta su actividad personal e infungible.',
    },
    {
      question: '¿Qué le está prohibido a un trabajador de 17 años?',
      answer: 'Los trabajos peligrosos o insalubres, las horas extra y el trabajo nocturno.',
    },
    {
      question: '¿Cuál es el elemento que distingue al contrato de trabajo de una locación de servicios?',
      answer: 'La dependencia: el trabajador presta servicios bajo la dirección y organización del empleador.',
    },
    {
      question: '¿Cuál es el máximo de un contrato a plazo fijo?',
      answer: '5 años, y debe ser escrito y con causa.',
    },
    {
      question: 'Si la jornada habitual es de 45 h semanales, ¿hasta cuántas horas es tiempo parcial?',
      answer: 'Menos de 2/3: hasta 30 h semanales.',
    },
  ],
  oralScript: [
    {
      column: 'Columna 1 · Concepto (art. 21 LCT)',
      speech:
        'Hay contrato de trabajo cuando una persona humana presta servicios a otra, bajo su dependencia, a cambio de una remuneración. La dependencia es lo que lo distingue de una locación de servicios. No importa cómo lo llamen las partes: si hay dependencia real, es contrato de trabajo, y la sola prestación de servicios hace presumir que existe.',
    },
    {
      column: 'Columna 2 · Capacidad',
      speech:
        'La capacidad plena es a los 18 años. Entre 16 y 18 se puede trabajar con autorización, y entre 14 y 16 sólo en la empresa familiar, hasta 3 horas por día. A los adolescentes se les prohíbe el trabajo insalubre, las horas extra y el nocturno.',
    },
    {
      column: 'Columna 3 · Modalidades',
      speech:
        'La regla es el contrato por tiempo indeterminado, con período de prueba. Las excepciones son plazo fijo, que es escrito y dura hasta 5 años; temporada; eventual; de equipo; tiempo parcial y aprendizaje. La pasantía y la beca no son contratos de trabajo.',
    },
    {
      column: 'Cierre',
      speech: 'Como el trabajador es la parte débil, estas normas son de orden público: no se pueden pactar en su contra. Así vuelvo a la Unidad 1.',
    },
  ],
  keyPhrases: ['relación de dependencia', 'primacía de la realidad', 'orden público laboral', 'Ley 20.744', 'período de prueba'],
  synopticCharts: [
    {
      title: 'Contrato de trabajo: componentes y características',
      rootLabel: 'Contrato de trabajo',
      rootDetail: 'Ley 20.744 (LCT)',
      branches: [
        {
          label: 'Componentes',
          children: [
            { label: 'Sujetos', detail: 'trabajador (persona humana) y empleador (persona humana, conjunto de personas o persona jurídica)' },
            { label: 'Objeto', detail: 'trabajo o tarea lícita: no prohibida ni contraria a la moral' },
            { label: 'Causa', detail: 'remuneración' },
            { label: 'Relación de trabajo', detail: 'la prestación efectiva bajo dependencia (art. 22)' },
          ],
        },
        {
          label: 'Características',
          children: [
            { label: 'Consensual', detail: 'acuerdo de voluntades' },
            { label: 'Personal', detail: 'el trabajador no puede hacerse reemplazar' },
            { label: 'Forma y nombre irrelevantes', detail: 'importa lo que realmente pasa' },
            { label: 'Plazo', detail: 'cierto o incierto' },
            { label: 'Extranjeros', detail: 'según la Ley de Migraciones 25.871' },
            { label: 'Prueba y presunción', detail: 'prestar servicios hace presumir el contrato (art. 23)' },
            { label: 'Forma', detail: 'libre, escrita o verbal, salvo que una ley o convenio colectivo exija otra' },
          ],
        },
      ],
    },
    {
      title: 'Capacidad de las partes: trabajador y empleador',
      rootLabel: 'Capacidad',
      branches: [
        {
          label: 'Trabajador',
          children: [
            { label: 'Plena', detail: 'mayores de 18; menores emancipados por matrimonio; extranjeros mayores de 18 con permiso' },
            {
              label: 'Limitada',
              detail:
                '16 a 18 años si viven en forma independiente o con autorización (Ley 26.390); 14 a 16 en la empresa familiar: hasta 3 h diarias y 15 h semanales',
            },
            { label: 'Prohibido al adolescente', detail: 'trabajos peligrosos o insalubres, horas extra, trabajo nocturno' },
            {
              label: 'Permitido al adolescente',
              detail: 'afiliarse a un sindicato (delegado a los 18, órganos directivos a los 21); estar en juicio laboral',
            },
          ],
        },
        {
          label: 'Empleador',
          children: [
            { label: 'Plena', detail: 'mayores de 18; emancipados' },
            { label: 'Sin capacidad', detail: 'menores no emancipados, interdictos, declarados incapaces en juicio' },
          ],
        },
      ],
    },
    {
      title: 'Contratos no laborales y contenido mínimo',
      rootLabel: 'Otros puntos',
      branches: [
        {
          label: 'No laborales',
          children: [
            { label: 'Pasantías', detail: 'contrato educativo entre institución y empresa para la práctica de alumnos; sin indemnización' },
            { label: 'Becas', detail: 'capacitación e inserción laboral' },
          ],
        },
        {
          label: 'Contenido mínimo',
          detail:
            'lugar y fecha; partes; categoría del puesto; lugar y tiempo de trabajo (jornada, horario, turnos, nocturnidad); duración y período de prueba; retribución; vacaciones; preaviso; convenio colectivo; firmas',
        },
      ],
    },
  ],
  comparisonTables: [
    {
      title: 'Modalidades del contrato de trabajo',
      headers: ['Modalidad', 'Rasgos', 'Ejemplo'],
      rows: [
        [
          'Tiempo indeterminado',
          'Regla general: dura hasta que el trabajador se jubile. Empieza con un período de prueba de 3 meses según la cursada; la Ley 27.742 (2024) lo extendió a 6 meses (confirmarlo con la cátedra).',
          'Ingeniero de planta',
        ],
        [
          'Plazo fijo',
          'Escrito, con causa y plazo (máximo 5 años). Preaviso de 1 a 2 meses antes del vencimiento; si falta, pasa a tiempo indeterminado (salvo contratos de menos de 1 mes).',
          'Proyecto de 2 años',
        ],
        ['Temporada', 'Indeterminado de prestación discontinua: en el receso se suspenden derechos y obligaciones.', 'Planta de empaque de fruta en cosecha'],
        ['Eventual', 'Por escrito; termina con la obra o servicio extraordinario. Sin plazo previsible.', 'Reemplazo de un trabajador con licencia'],
        ['De equipo', 'Se contrata con un coordinador que representa al grupo; cada integrante está en relación de dependencia.', 'Cuadrilla de montaje'],
        ['Tiempo parcial', 'Menos de 2/3 de la jornada habitual.', 'Jornada de 48 h → hasta 32 h'],
        ['Aprendizaje', 'Por escrito, con un joven sin empleo; de 3 meses a 1 año; al vencer no hay indemnización.', 'Aprendiz de tornería'],
      ],
    },
  ],
  classNotes: [
    'Ubicación: la cátedra pone al Derecho laboral en el Derecho privado, con muchas normas de orden público que protegen al trabajador (por eso algunos autores lo llaman derecho social).',
    'Primacía de la realidad: no importa el nombre que le pongan las partes sino la dependencia real; un «monotributista» con horario fijo y órdenes es trabajador dependiente.',
    'Presunción del art. 23 LCT: el hecho de prestar servicios hace presumir la existencia de un contrato de trabajo.',
    'Límites del ius variandi (art. 66 LCT): el empleador puede cambiar formas y modalidades sólo si es razonable, no altera modalidades esenciales y no causa perjuicio material ni moral al trabajador.',
    'Pasantía vs relación laboral: la pasantía es un contrato educativo entre la institución y la empresa, no genera indemnización; si encubre una relación de dependencia, es contrato de trabajo.',
    'Plazo fijo sin preaviso: se convierte en contrato por tiempo indeterminado.',
  ],
  conceptMap: {
    caption: 'El contrato de trabajo es un contrato (U4) donde una parte depende de la otra; por eso sus reglas son de orden público (U1) y protegen al trabajador.',
    rootLabel: 'Contrato de trabajo',
    rootDetail: 'una persona humana presta servicios a otra, bajo su dependencia, a cambio de una remuneración (art. 21 LCT)',
    rootRelation: 'se compone de',
    branches: [
      {
        relation: 'son',
        label: 'Elementos',
        children: [
          { label: 'Trabajador', detail: 'siempre persona humana' },
          { label: 'Empleador', detail: 'persona humana o jurídica' },
          { label: 'Objeto', detail: 'tarea lícita' },
          { label: 'Causa', detail: 'la remuneración' },
        ],
      },
      {
        relation: 'es',
        label: 'Caracteres',
        children: [
          { label: 'Consensual y personal' },
          { label: 'De forma libre', detail: 'escrito o verbal; importa la realidad' },
          { label: 'De plazo cierto o incierto' },
        ],
      },
      {
        relation: 'puede ser',
        label: 'Capacidad',
        children: [
          { label: 'Plena', detail: 'desde los 18 años' },
          { label: 'Limitada', detail: '16 a 18 con autorización; 14 a 16 en empresa familiar' },
        ],
      },
      {
        relation: 'pueden ser',
        label: 'Modalidades',
        children: [
          { label: 'Tiempo indeterminado', detail: 'regla general, con período de prueba' },
          { label: 'Plazo fijo', detail: 'por escrito, hasta 5 años' },
          { label: 'Temporada y eventual' },
          { label: 'Equipo, tiempo parcial, aprendizaje' },
        ],
      },
    ],
  },
  solvedExamples: [
    {
      title: 'Monotributista en relación de dependencia',
      situation: 'Un técnico factura como monotributista, pero cumple horario fijo y recibe órdenes desde hace 6 meses.',
      solution: 'Es contrato de trabajo: no importa el nombre que le den las partes sino la dependencia real (arts. 21 y 23 LCT).',
    },
    {
      title: 'Plazo fijo mal cerrado',
      situation: 'Contrato a plazo fijo de 2 años; el empleador no preavisa el vencimiento.',
      solution: 'Se convierte en contrato por tiempo indeterminado.',
    },
    {
      title: 'Adolescente en la empresa familiar',
      situation: 'Un chico de 15 años trabaja en la empresa de su madre.',
      solution: 'Puede hacerlo como máximo 3 h diarias y 15 h semanales, nunca de noche ni en tareas peligrosas o insalubres.',
    },
    {
      title: 'Pasantía',
      situation: 'Un alumno de 5.º año hace una pasantía por convenio entre la facultad y una empresa.',
      solution: 'No es contrato de trabajo: es un contrato educativo y no genera indemnización.',
    },
  ],
};

const { mc, tf, cs, os, dc } = createUnitQuestionFactory('U8');

export const questionsU8: readonly Question[] = [
  mc({
    id: 'u8-mc-01',
    topic: 'Concepto de contrato de trabajo',
    difficulty: 1,
    firstMidterm: false,
    prompt: '¿Qué rasgo distingue al contrato de trabajo de una locación de servicios?',
    answer: 'La relación de dependencia',
    distractors: ['El pago en dinero', 'La forma escrita', 'El plazo de duración'],
    at: 0,
    explanation:
      'Hay contrato de trabajo cuando una persona humana se obliga a realizar actos, ejecutar obras o prestar servicios a favor de otra y bajo su dependencia, mediante una remuneración. La dependencia es el elemento tipificante.',
    legalRef: 'Art. 21 LCT',
  }),
  mc({
    id: 'u8-mc-02',
    topic: 'Relación de trabajo',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Qué es la relación de trabajo según el art. 22 LCT?',
    answer: 'La prestación efectiva de tareas bajo dependencia, a cambio de remuneración',
    distractors: [
      'El acuerdo firmado antes de empezar, aunque nunca se llegue a trabajar',
      'El convenio colectivo que firman el sindicato y la cámara empresaria',
      'La inscripción del trabajador en el régimen simplificado de monotributo',
    ],
    at: 2,
    explanation:
      'El contrato es el acuerdo de voluntades (art. 21); la relación de trabajo es la prestación efectiva de tareas bajo dependencia (art. 22). Puede haber contrato sin relación, por ejemplo si nunca se empezó a trabajar.',
    legalRef: 'Arts. 21 y 22 LCT',
  }),
  mc({
    id: 'u8-mc-03',
    topic: 'Presunción del art. 23',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Qué presume el art. 23 LCT?',
    answer: 'Que la prestación de servicios hace presumir un contrato de trabajo',
    distractors: [
      'Que todo trabajador es monotributista hasta que pruebe lo contrario',
      'Que el contrato es a plazo fijo, salvo pacto escrito en contrario',
      'Que el empleador no indemniza durante el primer año de la relación',
    ],
    at: 3,
    explanation:
      'El hecho de la prestación de servicios hace presumir la existencia de un contrato de trabajo, salvo que se demuestre lo contrario. La presunción opera aunque se utilicen figuras no laborales para caracterizar el contrato.',
    legalRef: 'Art. 23 LCT',
  }),
  mc({
    id: 'u8-mc-04',
    topic: 'Principio protectorio',
    difficulty: 1,
    firstMidterm: false,
    prompt: 'Ante una duda razonable en la interpretación de una norma laboral, ¿qué regla se aplica?',
    answer: 'In dubio pro operario: a favor del trabajador',
    distractors: [
      'In dubio pro reo: a favor del empleador',
      'Pacta sunt servanda: lo firmado obliga',
      'Ius variandi: decide siempre el empleador',
    ],
    at: 1,
    explanation:
      'El principio protectorio se expresa en tres reglas: in dubio pro operario, norma más favorable y condición más beneficiosa. In dubio pro reo es un principio del derecho penal, no del laboral.',
    legalRef: 'Art. 9 LCT',
  }),
  mc({
    id: 'u8-mc-05',
    topic: 'Dependencia',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Qué tres aspectos tiene la subordinación del trabajador?',
    answer: 'Jurídica, económica y técnica',
    distractors: ['Civil, comercial y penal', 'Material, formal y final', 'Real, personal e intelectual'],
    at: 2,
    explanation:
      'Jurídica: el empleador dirige y organiza el trabajo. Económica: el trabajador presta su labor por cuenta ajena, sin asumir los riesgos de la empresa. Técnica: se sujeta a las directivas técnicas del empleador.',
    legalRef: 'Arts. 21, 64 y 65 LCT',
  }),
  mc({
    id: 'u8-mc-06',
    topic: 'Ius variandi',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Cuáles son los límites del ius variandi del empleador (art. 66 LCT)?',
    answer: 'Razonabilidad, no alterar lo esencial y no causar perjuicio material ni moral',
    distractors: [
      'Aviso de 30 días, acuerdo del sindicato y un aumento salarial obligatorio',
      'Autorización judicial previa y homologación ante el Ministerio de Trabajo',
      'Ninguno: es una cláusula exorbitante igual que en el contrato público',
    ],
    at: 0,
    explanation:
      'El empleador puede cambiar la forma y modalidades de la prestación siempre que no sea un ejercicio irrazonable, no altere modalidades esenciales del contrato ni cause perjuicio material o moral al trabajador.',
    legalRef: 'Art. 66 LCT',
  }),
  mc({
    id: 'u8-mc-07',
    topic: 'Tiempo parcial',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'Si la jornada habitual de la actividad es de 48 h semanales, ¿hasta cuántas horas es contrato a tiempo parcial?',
    answer: 'Hasta 32 h (2/3 de la jornada)',
    distractors: ['Hasta 40 h (5/6 de la jornada)', 'Hasta 24 h (la mitad)', 'Hasta 36 h (3/4 de la jornada)'],
    at: 3,
    explanation:
      'El contrato a tiempo parcial es aquel en que el trabajador presta servicios por un número de horas inferior a las 2/3 partes de la jornada habitual de la actividad (con 48 h, hasta 32 h, según el ejemplo de cátedra). No puede hacer horas extra.',
    legalRef: 'Art. 92 ter LCT',
  }),
  mc({
    id: 'u8-mc-08',
    topic: 'Capacidad laboral',
    difficulty: 1,
    firstMidterm: false,
    prompt: '¿Desde qué edad hay capacidad laboral plena?',
    answer: 'Desde los 18 años',
    distractors: ['Desde los 16 años', 'Desde los 14 años', 'Desde los 21 años'],
    at: 1,
    explanation:
      'Tienen capacidad plena los mayores de 18 años (y los emancipados por matrimonio). Entre 16 y 18 la capacidad es limitada, con autorización; entre 14 y 16 sólo se admite la empresa familiar con jornada reducida.',
    legalRef: 'Ley 26.390; arts. 32 y 187–189 bis LCT',
  }),
  mc({
    id: 'u8-mc-09',
    topic: 'Plazo fijo',
    difficulty: 1,
    firstMidterm: false,
    prompt: '¿Cuál es la duración máxima de un contrato a plazo fijo?',
    answer: '5 años, por escrito y con causa',
    distractors: ['2 años, de palabra y sin causa', '1 año, renovable sin límite', '10 años, con homologación judicial'],
    at: 0,
    explanation:
      'El plazo fijo dura hasta el vencimiento convenido y no puede superar 5 años. Debe ser escrito, con causa que lo justifique, y las partes deben preavisar su extinción con no menos de 1 ni más de 2 meses de anticipación.',
    legalRef: 'Arts. 90, 93 y 94 LCT',
  }),
  mc({
    id: 'u8-mc-10',
    topic: 'Indemnización por antigüedad',
    difficulty: 3,
    firstMidterm: false,
    prompt: '¿Cómo se calcula la indemnización por despido sin justa causa del art. 245 LCT?',
    answer: 'Un mes de la mejor remuneración por año o fracción mayor de 3 meses',
    distractors: [
      'Medio sueldo por año, sin importar cuál fue la remuneración cobrada',
      'Un único sueldo fijo, cualquiera sea la antigüedad del trabajador',
      'Lo que pacten las partes al despedir, sin ningún piso legal mínimo',
    ],
    at: 3,
    explanation:
      'En el despido incausado el empleador debe un mes de sueldo por cada año de servicio o fracción mayor de 3 meses, tomando la mejor remuneración mensual, normal y habitual. Con justa causa no corresponde esta indemnización.',
    legalRef: 'Art. 245 LCT',
  }),
  mc({
    id: 'u8-mc-11',
    topic: 'Objeto prohibido',
    difficulty: 3,
    firstMidterm: false,
    prompt: 'Un empleador ocupa a un adolescente de 17 años en tareas insalubres. ¿Qué efecto tiene ese objeto prohibido?',
    answer: 'La prohibición no afecta al trabajador: conserva salarios e indemnizaciones',
    distractors: [
      'El contrato es nulo y el trabajador pierde todo derecho a cobrar',
      'El contrato es válido y el empleador puede mantener la tarea',
      'Sólo el trabajador puede ser sancionado por aceptar la tarea',
    ],
    at: 2,
    explanation:
      'El objeto prohibido es una prohibición dirigida al empleador: es inoponible al trabajador, que conserva remuneración e indemnizaciones, y la tarea debe cesar. El objeto ilícito (contrario a la moral) no genera, en cambio, consecuencias entre partes.',
    legalRef: 'Arts. 39–44 LCT',
  }),
  mc({
    id: 'u8-mc-12',
    topic: 'Sueldo anual complementario',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Cómo se paga el sueldo anual complementario (aguinaldo)?',
    answer: 'En dos cuotas por semestre, del 50% de la mejor remuneración',
    distractors: [
      'En una cuota anual equivalente al sueldo promedio del año',
      'Sólo al extinguirse el contrato, como parte de la liquidación',
      'En doce cuotas mensuales sumadas al sueldo de cada mes',
    ],
    at: 1,
    explanation:
      'El SAC se paga en dos cuotas (vencen el 30 de junio y el 18 de diciembre), cada una del 50% de la mayor remuneración mensual devengada en el semestre respectivo.',
    legalRef: 'Arts. 121 y 122 LCT',
  }),
  mc({
    id: 'u8-mc-13',
    topic: 'Contrato de temporada',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Qué caracteriza al contrato de trabajo de temporada?',
    answer: 'Es indeterminado de prestación discontinua: en el receso se suspenden las obligaciones',
    distractors: [
      'Es a plazo fijo y se extingue definitivamente al terminar cada cosecha anual',
      'Es eventual y sólo puede cubrirlo una empresa de servicios eventuales',
      'Es a tiempo parcial y nunca puede superar 2/3 de la jornada habitual',
    ],
    at: 2,
    explanation:
      'En la temporada la relación es por tiempo indeterminado pero la prestación es discontinua: se cumple en determinadas épocas del año (planta de empaque en cosecha) y en el receso quedan suspendidos los derechos y obligaciones de las partes.',
    legalRef: 'Arts. 96–98 LCT',
  }),
  mc({
    id: 'u8-mc-14',
    topic: 'Principio de continuidad',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'Ante la duda sobre si un contrato es a plazo o por tiempo indeterminado, ¿qué principio lleva a considerarlo indeterminado?',
    answer: 'El de continuidad de la relación laboral',
    distractors: [
      'El de gratuidad de los procedimientos',
      'El de buena fe en el cumplimiento',
      'El de no discriminación del trabajador',
    ],
    at: 0,
    explanation:
      'Por el principio de continuidad (conservación del contrato), en caso de duda las situaciones se resuelven a favor de la continuidad o subsistencia del contrato: por eso el tiempo indeterminado es la regla y las modalidades a plazo deben justificarse.',
    legalRef: 'Arts. 10 y 90 LCT',
  }),
  tf({
    id: 'u8-tf-01',
    topic: 'Ubicación del Derecho laboral',
    difficulty: 1,
    firstMidterm: false,
    statement: 'Para la cátedra, el Derecho del trabajo es una rama del Derecho público.',
    isTrue: false,
    justification: 'Lo ubica en el Derecho privado, aunque con muchas normas de orden público.',
    wrongJustifications: [
      'Es público porque el empleador siempre es el Estado o un ente estatal.',
      'Es público porque regula delitos y penas cometidos en el trabajo.',
    ],
    at: 2,
    explanation:
      'Regula relaciones entre particulares (empleador y trabajador), por eso la cátedra lo ubica en el privado. Sus normas de orden público fijan mínimos inderogables que protegen a la parte débil.',
    legalRef: 'Cuadro de ramas U1; guía de pizarrón U8',
  }),
  tf({
    id: 'u8-tf-02',
    topic: 'Plazo fijo y preaviso',
    difficulty: 2,
    firstMidterm: false,
    statement: 'Si no se preavisa el vencimiento de un contrato a plazo fijo de 2 años, se convierte en contrato por tiempo indeterminado.',
    isTrue: true,
    justification: 'La falta de preaviso de 1 a 2 meses hace que se entienda convertido en indeterminado.',
    wrongJustifications: [
      'Se renueva automáticamente por otros 2 años en las mismas condiciones.',
      'Se convierte en contrato de temporada para el resto de la obra.',
    ],
    at: 0,
    explanation:
      'Las partes deben preavisar la extinción del plazo fijo con no menos de 1 ni más de 2 meses de anticipación, salvo contratos de menos de un mes. Si no lo hacen, se entiende que aceptan la conversión a tiempo indeterminado.',
    legalRef: 'Art. 94 LCT',
  }),
  tf({
    id: 'u8-tf-03',
    topic: 'Irrenunciabilidad',
    difficulty: 1,
    firstMidterm: false,
    statement: 'El trabajador puede renunciar válidamente a sus vacaciones a cambio de un bono.',
    isTrue: false,
    justification: 'Rige la irrenunciabilidad: los mínimos legales y convencionales no se renuncian.',
    wrongJustifications: [
      'Puede porque la autonomía de la voluntad prevalece en el contrato.',
      'Puede si la renuncia consta por escrito con firma certificada.',
    ],
    at: 1,
    explanation:
      'Es nula toda convención por la que las partes supriman o reduzcan los derechos de la LCT, los estatutos o los convenios colectivos. Las vacaciones (14 a 35 días según antigüedad) no pueden compensarse en dinero durante la relación.',
    legalRef: 'Arts. 12, 150 y 162 LCT',
  }),
  tf({
    id: 'u8-tf-04',
    topic: 'Sujetos del contrato',
    difficulty: 1,
    firstMidterm: false,
    statement: 'El empleador puede ser una persona jurídica, pero el trabajador siempre es una persona humana.',
    isTrue: true,
    justification: 'El trabajador presta su actividad personal e infungible; el empleador puede ser humano o jurídico.',
    wrongJustifications: [
      'Ambos deben ser siempre personas jurídicas inscriptas en el registro.',
      'El trabajador puede ser una sociedad si factura por los servicios.',
    ],
    at: 2,
    explanation:
      'Trabajador es la persona humana que presta servicios en forma personal (no puede hacerse reemplazar). Empleador puede ser una persona humana, un conjunto de personas o una persona jurídica.',
    legalRef: 'Arts. 25 y 26 LCT',
  }),
  tf({
    id: 'u8-tf-05',
    topic: 'Contrato eventual',
    difficulty: 2,
    firstMidterm: false,
    statement: 'El contrato eventual siempre tiene una fecha cierta de finalización fijada por escrito.',
    isTrue: false,
    justification: 'Termina con la obra o servicio extraordinario, cuyo fin no puede preverse con fecha cierta.',
    wrongJustifications: [
      'Dura siempre exactamente un año calendario desde que empieza.',
      'Se rige por las reglas del plazo fijo: máximo 5 años con preaviso.',
    ],
    at: 0,
    explanation:
      'El eventual atiende exigencias extraordinarias y transitorias de la empresa (por ejemplo, reemplazar a un trabajador con licencia): es escrito, pero comienza y termina con la obra o servicio, sin plazo cierto previsible.',
    legalRef: 'Art. 99 LCT',
  }),
  cs({
    id: 'u8-cs-01',
    topic: 'Primacía de la realidad',
    difficulty: 2,
    firstMidterm: false,
    role: 'Responsable de recursos humanos de una planta',
    scenario: 'Un técnico factura mensualmente como monotributista, pero desde hace 6 meses cumple horario fijo, usa las herramientas de la empresa y recibe órdenes del jefe de planta.',
    prompt: '¿Cómo se califica esa vinculación?',
    answer: 'Contrato de trabajo: rige la primacía de la realidad',
    distractors: [
      'Locación de servicios: así lo eligieron las partes',
      'Contrato de obra: el técnico promete un resultado',
      'Pasantía: es un contrato educativo sin derechos',
    ],
    at: 3,
    explanation:
      'No importa el nombre que le den las partes sino lo que realmente pasa: hay dependencia jurídica, económica y técnica. La prestación de servicios hace presumir el contrato de trabajo (arts. 21 y 23 LCT) y el fraude es nulo (art. 14).',
    legalRef: 'Arts. 14, 21 y 23 LCT',
  }),
  cs({
    id: 'u8-cs-02',
    topic: 'Solidaridad en subcontratación',
    difficulty: 3,
    firstMidterm: false,
    role: 'Director de obra de la empresa principal',
    scenario: 'Tu constructora subcontrató la albañilería de un edificio. La subcontratista no pagó los sueldos ni los aportes de sus obreros y ellos reclaman.',
    prompt: '¿Qué responsabilidad tiene tu empresa?',
    answer: 'Responde solidariamente si no controló a la subcontratista',
    distractors: [
      'Ninguna: sólo responde la subcontratista, única empleadora',
      'Ninguna: los obreros aceptaron trabajar sin registrarse',
      'Ninguna, porque la obra ya fue recibida y pagada',
    ],
    at: 1,
    explanation:
      'Quien cede o subcontrata trabajos correspondientes a su actividad normal y específica debe exigir el cumplimiento de las normas laborales y de seguridad social; si no lo controla, responde solidariamente por esas obligaciones.',
    legalRef: 'Art. 30 LCT',
  }),
  cs({
    id: 'u8-cs-03',
    topic: 'Trabajo adolescente',
    difficulty: 2,
    firstMidterm: false,
    role: 'Titular de una empresa familiar de carpintería metálica',
    scenario: 'Tu hijo de 15 años quiere ayudarte en el taller durante el año escolar.',
    prompt: '¿En qué condiciones puede trabajar?',
    answer: 'Hasta 3 h diarias y 15 semanales, nunca de noche ni en tareas insalubres',
    distractors: [
      'Jornada completa de 8 h si los padres lo autorizan por escrito',
      'No puede trabajar de ninguna forma hasta cumplir los 18 años',
      'Hasta 6 h diarias, con horas extra pagadas al 50% de recargo',
    ],
    at: 0,
    explanation:
      'Entre 14 y 16 años sólo puede trabajar en la empresa de su padre, madre o tutor: hasta 3 h diarias y 15 semanales, sin tareas peligrosas o insalubres, sin horas extra ni trabajo nocturno, y con asistencia escolar.',
    legalRef: 'Ley 26.390; art. 189 bis LCT',
  }),
  os({
    id: 'u8-os-01',
    topic: 'Capacidad laboral por edad',
    difficulty: 1,
    firstMidterm: false,
    prompt: 'Ordená los tramos de capacidad laboral del trabajador de menor a mayor edad.',
    sequenceLabel: 'Menor edad → mayor edad',
    items: [
      'Menor de 14: trabajo prohibido',
      'De 14 a 16: sólo empresa familiar con jornada reducida',
      'De 16 a 18: capacidad limitada con autorización',
      'Desde 18: capacidad laboral plena',
    ],
    explanation:
      'Se prohíbe el trabajo de menores de 16 años, con la excepción de la empresa familiar entre 14 y 16. De 16 a 18 la capacidad es limitada (autorización o vida independiente) y desde los 18 es plena.',
    legalRef: 'Ley 26.390; arts. 32 y 189 bis LCT',
  }),
  os({
    id: 'u8-os-02',
    topic: 'Vida del contrato por tiempo indeterminado',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'Ordená cronológicamente la vida de un contrato por tiempo indeterminado que termina por despido sin causa.',
    sequenceLabel: 'Primera etapa → última etapa',
    items: [
      'Celebración del contrato (forma libre)',
      'Período de prueba',
      'Relación por tiempo indeterminado consolidada',
      'Preaviso de la extinción',
      'Extinción e indemnización por antigüedad',
    ],
    explanation:
      'El contrato por tiempo indeterminado es la regla: se celebra con forma libre, empieza con un período de prueba y se consolida. Si el empleador despide sin causa, debe preavisar (o pagar la indemnización sustitutiva) y abonar la indemnización del art. 245.',
    legalRef: 'Arts. 48, 90, 92 bis, 231 y 245 LCT',
  }),
  dc({
    id: 'u8-dc-01',
    topic: 'Componentes del contrato de trabajo',
    difficulty: 1,
    firstMidterm: false,
    prompt: 'Completá el esquema: ¿qué componente del contrato de trabajo falta?',
    diagramTitle: 'Componentes del contrato de trabajo (art. 21 LCT)',
    rootLabel: 'Contrato de trabajo',
    rootSubtitle: 'Ley 20.744',
    relationLabel: 'se compone de',
    nodes: [
      { label: 'Trabajador', detail: 'Siempre persona humana' },
      { label: 'Empleador', detail: 'Persona humana o jurídica' },
      { label: 'Objeto', detail: 'Tarea lícita' },
      { label: 'Causa', detail: 'La remuneración', isMissing: true },
      { label: 'Relación de dependencia', detail: 'Lo distingue de la locación de servicios' },
    ],
    answer: 'Causa',
    distractors: ['Forma escrita', 'Plazo cierto', 'Afectio societatis'],
    at: 1,
    explanation:
      'Componentes: sujetos (trabajador persona humana y empleador humano o jurídico), objeto (tarea lícita), causa (la remuneración) y la relación de dependencia. La forma es libre y el plazo puede ser cierto o incierto; la affectio societatis es propia de la sociedad (U7).',
    legalRef: 'Arts. 21, 22 y 26 LCT',
  }),
  dc({
    id: 'u8-dc-02',
    topic: 'Dependencia',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'Completá la definición conceptual de la subordinación señalada.',
    diagramTitle: 'Triple subordinación de la dependencia',
    rootLabel: 'Relación de dependencia',
    rootSubtitle: 'Distingue al contrato de trabajo',
    relationLabel: 'implica',
    nodes: [
      {
        label: 'Subordinación jurídica',
        detail: 'El empleador dirige y organiza; el trabajador acata órdenes',
        isMissing: true,
        missingTarget: 'detail',
      },
      { label: 'Subordinación económica', detail: 'Trabaja por cuenta ajena a cambio del salario' },
      { label: 'Subordinación técnica', detail: 'Sigue los métodos y criterios técnicos de la empresa' },
    ],
    answer: 'El empleador dirige y organiza; el trabajador acata órdenes',
    distractors: [
      'Trabaja por cuenta ajena a cambio del salario',
      'Sigue los métodos técnicos que fija la empresa',
      'Elige libremente horario, lugar y modo de trabajo',
    ],
    at: 0,
    explanation:
      'La dependencia tiene tres caras: jurídica (facultades de dirección y organización del empleador; el trabajador cumple órdenes y horario), económica (trabaja por cuenta ajena, por un salario) y técnica (se somete a los métodos de la empresa). Elegir libremente cómo trabajar es propio del trabajador autónomo.',
    legalRef: 'Arts. 21, 64 y 65 LCT',
  }),
  dc({
    id: 'u8-dc-03',
    topic: 'Capacidad laboral por edad',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'Completá el esquema de capacidad laboral: ¿qué tramo falta?',
    diagramTitle: 'Capacidad laboral por edades',
    rootLabel: 'Capacidad del trabajador',
    rootSubtitle: 'LCT y Ley 26.390',
    relationLabel: 'según la edad',
    nodes: [
      { label: 'Plena desde 18 años', detail: 'También emancipados por matrimonio' },
      { label: 'Limitada 16–18', detail: 'Con autorización o si vive en forma independiente' },
      { label: 'Empresa familiar 14–16', detail: 'Máx. 3 h por día y 15 h por semana', isMissing: true },
      { label: 'Prohibido al adolescente', detail: 'Insalubre, horas extra y nocturno' },
    ],
    answer: 'Empresa familiar 14–16',
    distractors: ['Pasantía desde 12 años', 'Aprendizaje 10–14', 'Plena desde 16 años'],
    at: 3,
    explanation:
      'Capacidad plena a los 18; limitada entre 16 y 18 (con autorización o viviendo en forma independiente); entre 14 y 16 sólo en la empresa familiar, hasta 3 h diarias y 15 semanales. A los adolescentes se les prohíbe el trabajo peligroso o insalubre, las horas extra y el nocturno.',
    legalRef: 'Ley 26.390; arts. 32 y 189 bis LCT',
  }),
  dc({
    id: 'u8-dc-04',
    topic: 'Modalidades y contratos no laborales',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'Completá el esquema: ¿qué corresponde al nodo faltante?',
    diagramTitle: 'Modalidades laborales vs. contratos no laborales',
    rootLabel: 'Prestación de servicios',
    rootSubtitle: 'Regla y excepciones de la LCT',
    relationLabel: 'puede ser',
    nodes: [
      { label: 'Tiempo indeterminado', detail: 'La regla, con período de prueba' },
      { label: 'Plazo fijo', detail: 'Escrito, con causa; máx. 5 años' },
      { label: 'Otras modalidades', detail: 'Temporada, eventual, equipo, tiempo parcial, aprendizaje' },
      { label: 'No laborales', detail: 'Pasantías y becas: sin indemnización', isMissing: true },
    ],
    answer: 'No laborales',
    distractors: ['De dependencia', 'De empleo público', 'A prueba'],
    at: 2,
    explanation:
      'La LCT fija la regla (tiempo indeterminado) y las modalidades de excepción: plazo fijo, temporada, eventual, equipo, tiempo parcial y aprendizaje. Pasantías y becas no son contratos de trabajo: la pasantía es un contrato educativo y no genera indemnización.',
    legalRef: 'Arts. 90–102 LCT; Ley 26.427 de pasantías',
  }),
  mc({
    id: 'u8-mc-15',
    topic: 'Contenido mínimo del contrato',
    difficulty: 2,
    firstMidterm: false,
    prompt: '¿Cuál de estos datos integra el contenido mínimo de un contrato de trabajo?',
    answer: 'La categoría del puesto y la jornada',
    distractors: ['El capital social y las cuotas', 'La garantía de mantenimiento', 'El número de matrícula del escribano'],
    at: 0,
    explanation:
      'Contenido mínimo: lugar y fecha, partes, categoría del puesto, lugar y tiempo de trabajo (jornada, horario, turnos, nocturnidad), duración y período de prueba, retribución, vacaciones, preaviso, convenio colectivo y firmas.',
    legalRef: 'Cuadro sinóptico U8 — Contenido mínimo',
  }),
  tf({
    id: 'u8-tf-06',
    topic: 'Aprendizaje y pasantía',
    difficulty: 2,
    firstMidterm: false,
    statement: 'El contrato de aprendizaje es laboral, mientras que la pasantía es un contrato educativo.',
    isTrue: true,
    justification: 'El aprendizaje es escrito, con un joven sin empleo, de 3 meses a 1 año; la pasantía no es laboral.',
    wrongJustifications: [
      'Ambos son contratos educativos que nunca generan relación laboral.',
      'La pasantía es laboral y el aprendizaje es una beca de capacitación.',
    ],
    at: 1,
    explanation:
      'El aprendizaje es una modalidad del contrato de trabajo: por escrito, con un joven sin empleo, de 3 meses a 1 año y sin indemnización al vencer. La pasantía es un convenio educativo entre institución y empresa para la práctica de alumnos: no es contrato de trabajo.',
    legalRef: 'Art. 1 Ley 25.013; Ley 26.427',
  }),
  mc({
    id: 'u8-mc-16',
    topic: 'Contrato de equipo',
    difficulty: 2,
    firstMidterm: false,
    prompt: 'Una empresa contrata una cuadrilla de montaje a través de su coordinador. ¿Qué situación tienen los integrantes?',
    answer: 'Cada uno está en relación de dependencia con el empleador',
    distractors: [
      'Sólo el coordinador es trabajador dependiente',
      'Ninguno es dependiente: es una locación de obra',
      'Forman una sociedad de hecho con el empleador',
    ],
    at: 2,
    explanation:
      'En el contrato de equipo el empleador contrata con un coordinador que representa al grupo, pero cada integrante está en relación de dependencia. No es una locación de obra ni una sociedad.',
    legalRef: 'Art. 47 LCT; tabla U8 — Modalidades',
  }),
  tf({
    id: 'u8-tf-07',
    topic: 'Capacidad sindical del adolescente',
    difficulty: 3,
    firstMidterm: false,
    statement: 'Un trabajador de 17 años puede afiliarse a un sindicato, pero recién a los 18 puede ser delegado.',
    isTrue: true,
    justification: 'Puede afiliarse; delegado desde los 18 y órganos directivos desde los 21.',
    wrongJustifications: [
      'No puede afiliarse hasta los 21 años, cuando adquiere capacidad sindical.',
      'Puede integrar órganos directivos desde los 16 con autorización paterna.',
    ],
    at: 2,
    explanation:
      'Al adolescente le está permitido afiliarse a un sindicato y estar en juicio laboral. Para ser delegado necesita 18 años y para integrar órganos directivos, 21.',
    legalRef: 'Ley 23.551; cuadro sinóptico U8 — Capacidad',
  }),
];
