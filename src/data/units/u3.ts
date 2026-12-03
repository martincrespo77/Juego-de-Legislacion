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
    {
      question: '¿Qué diferencia hay entre una obligación alternativa y una facultativa?',
      answer: 'En la alternativa hay varias prestaciones y el deudor cumple con cualquiera. En la facultativa hay una sola prestación exigible; el deudor puede liberarse con otra prevista.',
    },
    {
      question: '¿Qué efectos produce el pago?',
      answer: 'Extingue la obligación, satisface al acreedor y libera al deudor.',
    },
    {
      question: 'Nombrá los cuatro presupuestos de la responsabilidad civil.',
      answer: 'Antijuridicidad, daño, relación causal y factor de atribución.',
    },
    {
      question: '¿Qué incluye el daño patrimonial?',
      answer: 'Daño emergente (lo que se perdió o gastó) y lucro cesante (la ganancia que se dejó de obtener).',
    },
    {
      question: '¿Por qué el CCyCN dejó de hablar de delito y cuasidelito en la responsabilidad civil?',
      answer: 'Porque esa terminología pertenece al derecho penal. En lo civil se habla de factores de atribución (culpa, dolo, riesgo).',
    },
    {
      question: '¿Cuánto tiempo hay para reclamar daños?',
      answer: '3 años, tanto en la órbita contractual como en la extracontractual.',
    },
  ],
  oralScript: [
    {
      column: 'Columna 1 · La obligación',
      speech:
        'Una obligación es un vínculo jurídico: el acreedor puede exigirle al deudor una prestación y, si no cumple, obtenerla por la fuerza; el deudor responde con todo su patrimonio. Tiene sujetos, objeto y causa. El objeto es dar, hacer o no hacer: entregar hierro, construir un puente, no revelar los planos. No hay obligación sin causa: la fuente puede ser un contrato, un hecho ilícito o un enriquecimiento sin causa, como cuando te depositan dinero por error.',
    },
    {
      column: 'Columna 2 · Cumplir o no cumplir',
      speech:
        'Lo normal es el pago, que extingue la obligación y libera al deudor. Si no paga, distingo: si es por su culpa, está en mora y debe indemnizar; si es por caso fortuito, no responde. El acreedor puede ejecutar: embargo y subasta, que cumpla un tercero a costa del deudor, o astreintes. Para asegurarse usa garantías: fianza, prenda o hipoteca.',
    },
    {
      column: 'Columna 3 · Responsabilidad',
      speech:
        'La responsabilidad civil parte del deber de no dañar a otro. Necesita cuatro presupuestos: un hecho antijurídico, un daño, la relación causal y un factor de atribución, subjetivo, como la culpa, u objetivo, como el riesgo de una máquina. En lo civil se busca resarcir a la víctima, reparar el daño con dinero; en lo penal el Estado busca retribuir, castigar al autor con una pena, y sólo si la conducta está tipificada en una ley previa. Un mismo choque puede dar un juicio civil por daños y uno penal por lesiones.',
    },
    {
      column: 'Cierre',
      speech: 'La fuente más común de obligaciones es el contrato, que es la Unidad 4.',
    },
  ],
  keyPhrases: [
    'alterum non laedere',
    'resarcitoria / retributiva',
    'reparación plena (art. 1740)',
    'nullum crimen, nulla poena sine lege',
    'factor objetivo: riesgo',
    'daño emergente y lucro cesante',
  ],
  synopticCharts: [
    {
      title: 'Estructura de la obligación',
      rootLabel: 'Obligación',
      rootDetail: 'vínculo jurídico; el deudor responde con todo su patrimonio (art. 724)',
      branches: [
        {
          label: 'Sujetos',
          children: [
            { label: 'Activo', detail: 'acreedor: exige' },
            { label: 'Pasivo', detail: 'deudor: cumple' },
          ],
        },
        {
          label: 'Objeto (prestación)',
          children: [
            { label: 'Dar', example: 'entregar 100 t de hierro' },
            { label: 'Hacer', example: 'construir un puente' },
            { label: 'No hacer', example: 'no revelar los planos; no vender a la competencia' },
          ],
        },
        {
          label: 'Causa (fuentes)',
          children: [
            { label: 'Nominadas', detail: 'contrato, cuasicontrato, delito, cuasidelito, enriquecimiento sin causa, abuso de derecho' },
            { label: 'Innominadas', detail: 'otros hechos que generan obligaciones sin nombre propio' },
          ],
        },
      ],
    },
    {
      title: 'Clasificación según el objeto',
      rootLabel: 'Obligaciones',
      branches: [
        { label: 'Genéricas', detail: 'recaen sobre algo de una categoría', example: 'entregar 10 bolsas de cemento portland' },
        { label: 'Específicas', detail: 'recaen sobre una cosa individual y determinada', example: 'entregar el torno CNC serie 4471' },
        { label: 'Divisibles', detail: 'se pueden fraccionar sin perder valor', example: 'pagar $1.000.000 en cuotas' },
        { label: 'Indivisibles', detail: 'no se pueden cumplir por partes sin alterar su esencia', example: 'entregar un caballo' },
        {
          label: 'Alternativas',
          detail: 'dos o más prestaciones; el deudor cumple con una',
          example: 'entregar una motoniveladora o una retroexcavadora',
        },
        {
          label: 'Facultativas',
          detail: 'una prestación principal; el deudor puede liberarse con otra accesoria hasta el momento del pago',
          example: 'debe la motoniveladora, pero puede liberarse pagando su valor; el acreedor sólo puede exigir la motoniveladora',
        },
      ],
    },
    {
      title: 'Efectos de las obligaciones',
      rootLabel: 'Efectos',
      rootDetail: 'protegen el crédito del acreedor y el patrimonio del deudor',
      branches: [
        {
          label: 'Respecto del acreedor',
          children: [
            { label: 'Normales', detail: 'cumplimiento voluntario (pago), forzado o por otro a costa del deudor' },
            { label: 'Anormales', detail: 'indemnización de daños' },
            { label: 'Medidas precautorias', detail: 'secuestro, embargo, inhibición' },
          ],
        },
        { label: 'Respecto del deudor', detail: 'derecho a pagar y quedar liberado; exigir la colaboración del acreedor' },
      ],
    },
    {
      title: 'Ejecuciones directa e indirecta',
      rootLabel: 'Ejecución',
      rootDetail: 'medios legales para que se cumpla',
      branches: [
        {
          label: 'Directa',
          children: [
            { label: 'Forzada', detail: 'medios legales, con fuerza pública si hace falta', example: 'desalojo' },
            { label: 'Por tercero', detail: 'la ley faculta al acreedor a hacerlo cumplir por otro a costa del deudor' },
            { label: 'Astreintes', detail: 'condena en dinero fijada por el juez por cada día de retardo' },
            { label: 'Multas', detail: 'sanciones pecuniarias' },
          ],
        },
        {
          label: 'Indirecta',
          detail: 'vía judicial sobre el patrimonio del deudor',
          children: [
            { label: 'Individual', detail: 'embargo → subasta → liquidación → cobro' },
            { label: 'Colectiva', detail: 'patrimonio insuficiente: concurso; se desapodera al deudor y se paga a los acreedores' },
            { label: 'Indemnización', detail: 'daño emergente + lucro cesante' },
            { label: 'Cláusula penal', detail: 'pena o multa pactada para asegurar el cumplimiento' },
          ],
        },
      ],
    },
    {
      title: 'Incumplimiento imputable e inimputable',
      rootLabel: 'Incumplimiento',
      branches: [
        {
          label: 'Imputable',
          detail: 'por culpa o dolo del deudor',
          children: [{ label: 'Mora del deudor', detail: 'no cumple a tiempo por su causa', example: 'olvidé pagar la cuota del crédito' }],
        },
        {
          label: 'Inimputable',
          detail: 'por hechos ajenos a la voluntad del deudor',
          children: [
            { label: 'Caso fortuito o fuerza mayor', detail: 'imprevisible o inevitable; se prueba salvo notoriedad pública (art. 1730)' },
            {
              label: 'Imposibilidad de pago',
              detail: 'la prestación se vuelve física o legalmente imposible; extingue y obliga a devolver lo recibido',
            },
            { label: 'Imprevisión', detail: 'la prestación se vuelve excesivamente onerosa (art. 1091)' },
            { label: 'Mora del acreedor', detail: 'no coopera o se niega a recibir', example: 'no va al lugar convenido' },
          ],
        },
      ],
    },
    {
      title: 'Garantías, transmisión y extinción',
      rootLabel: 'Garantías y extinción',
      branches: [
        {
          label: 'Garantías',
          detail: 'aseguran o refuerzan el cumplimiento',
          children: [
            { label: 'Reales', detail: 'fiducia, prenda, hipoteca (U6)' },
            { label: 'Personales', detail: 'fianza: el fiador responde con su patrimonio; es accesoria y subsidiaria' },
            { label: 'Cláusula penal', detail: 'refuerza: fija de antemano la indemnización' },
          ],
        },
        { label: 'Transmisión', detail: 'cesión de créditos' },
        {
          label: 'Extinción',
          children: [
            { label: 'Pago', detail: 'modo normal' },
            { label: 'Novación', detail: 'una deuda nueva reemplaza a la anterior', example: 'debía dinero y me comprometo a entregar una cosa' },
            {
              label: 'Compensación',
              detail: 'dos personas son acreedoras y deudoras recíprocas',
              example: 'debo $30.000 y me deben $7.000: pago $23.000',
            },
            { label: 'Imposibilidad de cumplimiento', detail: 'sin culpa del deudor' },
            { label: 'Otros (CCyCN)', detail: 'confusión, renuncia y remisión, transacción' },
          ],
        },
      ],
    },
    {
      title: 'Responsabilidad civil: órbitas, funciones, presupuestos, justificación y eximentes',
      rootLabel: 'Responsabilidad civil',
      rootDetail: 'alterum non laedere: no dañar a otro',
      branches: [
        {
          label: 'Órbitas',
          detail: 'el CCyCN las unifica',
          children: [
            { label: 'Contractual', detail: 'nace del incumplimiento de un contrato' },
            { label: 'Extracontractual', detail: 'nace de violar el deber general de no dañar' },
          ],
        },
        {
          label: 'Funciones',
          children: [
            { label: 'Preventiva', detail: 'evitar el daño (arts. 1710–1712)' },
            { label: 'Resarcitoria', detail: 'reparar el daño causado; reparación plena (arts. 1716 y 1740)' },
          ],
        },
        {
          label: 'Presupuestos',
          children: [
            { label: 'Antijuridicidad', detail: 'todo daño no justificado es antijurídico (art. 1717)' },
            { label: 'Daño', detail: 'patrimonial (daño emergente y lucro cesante) o extrapatrimonial (moral, proyecto de vida)' },
            { label: 'Relación causal', detail: 'el daño debe ser consecuencia de la acción u omisión' },
            {
              label: 'Factor de atribución',
              children: [
                { label: 'Subjetivo', detail: 'culpa (negligencia, imprudencia, impericia) o dolo (directo o eventual)' },
                { label: 'Objetivo', detail: 'riesgo o vicio de la cosa, actividad riesgosa: no se discute la culpa (arts. 1722 y 1757)' },
              ],
            },
          ],
        },
        {
          label: 'Justificación',
          detail: 'legítima defensa, estado de necesidad, ejercicio regular de un derecho, asunción de riesgos, consentimiento del damnificado',
        },
        { label: 'Eximentes (factor objetivo)', detail: 'romper el nexo causal: caso fortuito, hecho de un tercero, hecho de la víctima' },
        { label: 'Prescripción', detail: '3 años (art. 2561)' },
      ],
    },
    {
      title: 'Dos respuestas del Derecho: civil y penal',
      rootLabel: 'Hecho dañoso',
      rootDetail: 'un choque, un accidente de obra, una estafa',
      branches: [
        {
          label: 'Respuesta civil',
          detail: 'resarcitoria: «se va a buscar plata»',
          children: [
            { label: 'Busca', detail: 'reparar a la víctima: volver las cosas al estado anterior o indemnizar en dinero' },
            { label: 'Se mide', detail: 'por el daño causado; reparación plena (art. 1740)' },
            { label: 'Funciones', detail: 'prevenir y resarcir el daño (art. 1708)' },
            {
              label: 'Excepción',
              detail: 'en defensa del consumidor existe una multa civil con fin de castigo: la sanción pecuniaria disuasiva (art. 52 bis Ley 24.240)',
            },
          ],
        },
        {
          label: 'Respuesta penal',
          detail: 'retributiva o punitiva: «se va a buscar una pena»',
          children: [
            { label: 'Busca', detail: 'castigar al autor de una conducta tipificada como delito' },
            { label: 'Se mide', detail: 'por la gravedad del delito y la culpabilidad del autor' },
            { label: 'Penas', detail: 'prisión, reclusión, multa, inhabilitación' },
            {
              label: 'Fines de la pena',
              detail: 'retribuir el mal causado, disuadir a la sociedad (prevención general) y resocializar al condenado (prevención especial)',
            },
          ],
        },
        {
          label: 'Relación entre los dos juicios',
          detail: 'arts. 1774–1777 CCyCN',
          children: [
            { label: 'Son independientes', detail: 'pueden tramitar los dos por el mismo hecho' },
            { label: 'El civil espera', detail: 'el juez civil no dicta sentencia hasta que termine la causa penal (con excepciones)' },
            { label: 'Condena penal', detail: 'en lo civil ya no se discute que el hecho existió ni la culpa del condenado' },
            {
              label: 'Absolución',
              detail: 'si el hecho no existió o el acusado no participó, vale en lo civil; si no era delito, en lo civil igual puede haber responsabilidad',
            },
          ],
        },
      ],
    },
  ],
  comparisonTables: [
    {
      title: 'Las seis preguntas del pago',
      headers: ['Pregunta', 'Regla general', 'Detalle'],
      rows: [
        ['¿Quién paga?', 'El deudor', 'También un tercero, salvo obligaciones personalísimas'],
        ['¿A quién?', 'Al acreedor', 'O a su representante legal o voluntario, o a un tercero habilitado'],
        ['¿Qué?', 'La prestación debida', 'Identidad (eso y no otra cosa), integridad (completa) e indivisibilidad'],
        ['¿Dónde?', 'Lugar acordado', 'O el que surja de la naturaleza de la obligación'],
        ['¿Cuándo?', 'Momento fijado por las partes o la naturaleza', 'Obligaciones puras, condicionales o a plazo'],
        ['¿Cómo se prueba?', 'Quien afirma que pagó debe probarlo', 'El recibo es la prueba típica; la carga es del deudor'],
      ],
    },
    {
      title: 'Efectos de la mora',
      headers: ['Mora del deudor', 'Mora del acreedor'],
      rows: [
        ['Asume el riesgo de que la cosa se pierda, incluso por caso fortuito', 'El riesgo de pérdida pasa al acreedor, salvo dolo del deudor'],
        ['Paga intereses moratorios', 'Responde por los daños que cause al deudor'],
        ['Entrega los frutos de la cosa', 'El deudor se libera consignando judicialmente la cosa debida'],
      ],
    },
    {
      title: 'Factor subjetivo y factor objetivo',
      headers: ['Aspecto', 'Subjetivo', 'Objetivo'],
      rows: [
        ['Fundamento', 'Culpa o dolo del responsable', 'Riesgo creado: quien usa o se beneficia de una cosa o actividad riesgosa responde'],
        ['¿Quién prueba?', 'El damnificado prueba la culpa; el juez puede distribuir la carga (art. 1735)', 'El damnificado no necesita probar culpa'],
        [
          '¿Cómo se libera el demandado?',
          'Probando que actuó con diligencia',
          'Sólo rompiendo el nexo causal (caso fortuito, tercero, víctima); cumplir la autorización administrativa o las normas de prevención no alcanza',
        ],
        ['Ejemplo', 'Abogado que deja vencer un plazo procesal', 'Choque de un camión; caída de materiales desde un andamio'],
      ],
    },
    {
      title: 'Obligaciones de medios y de resultado',
      headers: ['Aspecto', 'De medios', 'De resultado'],
      rows: [
        ['Qué promete', 'Poner la diligencia adecuada, sin garantizar el resultado', 'Un resultado concreto'],
        ['Ejemplos', 'Abogado; médico clínico', 'Ingeniero o arquitecto (obra terminada y sin defectos); cirugía estética'],
        ['Factor', 'Culpa: hay que probar la falta de diligencia', 'Basta con que no se logre el resultado'],
      ],
    },
    {
      title: 'Responsabilidad civil y penal, punto por punto',
      headers: ['Aspecto', 'Civil', 'Penal'],
      rows: [
        ['Qué busca', 'Resarcir: reparar el daño a la víctima', 'Retribuir: imponer una pena al autor'],
        ['Mira a', 'La víctima y el daño', 'El autor y su conducta'],
        ['Requisito clave', 'Daño + factor de atribución (puede ser objetivo, sin culpa)', 'Conducta típica en una ley previa + dolo o culpa (nunca objetiva)'],
        ['Si no hubo culpa', 'Igual puede responder por riesgo', 'No hay delito'],
        ['Quién impulsa', 'El damnificado', 'El Estado (fiscal); en los delitos de acción pública basta la denuncia'],
        ['Consecuencia', 'Indemnización con el patrimonio', 'Prisión, reclusión, multa, inhabilitación'],
        ['¿Se puede asegurar?', 'Sí: seguro de responsabilidad civil', 'No'],
        ['¿Pasa a los herederos?', 'Sí: la deuda integra la herencia', 'No: la pena es personal y la muerte extingue la acción (art. 59 CP)'],
        ['Retroactividad', '—', 'Sólo si la ley nueva es más benigna (art. 2 CP)'],
        ['Prescripción', '3 años (art. 2561 CCyCN)', 'Según la pena del delito (art. 62 CP)'],
        ['Principios', 'Reparación plena; no dañar a otro', 'Legalidad, irretroactividad, inocencia, in dubio pro reo, defensa en juicio'],
        [
          'Ejemplo',
          'El camión de la obra choca: juicio civil por los daños del auto y de la víctima',
          'Y, además, causa penal contra el chofer por lesiones culposas',
        ],
      ],
    },
  ],
  classNotes: [
    '«En el derecho civil uno va a buscar plata; en el derecho penal uno va a buscar una pena.»',
    'En lo penal, si se demuestra que no hubo dolo ni culpa, no hay delito. En lo civil, con factor objetivo, igual se responde.',
    'Delito civil: falta intencional que compromete la responsabilidad civil; al juzgarlo se busca reparación. Delito penal: conducta antijurídica que debe estar tipificada; al juzgarlo se busca castigar.',
    'El robo es un delito de acción pública: no hace falta que la víctima impulse la causa. No se dice «presentar cargos»: se hace o no la denuncia. Hay pocos delitos de instancia privada (por ejemplo, los abusos sexuales, para proteger a la víctima).',
    'Hurto no es robo: en el hurto no hay violencia ni fuerza.',
    'No hay crimen ni pena sin ley penal previa. La ley penal nunca es retroactiva, salvo que favorezca al reo; si lo que hizo deja de ser delito, sale libre.',
    'Las obligaciones son derechos personales. No hay obligación sin causa. El contrato es fuente de obligaciones (también la ley y los hechos).',
    'Enriquecimiento sin causa: por ejemplo, cuando te depositan dinero de más o por error.',
    'El CCyCN dejó de hablar de delito y cuasidelito en la responsabilidad civil: esa terminología es del derecho penal; en lo civil se habla de factores de atribución (culpa, dolo, riesgo).',
  ],
  conceptMap: {
    caption: 'La obligación nace de una fuente (causa), se cumple con el pago y, si se incumple, abre la ejecución y la responsabilidad civil.',
    rootLabel: 'Obligación',
    rootDetail: 'el acreedor puede exigir al deudor una prestación y, si no cumple, obtenerla por la fuerza (art. 724)',
    rootRelation: 'se estudia por',
    branches: [
      {
        relation: 'son',
        label: 'Elementos',
        children: [
          { label: 'Sujetos', detail: 'acreedor (activo) y deudor (pasivo)' },
          { label: 'Objeto', detail: 'prestación de dar, hacer o no hacer' },
          { label: 'Causa', detail: 'fuente: contrato, hecho ilícito, enriquecimiento sin causa…' },
        ],
      },
      {
        relation: 'puede ser',
        label: 'Clasificación',
        detail: 'según el objeto',
        children: [
          { label: 'Genérica / específica' },
          { label: 'Divisible / indivisible' },
          { label: 'Alternativa / facultativa' },
        ],
      },
      {
        relation: 'se logra por',
        label: 'Cumplimiento',
        children: [
          { label: 'Pago', detail: 'extingue la deuda y libera al deudor' },
          { label: 'Ejecución forzada', detail: 'embargo, subasta, astreintes, cumplimiento por un tercero' },
        ],
      },
      {
        relation: 'puede ser',
        label: 'Incumplimiento',
        children: [
          { label: 'Imputable', detail: 'mora del deudor: responde por daños' },
          { label: 'Inimputable', detail: 'caso fortuito, imposibilidad, imprevisión' },
        ],
      },
      {
        relation: 'incluye',
        label: 'Garantías y extinción',
        children: [
          { label: 'Garantías', detail: 'fianza, prenda, hipoteca, fiducia, cláusula penal' },
          { label: 'Extinción', detail: 'pago, novación, compensación, imposibilidad' },
        ],
      },
      {
        relation: 'requiere',
        label: 'Responsabilidad civil',
        detail: 'deber de no dañar a otro',
        children: [
          { label: 'Antijuridicidad' },
          { label: 'Daño cierto' },
          { label: 'Relación causal' },
          { label: 'Factor de atribución', detail: 'subjetivo (culpa o dolo) u objetivo (riesgo)' },
        ],
      },
    ],
  },
  solvedExamples: [
    {
      title: 'Accidente en obra',
      situation: 'Desde un andamio cae una herramienta y lesiona a un peatón.',
      solution: 'Responsabilidad extracontractual objetiva por actividad riesgosa: el peatón no prueba culpa. La empresa sólo se libera probando caso fortuito, hecho de un tercero o de la víctima. Reclama daño emergente (gastos médicos), lucro cesante (días sin trabajar) y daño moral. Plazo: 3 años. Puede haber, además, causa penal.',
    },
    {
      title: 'Mora y caso fortuito',
      situation: 'Un proveedor se atrasa en entregar un transformador; después una inundación lo destruye en su depósito.',
      solution: 'Como ya estaba en mora, asume el riesgo aunque la pérdida sea por caso fortuito: debe indemnizar.',
    },
    {
      title: 'Astreintes',
      situation: 'Una sentencia ordena a una empresa retirar escombros de la vereda y no lo hace.',
      solution: 'El juez fija una suma por cada día de retardo hasta que cumpla. Presiona sin reemplazar la obligación.',
    },
    {
      title: 'Medios o resultado',
      situation: 'Un ingeniero entrega un galpón con filtraciones; un abogado pierde un juicio pese a actuar bien.',
      solution: 'El ingeniero responde: prometió un resultado (obra sin defectos). El abogado no, si empleó la diligencia debida.',
    },
  ],
};

const { mc, tf, cs, os, dc } = createUnitQuestionFactory('U3');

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
  dc({
    id: 'u3-dc-01',
    topic: 'Elementos de la obligación',
    difficulty: 1,
    firstMidterm: true,
    prompt: 'Completá el esquema: ¿qué elemento de la obligación falta?',
    diagramTitle: 'Elementos de la obligación (art. 724 CCyCN)',
    rootLabel: 'Obligación',
    rootSubtitle: 'El deudor responde con todo su patrimonio',
    relationLabel: 'se compone de',
    nodes: [
      { label: 'Sujetos activo y pasivo', detail: 'Acreedor que exige y deudor que cumple' },
      { label: 'Objeto', detail: 'Prestación de dar, hacer o no hacer', isMissing: true },
      { label: 'Vínculo jurídico', detail: 'Permite exigir y, si no se cumple, obtenerlo por la fuerza' },
      { label: 'Causa fuente', detail: 'Contrato, hecho ilícito, enriquecimiento sin causa…' },
    ],
    answer: 'Objeto',
    distractors: ['Forma', 'Mora', 'Garantía'],
    at: 2,
    explanation:
      'La obligación se compone de sujetos (acreedor y deudor), objeto (la prestación de dar, hacer o no hacer), el vínculo jurídico que permite exigirla y la causa fuente. La mora es un efecto del incumplimiento y la garantía, un refuerzo optativo.',
    legalRef: 'Art. 724 CCyCN; cuadro sinóptico U3 — Estructura de la obligación',
  }),
  dc({
    id: 'u3-dc-02',
    topic: 'Presupuestos de la responsabilidad civil',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Completá la definición conceptual del presupuesto señalado.',
    diagramTitle: 'Los 4 presupuestos de la responsabilidad civil',
    rootLabel: 'Responsabilidad civil',
    rootSubtitle: 'Alterum non laedere',
    relationLabel: 'requiere',
    nodes: [
      { label: 'Antijuridicidad', detail: 'Todo daño no justificado es antijurídico (art. 1717)' },
      { label: 'Daño resarcible', detail: 'Patrimonial o extrapatrimonial' },
      {
        label: 'Relación de causalidad',
        detail: 'El daño debe ser consecuencia de la acción u omisión',
        isMissing: true,
        missingTarget: 'detail',
      },
      { label: 'Factor de atribución', detail: 'Subjetivo (culpa o dolo) u objetivo (riesgo)' },
    ],
    answer: 'El daño debe ser consecuencia de la acción u omisión',
    distractors: [
      'Todo daño no justificado se considera contrario a derecho',
      'La razón por la que se imputa el daño: culpa, dolo o riesgo',
      'El perjuicio patrimonial o moral que sufre la víctima',
    ],
    at: 0,
    explanation:
      'La relación causal une el hecho con el daño: el daño debe ser consecuencia de la acción u omisión. Los distractores definen los otros tres presupuestos: antijuridicidad, factor de atribución y daño.',
    legalRef: 'Arts. 1717, 1726, 1737 y 1721 CCyCN',
  }),
  dc({
    id: 'u3-dc-03',
    topic: 'Ejecución directa e indirecta',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Completá el esquema de la ejecución directa: ¿qué medio falta?',
    diagramTitle: 'Ejecución directa vs. ejecución indirecta',
    rootLabel: 'Ejecución',
    rootSubtitle: 'Medios legales para que se cumpla',
    relationLabel: 'puede ser',
    nodes: [
      { label: 'Directa: forzada', detail: 'Con fuerza pública si hace falta (desalojo)' },
      { label: 'Directa: por tercero', detail: 'Otro cumple a costa del deudor' },
      { label: 'Directa: astreintes', detail: 'Condena en dinero por cada día de retardo', isMissing: true },
      { label: 'Indirecta', detail: 'Embargo y subasta; indemnización' },
    ],
    answer: 'Directa: astreintes',
    distractors: ['Directa: novación', 'Indirecta: compensación', 'Directa: imprevisión'],
    at: 1,
    explanation:
      'La ejecución directa busca la prestación misma: forzada, por tercero a costa del deudor, astreintes y multas. La indirecta va sobre el patrimonio (embargo, subasta, concurso) o la indemnización. Novación y compensación son modos de extinción; la imprevisión, un supuesto de incumplimiento inimputable.',
    legalRef: 'Art. 804 CCyCN; cuadro sinóptico U3 — Ejecuciones',
  }),
  dc({
    id: 'u3-dc-04',
    topic: 'Incumplimiento inimputable',
    difficulty: 3,
    firstMidterm: true,
    prompt: 'Completá la definición conceptual del supuesto de incumplimiento inimputable señalado.',
    diagramTitle: 'Incumplimiento inimputable',
    rootLabel: 'Inimputable',
    rootSubtitle: 'Por hechos ajenos a la voluntad del deudor',
    relationLabel: 'supuestos',
    nodes: [
      { label: 'Caso fortuito', detail: 'Imprevisible o inevitable (art. 1730)' },
      { label: 'Imposibilidad de pago', detail: 'La prestación se vuelve física o legalmente imposible' },
      { label: 'Imprevisión', detail: 'La prestación se vuelve excesivamente onerosa (art. 1091)' },
      { label: 'Mora del acreedor', detail: 'No coopera o se niega a recibir el pago', isMissing: true, missingTarget: 'detail' },
    ],
    answer: 'No coopera o se niega a recibir el pago',
    distractors: [
      'No cumple a tiempo por su propia causa',
      'Reclama un interés superior al pactado',
      'Cede su crédito a un tercero sin avisar',
    ],
    at: 3,
    explanation:
      'La mora del acreedor ocurre cuando no coopera o se niega a recibir (por ejemplo, no va al lugar convenido); el deudor puede liberarse consignando. No cumplir a tiempo por causa propia es la mora del deudor, que es incumplimiento imputable.',
    legalRef: 'Arts. 886, 904, 1091 y 1730 CCyCN',
  }),
  mc({
    id: 'u3-mc-14',
    topic: 'Prueba del pago',
    difficulty: 1,
    firstMidterm: true,
    prompt: 'Entre las seis preguntas del pago, ¿quién debe probar que se pagó?',
    answer: 'El deudor que afirma haber pagado',
    distractors: [
      'El acreedor que afirma no haber cobrado',
      'El juez, que investiga de oficio el pago',
      'Un tercero habilitado por el acreedor',
    ],
    at: 2,
    explanation:
      'Quien afirma que pagó debe probarlo: la carga es del deudor y el recibo es la prueba típica. Las otras preguntas son quién paga, a quién, qué (identidad e integridad), dónde y cuándo.',
    legalRef: 'Art. 894 CCyCN; tabla U3 — Las seis preguntas del pago',
  }),
  mc({
    id: 'u3-mc-15',
    topic: 'Alternativas y facultativas',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Se debe una motoniveladora, pero el deudor puede liberarse pagando su valor. ¿Qué obligación es?',
    answer: 'Facultativa: sólo es exigible la motoniveladora',
    distractors: [
      'Alternativa: el acreedor elige entre ambas',
      'Genérica: recae sobre cualquier máquina vial',
      'Divisible: puede cumplirse en partes iguales',
    ],
    at: 0,
    explanation:
      'En la facultativa hay una sola prestación exigible y el deudor puede liberarse con otra prevista; el acreedor sólo reclama la principal. En la alternativa hay varias prestaciones y se cumple con cualquiera. Genérica es la que recae sobre una categoría (10 bolsas de portland); específica, sobre una cosa individual.',
    legalRef: 'Arts. 779 y 786 CCyCN; cuadro sinóptico U3 — Clasificación',
  }),
  tf({
    id: 'u3-tf-07',
    topic: 'Enriquecimiento sin causa',
    difficulty: 1,
    firstMidterm: true,
    statement: 'Si un banco me deposita dinero por error, nace una obligación de restituir aunque no haya contrato.',
    isTrue: true,
    justification: 'El enriquecimiento sin causa es fuente de obligaciones: no hay obligación sin causa.',
    wrongJustifications: [
      'Lo depositado pasa a ser mío porque el error fue del banco.',
      'Sólo debo devolverlo si el banco prueba mi intención de dañar.',
    ],
    at: 2,
    explanation:
      'Las fuentes de las obligaciones no se agotan en el contrato: también el hecho ilícito y el enriquecimiento sin causa. Quien se enriquece sin causa a costa de otro debe restituir (ejemplo de clase: te depositan dinero de más o por error).',
    legalRef: 'Art. 1794 CCyCN; notas de clase U3',
  }),
  tf({
    id: 'u3-tf-08',
    topic: 'Condena civil y penal',
    difficulty: 2,
    firstMidterm: true,
    statement: 'La pena de prisión puede asegurarse y, si el autor muere, pasa a sus herederos.',
    isTrue: false,
    justification: 'La pena es personal: no se asegura y la muerte extingue la acción penal.',
    wrongJustifications: [
      'Se asegura con el seguro de responsabilidad civil del empleador.',
      'Pasa a los herederos sólo si el delito fue doloso.',
    ],
    at: 0,
    explanation:
      'La indemnización civil sí se puede asegurar e integra la herencia. La pena no: es personal y la muerte extingue la acción (art. 59 CP). Además, lo penal lo impulsa el Estado y exige ley previa; lo civil, el damnificado.',
    legalRef: 'Art. 59 CP; tabla U3 — Responsabilidad civil y penal',
  }),
  mc({
    id: 'u3-mc-16',
    topic: 'Relación entre juicio civil y penal',
    difficulty: 3,
    firstMidterm: true,
    prompt: 'El juez penal absuelve al chofer porque el hecho no constituye delito. ¿Qué pasa con el juicio civil por daños?',
    answer: 'Puede seguir: igual puede haber responsabilidad civil',
    distractors: [
      'Termina: la absolución penal siempre libera en lo civil',
      'Se suspende hasta que el Congreso tipifique la conducta',
      'Debe reiniciarse ante el mismo juez penal que absolvió',
    ],
    at: 1,
    explanation:
      'Si la absolución se funda en que el hecho no existió o el acusado no participó, eso no se discute en lo civil. Si absuelve porque el hecho no es delito, en lo civil igual puede haber responsabilidad. Y si condena, ya no se discute ni el hecho ni la culpa.',
    legalRef: 'Arts. 1774–1777 CCyCN',
  }),
  tf({
    id: 'u3-tf-09',
    topic: 'Hurto y robo',
    difficulty: 1,
    firstMidterm: true,
    statement: 'Hurto y robo se diferencian porque en el hurto no hay violencia ni fuerza.',
    isTrue: true,
    justification: 'El robo exige fuerza en las cosas o violencia en las personas; el hurto no.',
    wrongJustifications: [
      'El hurto es de instancia privada y el robo de acción pública.',
      'El robo sólo existe si la víctima presenta cargos ante el juez.',
    ],
    at: 1,
    explanation:
      'Nota de clase: hurto no es robo, porque en el hurto no hay violencia ni fuerza. Además, el robo es delito de acción pública: no se «presentan cargos», se hace la denuncia y el Estado impulsa la causa.',
    legalRef: 'Arts. 162 y 164 CP; notas de clase U3',
  }),
];
