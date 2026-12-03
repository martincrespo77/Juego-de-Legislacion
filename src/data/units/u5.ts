import type { Question, UnitMetadata } from '../../types/game';
import { createUnitQuestionFactory } from '../builders';

export const unitU5: UnitMetadata = {
  id: 'U5',
  number: 5,
  title: 'Contratos administrativos y contrataciones públicas',
  subtitle: 'Cláusulas exorbitantes, procedimientos, etapas, ofertas y penalidades ★',
  branch: 'publico',
  isFirstMidtermUnit: true,
  summary:
    'Cómo contrata el Estado: un contrato con prerrogativas especiales (cláusulas exorbitantes) y un procedimiento reglado por el Dto. Delegado 1023/01 y su reglamento 1030/16, desde la solicitud hasta la orden de compra, la ejecución, las penalidades y las sanciones. Es la unidad con más peso en el parcial.',
  keyPoints: [
    'Contrato administrativo: una parte estatal, fin público y desigualdad jurídica; prerrogativas que serían ilícitas entre particulares.',
    'Cláusulas exorbitantes: ius variandi (20% unilateral, hasta 35% con conformidad), interpretación, dirección y control, rescisión por interés público sin lucro cesante.',
    'Principios del art. 3 Dto. 1023/01: razonabilidad, eficiencia, concurrencia, transparencia, publicidad y difusión, responsabilidad e igualdad.',
    'Selección: licitación pública (regla, precio) o concurso (factores técnicos), privada, subasta y contratación directa (compulsa abreviada o adjudicación simple).',
    'Etapas: solicitud → afectación → pliego → dictamen jurídico previo → autorización → publicación → ofertas → apertura → evaluación → adjudicación → orden de compra.',
    'Números: mantenimiento de oferta 5%, cumplimiento 10% en 5 días, impugnación 3%, BO 2 días, dictamen 5 días, impugnar 3 días, pago 30 días.',
    'Desestimación no subsanable (lista cerrada del art. 66 Dto. 1030/16) vs subsanable; penalidades del organismo vs sanciones de la ONC.',
  ],
  chalkboard: [
    {
      title: '1. Definición',
      bullets: [
        'ESTADO + particular + FIN PÚBLICO',
        'Desigualdad jurídica → cláusulas exorbitantes',
        'Ley 24.156 → Dto. 1023/01 → Dto. 1030/16 → Disp. ONC',
        'ONC rectora · UOC ejecuta (centralización normativa, descentralización operativa)',
      ],
    },
    {
      title: '2. Clasificación',
      bullets: [
        'Licitación pública (regla) · concurso · privada · subasta',
        'Directa { compulsa abreviada: varios · adjudicación simple: uno }',
        'Desestimación { no subsanable: sin garantía, sin firma } { subsanable: dato en base pública }',
        'Penalidad (organismo) ≠ sanción (ONC: apercibimiento, suspensión, inhabilitación)',
      ],
    },
    {
      title: '3. Ejemplo de ingeniería y relación',
      bullets: [
        'Notebooks: +20% unilateral; para +30% hace falta conformidad',
        'Inundación corta la ruta: fuerza mayor comunicada en 10 días → sin multa',
        '→ U4: es un contrato con régimen especial porque una parte es el Estado',
      ],
    },
  ],
  professorQuestions: [
    {
      question: '¿Por qué es obligatorio el dictamen jurídico previo?',
      answer:
        'Porque el servicio jurídico controla la legalidad antes de dictar un acto que puede afectar derechos (autorizar la convocatoria, adjudicar). Es un requisito esencial del acto: sin él, el acto está viciado (art. 7 inc. d Ley 19.549).',
    },
    {
      question: '¿Desde cuándo el oferente ya no puede retirar su oferta?',
      answer:
        'Hasta la apertura la oferta es del oferente; después «es del Estado». Si la retira durante el plazo de mantenimiento pierde la garantía: es un caso de responsabilidad precontractual.',
    },
    {
      question: '¿Qué diferencia hay entre publicidad y difusión?',
      answer: 'Publicar es dar a conocer el llamado en el Boletín Oficial; difundir es hacerlo conocer en el sitio de la ONC o COMPR.AR.',
    },
    {
      question: '¿El Ejército es una entidad autárquica?',
      answer:
        'No. Es parte de la Administración central y no tiene personalidad jurídica propia: en juicio actúa el Estado Nacional. Una entidad autárquica, como Vialidad Nacional, sí tiene personalidad y patrimonio propios.',
    },
    {
      question: '¿Qué diferencia hay entre caso fortuito y fuerza mayor?',
      answer:
        'Caso fortuito: hecho de la naturaleza (inundación). Fuerza mayor: hecho del hombre o de la autoridad (huelga, prohibición de importar). Ambos liberan de penalidades si se documentan y comunican dentro de los 10 días.',
    },
    {
      question: '¿Qué diferencia hay entre una penalidad y una sanción?',
      answer: 'La penalidad la aplica el organismo dentro del contrato y es patrimonial. La sanción la aplica la ONC e impide contratar con el Estado mientras dure.',
    },
    {
      question: '¿Qué es una cláusula exorbitante? Da dos ejemplos.',
      answer: 'Una prerrogativa de la Administración que sería ilícita entre particulares. Ejemplos: ius variandi (modificar hasta un 20%) y rescisión unilateral por interés público.',
    },
    {
      question: '¿Qué diferencia hay entre compulsa abreviada y adjudicación simple?',
      answer: 'En la compulsa hay varios posibles proveedores y se invita a varios. En la adjudicación simple sólo uno puede cumplir (exclusividad, especialidad, otro organismo estatal).',
    },
    {
      question: '¿Por qué existen causales subsanables?',
      answer: 'Por el principio de concurrencia: se busca tener la mayor cantidad de ofertas válidas y no perder una buena oferta por un error formal.',
    },
    {
      question: '¿El dictamen de evaluación obliga a la autoridad que adjudica?',
      answer: 'No, no es vinculante. La autoridad puede apartarse fundadamente.',
    },
    {
      question: '¿Cuándo se perfecciona el contrato?',
      answer: 'Con la notificación de la orden de compra o con la firma del contrato.',
    },
    {
      question: '¿La Administración debe indemnizar si deja sin efecto una licitación antes de adjudicar?',
      answer: 'No: puede dejarla sin efecto antes del perfeccionamiento sin indemnizar a los oferentes (art. 20 Dto. 1023/01). Complemento',
    },
  ],
  oralScript: [
    {
      column: 'Columna 1 · El contrato administrativo',
      speech:
        'El contrato administrativo es el que celebra el Estado con un particular para un fin público. Como está en juego el interés de todos y se usan fondos públicos, la Administración tiene cláusulas exorbitantes: puede modificar el contrato hasta un 20%, controlarlo y rescindirlo por interés público. Se rige por la Ley 24.156, el Decreto 1023/01 y su reglamento, el 1030/16. La Oficina Nacional de Contrataciones dicta las normas y cada unidad operativa contrata. Todo se apoya en principios: concurrencia, para que se presenten muchos oferentes; transparencia; igualdad de trato; publicidad y eficiencia.',
    },
    {
      column: 'Columna 2 · Cómo se elige al contratista',
      speech:
        'La regla es la licitación pública; la privada y la contratación directa son excepciones. En la directa, la compulsa abreviada invita a varios y la adjudicación simple va con uno solo, por ejemplo por exclusividad. El procedimiento sigue un orden: solicitud, reserva del crédito, pliego, dictamen jurídico, autorización, publicación en el Boletín Oficial, ofertas con garantía del 5%, apertura, evaluación, dictamen de evaluación, otro dictamen jurídico, adjudicación y orden de compra. Con la notificación de la orden de compra se perfecciona el contrato.',
    },
    {
      column: 'Columna 3 · Ejecución y control',
      speech:
        'El proveedor integra la garantía de cumplimiento del 10%, entrega, la comisión de recepción da conformidad y se paga a 30 días. Si hay caso fortuito o fuerza mayor no hay multa; si cambia el equilibrio del contrato, se puede renegociar. Si incumple, el organismo aplica penalidades, como la multa por mora, y la ONC puede sancionarlo con apercibimiento, suspensión o inhabilitación.',
    },
    {
      column: 'Cierre',
      speech: 'Es un contrato de la Unidad 4 con un régimen especial, porque una parte es el Estado.',
    },
  ],
  keyPhrases: [
    'interés público',
    'cláusulas exorbitantes',
    'ius variandi',
    'concurrencia y transparencia',
    'dictamen jurídico previo',
    'orden de compra perfecciona el contrato',
  ],
  synopticCharts: [
    {
      title: 'Contrato administrativo: caracteres, cláusulas exorbitantes y elementos',
      rootLabel: 'Contrato administrativo',
      rootDetail:
        'acto bilateral entre un particular y un órgano estatal, con desigualdad de partes y régimen exorbitante para proteger el interés público',
      branches: [
        {
          label: 'Caracteres esenciales',
          children: [
            { label: 'Sujeto estatal', detail: 'una parte es persona jurídica pública' },
            { label: 'Fin público', detail: 'su objeto satisface un interés general' },
            { label: 'Cláusulas exorbitantes', detail: 'prerrogativas que serían ilícitas entre particulares' },
            { label: 'Otros caracteres', detail: 'formalismo (forma escrita y procedimiento legal); efectos individuales y oponibles a terceros' },
          ],
        },
        {
          label: 'Cláusulas exorbitantes',
          detail: 'límite: la Constitución y la razonabilidad (art. 12 Dto. 1023/01)',
          children: [
            { label: 'Ius variandi', detail: 'modificar unilateralmente el contrato con fundamento', example: 'aumentar hasta un 20% lo contratado' },
            { label: 'Control, dirección y sanción', detail: 'la Administración inspecciona y aplica penalidades' },
            { label: 'Rescisión unilateral', detail: 'por razones de interés público' },
            { label: 'Desigualdad jurídica', detail: 'prima el interés público sobre el privado; no hay libertad contractual plena' },
          ],
        },
        {
          label: 'Elementos',
          children: [
            { label: 'Sujetos', detail: 'Administración (o privado con función delegada) y contratista' },
            { label: 'Consentimiento y competencia', detail: 'voluntades válidas; aptitud legal para obligarse' },
            {
              label: 'Objeto',
              detail: 'dar, hacer o no hacer: cierto, lícito, posible y de interés público',
              example: 'obra pública, servicio público',
            },
            { label: 'Causa', detail: 'satisfacer un fin público' },
            { label: 'Forma', detail: 'expresa y escrita; garantiza al particular' },
          ],
        },
        {
          label: 'Extinción',
          children: [
            { label: 'Normal', detail: 'cumplimiento del objeto o vencimiento del plazo' },
            { label: 'Anormal', detail: 'rescisión bilateral o unilateral, fuerza mayor, otras' },
          ],
        },
      ],
    },
    {
      title: 'Sistema de contrataciones',
      rootLabel: 'Sistema',
      rootDetail: 'centralización normativa, descentralización operativa (art. 23 Dto. 1023/01)',
      branches: [
        {
          label: 'Órgano rector',
          detail: 'Oficina Nacional de Contrataciones (ONC): políticas, normas, pliego único, sistema de información, sanciones',
        },
        { label: 'Unidades operativas (UOC)', detail: 'gestionan las contrataciones en cada organismo; elaboran el Plan Anual de Contrataciones' },
        { label: 'Unidad requirente', detail: 'pide el bien o servicio y fija especificaciones' },
        { label: 'Comisión evaluadora', detail: '3 titulares + 3 suplentes; emite el dictamen de evaluación' },
        { label: 'Comisión de recepción', detail: '3 + 3, ajenos al procedimiento; da la conformidad de lo recibido' },
        { label: 'Herramientas', detail: 'COMPR.AR (trámite electrónico) y SIPRO (registro de proveedores)' },
      ],
    },
    {
      title: 'Ámbito y contratos (arts. 4 y 5 Dto. 1023/01)',
      rootLabel: 'Régimen del Dto. 1023/01',
      rootDetail: 'objeto: obtener obras, bienes y servicios con la mejor tecnología, a tiempo y al menor costo (art. 1)',
      branches: [
        {
          label: 'Comprendidos (art. 4)',
          children: [
            {
              label: 'Inc. a',
              detail: 'compraventa, suministros, servicios, locaciones, consultoría, leasing, permutas, concesiones de uso de bienes del Estado',
            },
            { label: 'Inc. b', detail: 'obras públicas, concesiones de obra y de servicios públicos, licencias (fuera del reglamento 1030/16)' },
          ],
        },
        {
          label: 'Excluidos (art. 5)',
          detail:
            'empleo público, caja chica, contratos con Estados extranjeros u organismos multilaterales de crédito, operaciones de crédito público, defensa del país ante tribunales del exterior',
        },
      ],
    },
    {
      title: 'Procedimientos de selección',
      rootLabel: 'Selección del contratista',
      rootDetail: 'arts. 24–25 Dto. 1023/01',
      branches: [
        {
          label: 'Licitación pública',
          detail: 'convocatoria abierta a cualquier interesado; criterio económico; es la regla general',
          example: 'compra de 40 notebooks para una escuela',
        },
        {
          label: 'Concurso público',
          detail: 'igual, pero el criterio es técnico, científico o artístico',
          example: 'proyecto de ingeniería de un puente',
        },
        { label: 'Licitación o concurso privado', detail: 'invitación a proveedores inscriptos; montos menores' },
        { label: 'Subasta pública', detail: 'para comprar o vender bienes al mejor postor' },
        {
          label: 'Contratación directa',
          detail: 'sólo en los casos que fija la ley',
          children: [
            {
              label: 'Compulsa abreviada',
              detail: 'hay más de un posible proveedor: se invita a varios',
              example: 'por monto, urgencia o licitación anterior desierta o fracasada',
            },
            {
              label: 'Adjudicación simple',
              detail: 'sólo puede contratarse con uno determinado',
              example: 'exclusividad o patente, especialidad técnica o artística, otro organismo del Estado o una universidad nacional',
            },
          ],
        },
        {
          label: 'Quién aprueba',
          detail: 'la autoridad competente sube con el monto (en módulos); por ejemplo, en el Ministerio de Defensa: director, subsecretario, secretario, ministro',
        },
      ],
    },
    {
      title: 'Oferentes y ofertas',
      rootLabel: 'Oferta',
      branches: [
        { label: 'Habilitados (art. 27)', detail: 'capacidad para obligarse, no estar en el art. 28 y estar inscripto en SIPRO al evaluar' },
        {
          label: 'No habilitados (art. 28)',
          detail:
            'sancionados con suspensión o inhabilitación; funcionarios públicos y sus empresas; condenados por delito doloso (por el doble de la condena); procesados por delitos contra la propiedad, la Administración o la fe pública; deudores tributarios o previsionales; empleadores en el REPSAL',
        },
        {
          label: 'Presentación',
          detail: 'sólo por COMPR.AR, confirmada por el administrador legitimado antes de la apertura; papel o correo electrónico no valen',
        },
        {
          label: 'Requisitos',
          detail:
            'idioma nacional; sin condicionamientos; garantía de mantenimiento; muestras si las pide el pliego; declaraciones juradas de intereses, de habilidad y elegibilidad, y de emplear al menos un 4% de personas con discapacidad',
        },
        { label: 'Moneda', detail: 'en principio nacional; si es extranjera se compara al tipo vendedor del BNA del día de apertura' },
        { label: 'Efecto de ofertar', detail: 'acepta todas las reglas del procedimiento; no puede alegar fallas de COMPR.AR' },
        {
          label: 'Mantenimiento',
          detail:
            '60 días corridos desde la apertura, renovables automáticamente (tope 6 meses); para no renovar, avisar 10 días antes; retirarla fuera de término: pierde la garantía',
        },
      ],
    },
    {
      title: 'Desestimación subsanable y no subsanable + inelegibilidad',
      rootLabel: 'Desestimación',
      branches: [
        {
          label: 'No subsanable (art. 66 Dto. 1030/16)',
          detail: 'lista cerrada; el pliego no puede agregar otras',
          children: [
            { label: 'Información', detail: 'documentación falsa o adulterada' },
            { label: 'Oferente', detail: 'no habilitado (art. 28) o inelegible (art. 68)' },
            { label: 'Contenido', detail: 'condicionamientos; cláusulas contrarias a las normas; errores u omisiones esenciales' },
            { label: 'Precio', detail: 'vil o no serio; tachaduras o enmiendas sin salvar en partes esenciales' },
            { label: 'Garantía y muestras', detail: 'falta la garantía de mantenimiento; muestras fuera de plazo' },
            { label: 'Corrupción', detail: 'conductas del art. 10 Dto. 1023/01' },
          ],
        },
        {
          label: 'Subsanable',
          detail: 'errores formales que no alteran la oferta',
          children: [
            { label: 'Qué se subsana', detail: 'datos históricos que constan en bases públicas, o cuestiones que no afectan la igualdad' },
            { label: 'Cómo', detail: 'la comisión intima a corregir en al menos 3 días' },
            { label: 'Límite', detail: 'no sirve para cambiar o mejorar la oferta' },
            { label: 'Por qué', detail: 'concurrencia: tener la mayor cantidad posible de ofertas válidas' },
          ],
        },
        {
          label: 'Inelegibilidad (art. 68)',
          detail:
            'continuadora de una empresa inhabilitada; ofertas concertadas (cónyuges, parientes); simulación de competencia; sanción por dumping o competencia desleal en los 3 años previos; incumplimientos anteriores; soborno transnacional',
        },
      ],
    },
    {
      title: 'Circunstancias accidentales durante la ejecución',
      rootLabel: 'Durante la ejecución',
      branches: [
        { label: 'Extensión del plazo', detail: 'por causas justificadas, pedida antes del vencimiento; corresponde multa' },
        { label: 'Caso fortuito o fuerza mayor', detail: 'sin penalidades; documentado, aceptado y comunicado dentro de 10 días' },
        {
          label: 'Revocación o modificación',
          detail: 'por oportunidad, mérito o conveniencia: sólo se indemniza el daño emergente, no el lucro cesante',
        },
        { label: 'Rescisión de común acuerdo', detail: 'cambió el interés público y el proveedor no quiere seguir; sin indemnización' },
        {
          label: 'Rescisión por culpa del proveedor',
          detail: 'desiste, no entrega tras la intimación o no integra la garantía; se adjudica al siguiente en el orden de mérito',
        },
        {
          label: 'Opciones de la Administración',
          detail:
            'aumentar o disminuir hasta un 20% unilateralmente y hasta un 35% con conformidad, a los mismos precios unitarios; prorrogar una vez por un plazo igual o menor (plurianuales, hasta 1 año)',
        },
        { label: 'Cesión o subcontratación', detail: 'prohibida sin autorización fundada' },
        {
          label: 'Renegociación',
          detail: 'en suministros o servicios de cumplimiento sucesivo, cuando hechos externos y sobrevinientes rompen el equilibrio del contrato',
        },
      ],
    },
  ],
  comparisonTables: [
    {
      title: 'Garantías',
      headers: ['Garantía', 'Monto', 'Cuándo'],
      rows: [
        ['De mantenimiento de oferta', '5%', 'Con la oferta'],
        ['De cumplimiento del contrato', '10%', 'Dentro de los 5 días de notificada la orden de compra'],
        ['Contragarantía', 'Lo que se reciba como adelanto', 'Al recibir el adelanto'],
        ['De impugnación del dictamen de evaluación', '3%', 'Al impugnar'],
        ['De impugnación de la preselección', 'Lo que fije el pliego', 'Al impugnar'],
        ['Excepciones', 'Montos hasta 1.300 M, publicaciones periódicas, avisos, obra intelectual personal, oferentes estatales…', '—'],
      ],
    },
    {
      title: 'Penalidades y sanciones',
      headers: ['Aspecto', 'Penalidades', 'Sanciones'],
      rows: [
        ['Quién las aplica', 'El organismo contratante, dentro del contrato', 'La ONC (órgano rector)'],
        [
          'Cuáles',
          'Pérdida de la garantía de mantenimiento o de cumplimiento; multa por mora (0,05% por día hábil); multa por ceder sin autorización; rescisión por culpa',
          'Apercibimiento, suspensión, inhabilitación',
        ],
        [
          'Efecto',
          'Patrimonial: se descuentan de facturas, se depositan en 10 días o se ejecuta la garantía',
          'No puede recibir nuevas adjudicaciones mientras dure la sanción',
        ],
        ['Prescripción', '2 años', '2 años desde que el acto queda firme'],
        ['Además', 'Resarcimiento integral de los daños', '—'],
      ],
    },
    {
      title: 'Números para memorizar: plazos, porcentajes y montos de U5',
      headers: ['Concepto', 'Valor'],
      rows: [
        ['Publicación de la convocatoria en el Boletín Oficial', '2 días'],
        ['Antelación mínima a la apertura', '20 días corridos en papel · 7 días corridos en formato digital'],
        ['Licitaciones internacionales', '40 días corridos de antelación'],
        ['Invitaciones a proveedores del rubro', 'Al menos 5 (COMPR.AR las envía automáticamente)'],
        ['Cómputo de plazos', 'Días hábiles administrativos, salvo que digan «corridos»'],
        ['Verificación del oferente en SIPRO', '2 días hábiles después de la apertura'],
        ['Comisión evaluadora', '3 titulares + 3 suplentes · quórum 3 · mayoría absoluta'],
        ['Dictamen de evaluación', '5 días · no es vinculante'],
        ['Comunicación del dictamen', '2 días'],
        ['Impugnación del dictamen', '3 días · garantía del 3%'],
        ['Plazo mínimo para subsanar', '3 días'],
        ['Mantenimiento de oferta', '60 días corridos, renovación automática, tope 6 meses · aviso de no renovar: 10 días antes'],
        ['Mantenimiento tras la adjudicación', '10 días hábiles más'],
        ['Notificación de la adjudicación', '3 días'],
        ['Intervención previa de la ONC en la adjudicación', 'Montos de más de 3.000 M'],
        ['Notificación de la orden de compra', 'Dentro de los 10 días'],
        ['Firma del contrato', '3 días para suscribirlo'],
        ['Garantía de cumplimiento', '10% · integrar en 5 días'],
        ['Conformidad de la recepción', '10 días'],
        ['Pago', '30 días corridos'],
        ['Comunicar caso fortuito o fuerza mayor', '10 días desde el hecho'],
        ['Aumentos o disminuciones', '20% unilateral · hasta 35% con conformidad'],
        ['Multa por mora', '0,05% de lo entregado fuera de término, por día hábil'],
        ['Depositar una penalidad sin facturas al cobro', '10 días'],
        ['Prescripción de penalidades y sanciones', '2 años'],
        ['Sanción previa que vuelve inelegible', 'Dictada en los 3 años anteriores'],
        ['Personal con discapacidad (declaración jurada)', 'Al menos el 4%'],
      ],
    },
  ],
  classNotes: [
    'Los fondos del Estado se llaman tesoro o erario. El presupuesto prevé gastos para fines determinados: no se puede gastar en cualquier fin. Por eso tiene que haber transparencia.',
    'Administración centralizada: las decisiones en órganos del Ejecutivo sin personalidad propia (ministerios, Fuerzas Armadas). Descentralizada: entes con personalidad y patrimonio propios (entes autárquicos).',
    'Entidad autárquica: tiene personalidad jurídica propia, patrimonio y capacidad para administrarse (Vialidad Nacional). El Ejército no lo es: es parte del Estado y no podría ir a juicio por sí solo.',
    'Principios explicados en clase: razonabilidad, el medio se adecua al fin; eficiencia, la menor cantidad de recursos para el objetivo; concurrencia, no limitar la oferta sin justificar (se puede pedir una marca sólo si está justificado); transparencia, especificaciones publicadas y ofertas consultables en el expediente; publicidad (Boletín Oficial) y difusión (sitio de la ONC); responsabilidad de los funcionarios; igualdad de trato.',
    'La solicitud la hace una unidad (en el Ejército, por ejemplo, un batallón) a través de COMPR.AR. Las especificaciones deben servir a la misión de la unidad que pide.',
    'Plazos de la licitación pública: se publica en el Boletín Oficial 2 días y, desde el día hábil siguiente, se cuentan 7 días corridos hasta la apertura. Ojo: los días corridos sí incluyen fines de semana; los hábiles son los que los excluyen.',
    'La oferta hasta la apertura es del oferente; después de la apertura es del Estado. Retirarla genera responsabilidad precontractual: se cobra la póliza de mantenimiento.',
    'Los oferentes deben estar inscriptos en SIPRO, para asegurar seriedad y capacidad de cumplir. El contrato queda configurado con la notificación de la orden de compra.',
    'Caso fortuito: hecho de la naturaleza (una inundación). Fuerza mayor: hecho del hombre o de la autoridad (una huelga, una prohibición de importar). El CCyCN los equipara.',
  ],
  conceptMap: {
    caption: 'El contrato administrativo es un contrato (U4) con el Estado como parte. La normativa fija los principios; los principios explican cada etapa del procedimiento.',
    rootLabel: 'Contrato administrativo',
    rootDetail: 'acuerdo entre el Estado y un particular para un fin público, con cláusulas exorbitantes',
    rootRelation: 'se organiza en',
    branches: [
      {
        relation: 'integrada por',
        label: 'Normativa',
        children: [
          { label: 'Ley 24.156', detail: 'administración financiera: sin crédito no hay compromiso' },
          { label: 'Dto. 1023/01', detail: 'régimen de contrataciones de la APN' },
          { label: 'Dto. 1030/16', detail: 'reglamento del régimen' },
          { label: 'Disp. ONC 62/2024', detail: 'pliego único; trámite por COMPR.AR' },
        ],
      },
      {
        relation: 'exige',
        label: 'Principios',
        detail: 'art. 3 Dto. 1023/01',
        children: [
          { label: 'Concurrencia y competencia' },
          { label: 'Transparencia y publicidad' },
          { label: 'Igualdad de trato' },
          { label: 'Eficiencia y razonabilidad' },
        ],
      },
      {
        relation: 'puede ser',
        label: 'Procedimientos de selección',
        children: [
          { label: 'Licitación o concurso público', detail: 'regla general' },
          { label: 'Licitación privada', detail: 'invitación a proveedores' },
          { label: 'Contratación directa', detail: 'compulsa abreviada o adjudicación simple' },
        ],
      },
      {
        relation: 'avanza por',
        label: 'Etapas',
        children: [
          { label: 'Preparatoria', detail: 'solicitud, crédito, pliego, dictamen jurídico' },
          { label: 'Selección', detail: 'convocatoria, ofertas, apertura, evaluación' },
          { label: 'Adjudicación', detail: 'acto administrativo y orden de compra' },
          { label: 'Ejecución', detail: 'recepción, pago, penalidades' },
        ],
      },
    ],
  },
  procurementTimeline: [
    {
      name: 'Preparatoria',
      steps: [
        {
          title: 'Solicitud de contratación',
          detail: 'La unidad requirente pide por COMPR.AR: cantidades, especificaciones con número de catálogo, calidad y sustentabilidad, prioridad y costo estimado. Parte del Plan Anual de Contrataciones.',
        },
        {
          title: 'Afectación presupuestaria',
          detail: 'Registro preventivo del crédito: no se puede comprometer un gasto sin crédito disponible (art. 33 Ley 24.156).',
        },
        {
          title: 'Elección del procedimiento',
          detail: 'Licitación, concurso, subasta o contratación directa, según monto y circunstancias.',
        },
        {
          title: 'Pliego de Bases y Condiciones Particulares',
          detail: 'Reglas de esa contratación, dentro del Pliego Único (PUBCG).',
        },
        {
          title: 'Dictamen jurídico previo',
          detail: 'El servicio jurídico revisa el proyecto de acto. Es obligatorio antes de dictar actos que afecten derechos: sin él, el acto está viciado (art. 7 inc. d Ley 19.549).',
          badge: 'obligatorio',
        },
        {
          title: 'Acto de autorización',
          detail: 'Autoriza la convocatoria, aprueba el pliego y designa la comisión evaluadora.',
        },
      ],
    },
    {
      name: 'Selección',
      steps: [
        {
          title: 'Convocatoria',
          detail: 'Publicidad en el Boletín Oficial y difusión en el sitio de la ONC y COMPR.AR; invitaciones al rubro.',
          badge: '2 días BO · 20/7 días corridos de antelación',
        },
        { title: 'Presentación de ofertas', detail: 'Sólo por COMPR.AR, con garantía de mantenimiento.', badge: '5%' },
        {
          title: 'Apertura',
          detail: 'Acto público electrónico; el acta se genera sola. Después se verifica a cada oferente en SIPRO.',
          badge: 'SIPRO: 2 días',
        },
        {
          title: 'Evaluación',
          detail: 'La comisión arma el cuadro comparativo, intima subsanaciones y separa ofertas admisibles e inadmisibles.',
          badge: 'subsanar: 3 días',
        },
        {
          title: 'Dictamen de evaluación',
          detail: 'Orden de mérito por renglón. No es vinculante y puede impugnarse.',
          badge: '5 días · comunicar 2 · impugnar 3',
        },
      ],
    },
    {
      name: 'Adjudicación',
      steps: [
        {
          title: 'Proyecto de adjudicación + dictamen jurídico',
          detail: 'Segunda intervención obligatoria del servicio jurídico.',
          badge: 'obligatorio',
        },
        {
          title: 'Acto de adjudicación',
          detail: 'Lo dicta la autoridad competente según el monto; resuelve las impugnaciones.',
          badge: 'notificar en 3 días',
        },
        {
          title: 'Perfeccionamiento',
          detail: 'Notificación de la orden de compra o firma del contrato. Si la orden no llega a tiempo por causas ajenas al adjudicatario, puede desistir sin penalidad.',
          badge: 'OC: 10 días · firma: 3 días',
        },
      ],
    },
    {
      name: 'Ejecución',
      steps: [
        { title: 'Garantía de cumplimiento', detail: 'La integra el adjudicatario.', badge: '10% en 5 días' },
        {
          title: 'Entrega y recepción',
          detail: 'Recepción provisoria; la comisión de recepción verifica y da la conformidad.',
          badge: '10 días',
        },
        { title: 'Facturación y pago', detail: 'La factura se presenta después de la conformidad.', badge: '30 días corridos' },
        {
          title: 'Extinción',
          detail: 'Cumplimiento o rescisión; penalidades y sanciones si hubo incumplimiento.',
          badge: 'prescripción: 2 años',
        },
      ],
    },
  ],
  solvedExamples: [
    {
      title: 'Subsanable o no',
      situation: 'Oferente A no presentó la garantía de mantenimiento. Oferente B no adjuntó una constancia de AFIP que figura en bases públicas. Oferente C tachó el precio sin salvarlo.',
      solution: 'A y C: desestimación no subsanable. B: subsanable; la comisión lo intima a completar en al menos 3 días.',
    },
    {
      title: 'Ofertas concertadas',
      situation: 'Dos empresas cuyos titulares son cónyuges se presentan en la misma licitación.',
      solution: 'Se presume concertación de posturas: ambas son inelegibles, salvo prueba en contrario (art. 68).',
    },
    {
      title: 'Fuerza mayor',
      situation: 'Una inundación corta la ruta y el proveedor no puede entregar a tiempo.',
      solution: 'Si lo documenta y comunica dentro de los 10 días y la Administración lo acepta, no se aplican penalidades. Caso fortuito: hecho natural; fuerza mayor: hecho del hombre o de la autoridad (huelga, prohibición de importar). El CCyCN los equipara.',
    },
    {
      title: 'Multa por mora',
      situation: 'Se entregan $10.000.000 en bienes con 6 días hábiles de atraso.',
      solution: '0,05% × 6 días = 0,3% → multa de $30.000, que se descuenta de las facturas al cobro.',
    },
    {
      title: 'Ius variandi',
      situation: 'La Administración necesita un 20% más de las notebooks contratadas. Después quiere un 30% en total.',
      solution: 'El 20% puede imponerlo, al mismo precio unitario. Para llegar al 30% necesita la conformidad del proveedor (tope 35%).',
    },
    {
      title: 'Penalidad y sanción a la vez',
      situation: 'Un oferente retira su oferta en medio del plazo de mantenimiento.',
      solution: 'Penalidad: pierde la garantía de mantenimiento. Sanción: la ONC puede suspenderlo. Es un caso de responsabilidad precontractual del oferente.',
    },
  ],
};

const { mc, tf, cs, os, dc } = createUnitQuestionFactory('U5');

export const questionsU5: readonly Question[] = [
  mc({
    id: 'u5-mc-01',
    topic: 'Concepto de contrato administrativo',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Qué distingue al contrato administrativo del contrato entre particulares?',
    answer: 'Una parte es estatal, persigue un fin público y hay desigualdad jurídica',
    distractors: [
      'Las partes negocian en pie de igualdad y con plena libertad contractual',
      'Sólo puede celebrarse en forma verbal y sin ningún procedimiento previo',
      'Lo regula exclusivamente el CCyCN, igual que cualquier compraventa',
    ],
    at: 1,
    explanation:
      'Es un acto bilateral entre un particular y un órgano estatal, con desigualdad de partes y régimen exorbitante para proteger el interés público. Además es formal: forma escrita y procedimiento legal.',
    legalRef: 'Contratos Administrativos — Parte General; Dto. 1023/01',
  }),
  mc({
    id: 'u5-mc-02',
    topic: 'Ius variandi',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Hasta qué porcentaje puede la Administración aumentar o disminuir unilateralmente el contrato?',
    answer: 'Hasta un 20%, a los mismos precios unitarios',
    distractors: [
      'Hasta un 35%, sin la conformidad del proveedor',
      'Hasta un 50%, renegociando los precios unitarios',
      'Hasta un 10%, sólo si el proveedor lo solicita',
    ],
    at: 3,
    explanation:
      'El ius variandi permite aumentar o disminuir hasta un 20% en forma unilateral, en las condiciones y precios pactados. Hasta el 35% se requiere la conformidad del cocontratante.',
    legalRef: 'Art. 12 Dto. 1023/01; Dto. 1030/16 — opciones de la Administración (20% / 35%)',
  }),
  mc({
    id: 'u5-mc-03',
    topic: 'Rescisión por oportunidad',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Si la Administración revoca el contrato por razones de oportunidad, mérito o conveniencia, ¿qué se indemniza?',
    answer: 'Sólo el daño emergente, no el lucro cesante',
    distractors: [
      'El daño emergente y todo el lucro cesante',
      'Nada: la revocación nunca se indemniza',
      'Sólo el lucro cesante, no el daño emergente',
    ],
    at: 0,
    explanation:
      'La revocación, modificación o sustitución por oportunidad, mérito o conveniencia no genera derecho a indemnización por lucro cesante: sólo se reconoce el daño emergente debidamente acreditado.',
    legalRef: 'Art. 12 Dto. 1023/01 — rescisión por razones de interés público',
  }),
  mc({
    id: 'u5-mc-04',
    topic: 'Normativa',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Qué norma es el régimen general de contrataciones de la Administración Pública Nacional?',
    answer: 'El Decreto Delegado 1023/01',
    distractors: [
      'La Ley General de Sociedades 19.550',
      'La Ley de Contrato de Trabajo 20.744',
      'La Ley de Defensa del Consumidor',
    ],
    at: 2,
    explanation:
      'El Dto. Delegado 1023/01 es el régimen de contrataciones de la Administración Nacional; lo reglamenta el Dto. 1030/16 y la ONC dicta las disposiciones complementarias (como el Pliego Único de Bases y Condiciones Generales).',
    legalRef: 'Dto. 1023/01; Dto. 1030/16',
  }),
  mc({
    id: 'u5-mc-05',
    topic: 'Principios de la contratación',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Qué principio se vulnera si el pliego exige una marca determinada sin justificarlo?',
    answer: 'Promoción de la concurrencia',
    distractors: ['Responsabilidad de los agentes', 'Razonabilidad del proyecto', 'Publicidad y difusión'],
    at: 1,
    explanation:
      'La concurrencia obliga a no limitar la oferta sin justificación: se puede pedir una marca sólo si está fundado. El objetivo es que se presente la mayor cantidad posible de oferentes.',
    legalRef: 'Art. 3 Dto. 1023/01',
  }),
  mc({
    id: 'u5-mc-06',
    topic: 'Licitación y concurso',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Cuándo corresponde un concurso público en lugar de una licitación pública?',
    answer: 'Cuando el criterio de selección es técnico, científico o artístico',
    distractors: [
      'Cuando el criterio de selección es primordialmente el precio',
      'Cuando sólo un proveedor tiene la exclusividad del bien',
      'Cuando se trata de vender bienes al mejor postor',
    ],
    at: 0,
    explanation:
      'La licitación se usa cuando el criterio recae primordialmente en factores económicos; el concurso, cuando recae en factores no económicos (capacidad técnico-científica, artística). Vender al mejor postor es la subasta.',
    legalRef: 'Arts. 24 y 25 Dto. 1023/01',
  }),
  mc({
    id: 'u5-mc-07',
    topic: 'Contratación directa',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Qué distingue a la adjudicación simple de la compulsa abreviada?',
    answer: 'Sólo se puede contratar con un proveedor determinado (ej. exclusividad)',
    distractors: [
      'Se invita a varios proveedores porque hay más de un oferente posible',
      'Es una licitación abierta a cualquier interesado de todo el país',
      'Se usa para vender bienes del Estado al mejor postor en un remate',
    ],
    at: 3,
    explanation:
      'Ambas son contratación directa. En la compulsa abreviada hay más de un posible proveedor y se invita a varios (monto, urgencia, licitación desierta o fracasada). En la adjudicación simple sólo uno puede cumplir (exclusividad, especialidad, otro organismo estatal).',
    legalRef: 'Art. 25 inc. d Dto. 1023/01; Dto. 1030/16 — contratación directa',
  }),
  mc({
    id: 'u5-mc-08',
    topic: 'Garantías',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Qué porcentaje es la garantía de mantenimiento de oferta?',
    answer: '5% del monto de la oferta',
    distractors: ['10% del monto de la oferta', '3% del monto de la oferta', '35% del monto de la oferta'],
    at: 2,
    explanation:
      'La garantía de mantenimiento de oferta es del 5% y se presenta con la oferta. La de cumplimiento es del 10% (en 5 días desde la orden de compra) y la de impugnación del dictamen de evaluación, del 3%.',
    legalRef: 'Dto. 1030/16 — clases de garantías (tabla de garantías U5)',
  }),
  mc({
    id: 'u5-mc-09',
    topic: 'Dictamen de evaluación',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Qué carácter tiene el dictamen de la Comisión Evaluadora?',
    answer: 'No es vinculante y puede impugnarse en 3 días',
    distractors: [
      'Es vinculante y no admite ninguna impugnación',
      'Reemplaza al acto administrativo de adjudicación',
      'Lo emite la ONC sólo para los montos menores',
    ],
    at: 1,
    explanation:
      'La comisión (3 titulares + 3 suplentes) arma el orden de mérito en 5 días. Su dictamen no es vinculante: la autoridad puede apartarse fundadamente. Se comunica en 2 días y se impugna en 3, con garantía del 3%.',
    legalRef: 'Dto. 1030/16 — dictamen de evaluación e impugnación',
  }),
  mc({
    id: 'u5-mc-10',
    topic: 'Perfeccionamiento',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Cuándo se perfecciona el contrato administrativo de suministro?',
    answer: 'Con la notificación de la orden de compra o la firma del contrato',
    distractors: [
      'Con el acto público de apertura de las ofertas presentadas',
      'Con la publicación del llamado en el Boletín Oficial',
      'Con la emisión del dictamen de la comisión evaluadora',
    ],
    at: 3,
    explanation:
      'El contrato queda configurado con la notificación de la orden de compra (dentro de los 10 días) o con la firma del contrato (3 días para suscribirlo). Antes de eso la Administración puede dejar sin efecto el procedimiento.',
    legalRef: 'Art. 20 Dto. 1023/01; Dto. 1030/16 — perfeccionamiento del contrato',
  }),
  mc({
    id: 'u5-mc-11',
    topic: 'Penalidades y sanciones',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Cuál de estas consecuencias es una sanción y no una penalidad?',
    answer: 'La suspensión que aplica la ONC',
    distractors: [
      'La multa por mora del 0,05% diario',
      'La pérdida de la garantía de cumplimiento',
      'La rescisión por culpa del proveedor',
    ],
    at: 0,
    explanation:
      'Penalidades (las aplica el organismo dentro del contrato): pérdida de garantías, multa por mora, rescisión por culpa. Sanciones (las aplica la ONC): apercibimiento, suspensión e inhabilitación, que impiden nuevas adjudicaciones.',
    legalRef: 'Art. 29 Dto. 1023/01 — penalidades y sanciones',
  }),
  mc({
    id: 'u5-mc-12',
    topic: 'Garantía de cumplimiento',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Cuál es la garantía de cumplimiento del contrato y cuándo se integra?',
    answer: '10%, dentro de los 5 días de notificada la orden de compra',
    distractors: [
      '5%, junto con la presentación de la oferta electrónica',
      '3%, al impugnar el dictamen de la comisión evaluadora',
      '20%, en el momento de la recepción definitiva',
    ],
    at: 2,
    explanation:
      'El adjudicatario integra la garantía de cumplimiento del 10% del monto adjudicado dentro de los 5 días de notificada la orden de compra. Si no la integra puede rescindirse por su culpa.',
    legalRef: 'Dto. 1030/16 — garantía de cumplimiento del contrato',
  }),
  mc({
    id: 'u5-mc-13',
    topic: 'Dictamen jurídico previo',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Qué consecuencia tiene omitir el dictamen jurídico previo obligatorio?',
    answer: 'El acto queda viciado en un requisito esencial',
    distractors: [
      'Ninguna, porque es sólo una opinión de cortesía',
      'Se reemplaza con el dictamen de la comisión',
      'El trámite pasa a ser una contratación directa',
    ],
    at: 1,
    explanation:
      'El dictamen del servicio jurídico permanente es requisito esencial del acto administrativo cuando puede afectar derechos subjetivos. Se exige antes de autorizar la convocatoria y antes de adjudicar; sin él el acto está viciado.',
    legalRef: 'Art. 7 inc. d Ley 19.549',
  }),
  tf({
    id: 'u5-tf-01',
    topic: 'Mantenimiento de oferta',
    difficulty: 2,
    firstMidterm: true,
    statement: 'Si el oferente retira su oferta después de la apertura y dentro del plazo de mantenimiento, pierde la garantía.',
    isTrue: true,
    justification: 'Desde la apertura la oferta «es del Estado»: retirarla genera responsabilidad precontractual.',
    wrongJustifications: [
      'Con la apertura de ofertas el contrato ya quedó perfeccionado.',
      'El oferente queda inhabilitado de pleno derecho sin intervención de la ONC.',
    ],
    at: 0,
    explanation:
      'Hasta la apertura la oferta es del oferente; después debe mantenerse 60 días corridos (renovables). Si la retira en ese plazo se ejecuta la garantía de mantenimiento; además la ONC puede sancionarlo.',
    legalRef: 'Dto. 1030/16 — mantenimiento de la oferta; notas de clase U5',
  }),
  tf({
    id: 'u5-tf-02',
    topic: 'Desestimación de ofertas',
    difficulty: 2,
    firstMidterm: true,
    statement: 'La falta de la garantía de mantenimiento de oferta es un defecto subsanable.',
    isTrue: false,
    justification: 'Es causal de desestimación no subsanable del art. 66 Dto. 1030/16.',
    wrongJustifications: [
      'Es subsanable porque el principio de concurrencia prevalece siempre.',
      'Es subsanable si el oferente está inscripto en SIPRO al evaluar.',
    ],
    at: 1,
    explanation:
      'Son no subsanables, entre otras: falta de garantía, falta de firma, condicionamientos, precio vil o no serio, tachaduras sin salvar en partes esenciales, oferentes no habilitados o inelegibles. Lo subsanable no puede alterar la oferta.',
    legalRef: 'Art. 66 Dto. 1030/16',
  }),
  tf({
    id: 'u5-tf-03',
    topic: 'Revocación del procedimiento',
    difficulty: 3,
    firstMidterm: true,
    statement: 'La Administración puede dejar sin efecto una licitación antes del perfeccionamiento sin indemnizar a los oferentes.',
    isTrue: true,
    justification: 'El art. 20 Dto. 1023/01 lo permite mientras el contrato no se haya perfeccionado.',
    wrongJustifications: [
      'Los oferentes renuncian a todo reclamo por el solo hecho de ofertar.',
      'La licitación es un contrato gratuito y no genera derechos a nadie.',
    ],
    at: 2,
    explanation:
      'Las jurisdicciones pueden dejar sin efecto el procedimiento en cualquier momento anterior al perfeccionamiento del contrato, sin lugar a indemnización a favor de los interesados u oferentes.',
    legalRef: 'Art. 20 Dto. 1023/01',
  }),
  tf({
    id: 'u5-tf-04',
    topic: 'Penalidades y sanciones',
    difficulty: 2,
    firstMidterm: true,
    statement: 'La multa por mora y la inhabilitación son penalidades que aplica el organismo contratante.',
    isTrue: false,
    justification: 'La multa es penalidad del organismo; la inhabilitación es sanción de la ONC.',
    wrongJustifications: [
      'Ambas son sanciones que sólo puede imponer un juez penal.',
      'Ambas son penalidades que el SIPRO aplica de oficio.',
    ],
    at: 0,
    explanation:
      'El organismo aplica penalidades patrimoniales dentro del contrato (multa por mora del 0,05% por día hábil, pérdida de garantías). La ONC aplica sanciones registrales: apercibimiento, suspensión e inhabilitación.',
    legalRef: 'Art. 29 Dto. 1023/01 — penalidades y sanciones',
  }),
  tf({
    id: 'u5-tf-05',
    topic: 'Caso fortuito y fuerza mayor',
    difficulty: 2,
    firstMidterm: true,
    statement: 'El caso fortuito o la fuerza mayor documentados y comunicados en 10 días eximen de penalidades.',
    isTrue: true,
    justification: 'Si la Administración acepta el hecho, no corresponde aplicar penalidades al proveedor.',
    wrongJustifications: [
      'Cualquier atraso del proveedor se considera siempre justificado.',
      'El caso fortuito convierte el suministro en un contrato de obra pública.',
    ],
    at: 1,
    explanation:
      'Caso fortuito (hecho natural) y fuerza mayor (hecho del hombre o de la autoridad) liberan de penalidades si se documentan y comunican dentro de los 10 días de producidos y la Administración los acepta.',
    legalRef: 'Dto. 1030/16 — caso fortuito o fuerza mayor; tabla de números U5',
  }),
  tf({
    id: 'u5-tf-06',
    topic: 'Causales no subsanables',
    difficulty: 3,
    firstMidterm: true,
    statement: 'Los pliegos particulares pueden agregar nuevas causales de desestimación no subsanables.',
    isTrue: false,
    justification: 'El art. 66 Dto. 1030/16 fija una lista cerrada que los pliegos no pueden ampliar.',
    wrongJustifications: [
      'El pliego particular es la norma de mayor jerarquía del procedimiento.',
      'Las causales nuevas valen si se publican en el Boletín Oficial.',
    ],
    at: 2,
    explanation:
      'La lista de causales no subsanables es cerrada: los pliegos no pueden prever otras. Así se protege la concurrencia y se respeta la jerarquía normativa (el pliego está debajo del reglamento).',
    legalRef: 'Art. 66 Dto. 1030/16',
  }),
  cs({
    id: 'u5-cs-01',
    topic: 'Subsanable o no subsanable',
    difficulty: 2,
    firstMidterm: true,
    role: 'Integrante de la comisión evaluadora',
    scenario:
      'Oferente A no presentó la garantía de mantenimiento. Oferente B no adjuntó una constancia fiscal que figura en bases públicas. Oferente C tachó el precio sin salvarlo.',
    prompt: '¿Qué oferta puede subsanarse?',
    answer: 'Sólo la de B: se la intima a completar en al menos 3 días',
    distractors: [
      'Sólo la de A: puede integrar la garantía tras la apertura',
      'Las de A y C: son errores formales que no alteran la oferta',
      'Ninguna: toda omisión es causal de desestimación automática',
    ],
    at: 3,
    explanation:
      'A y C son desestimación no subsanable (falta de garantía; tachaduras sin salvar en el precio). B es subsanable: un dato histórico que consta en bases públicas. Se subsana para no perder ofertas válidas (concurrencia), sin alterar la oferta.',
    legalRef: 'Art. 66 Dto. 1030/16 y causales subsanables',
  }),
  cs({
    id: 'u5-cs-02',
    topic: 'Ius variandi',
    difficulty: 2,
    firstMidterm: true,
    role: 'Jefe de la unidad operativa de contrataciones',
    scenario:
      'Se adjudicó la compra de notebooks para una escuela. La Administración necesita primero un 20% más y luego quiere llegar a un 30% más en total.',
    prompt: '¿Qué puede hacer la Administración?',
    answer: 'Imponer el 20%; para llegar al 30% necesita la conformidad del proveedor',
    distractors: [
      'Imponer el 30% sin consulta, porque el tope unilateral es del 35%',
      'Nada: todo aumento exige un nuevo procedimiento de selección',
      'Imponer el aumento, pero pagando un precio unitario más alto',
    ],
    at: 0,
    explanation:
      'El aumento unilateral llega al 20% a los mismos precios unitarios; entre el 20% y el 35% hace falta la conformidad del cocontratante. Por encima del 35% ya no es una ampliación admitida.',
    legalRef: 'Art. 12 Dto. 1023/01; Dto. 1030/16 — opciones de la Administración (20% / 35%)',
  }),
  cs({
    id: 'u5-cs-03',
    topic: 'Multa por mora',
    difficulty: 3,
    firstMidterm: true,
    role: 'Responsable de la comisión de recepción',
    scenario: 'El proveedor entrega bienes por $10.000.000 con 6 días hábiles de atraso, sin invocar caso fortuito ni fuerza mayor.',
    prompt: '¿Qué multa por mora corresponde?',
    answer: '$30.000 (0,05% × 6 días), descontados de sus facturas',
    distractors: [
      '$300.000 (0,5% × 6 días), descontados de sus facturas',
      '$60.000 (0,1% × 6 días), pagados directamente a la ONC',
      'Ninguna: el atraso menor a 10 días no se penaliza nunca',
    ],
    at: 1,
    explanation:
      'La multa por mora es del 0,05% del valor de lo entregado fuera de término por cada día hábil de atraso: 0,05% × 6 = 0,3% de $10.000.000 = $30.000. Es una penalidad y se descuenta de las facturas al cobro.',
    legalRef: 'Art. 29 Dto. 1023/01; números para memorizar U5 (multa por mora)',
  }),
  cs({
    id: 'u5-cs-04',
    topic: 'Inelegibilidad',
    difficulty: 3,
    firstMidterm: true,
    role: 'Asesor jurídico del organismo',
    scenario: 'En la misma licitación se presentan dos empresas cuyos titulares son cónyuges entre sí, con precios casi idénticos.',
    prompt: '¿Cómo deben tratarse esas ofertas?',
    answer: 'Ambas son inelegibles: se presume concertación salvo prueba en contrario',
    distractors: [
      'Son válidas: el parentesco no afecta la concurrencia ni la igualdad',
      'Sólo se desestima la de mayor precio entre las dos presentadas',
      'Se subsanan si cada una integra su propia garantía de mantenimiento',
    ],
    at: 2,
    explanation:
      'El art. 68 Dto. 1030/16 presume la concertación de posturas cuando hay vínculos como el matrimonio entre los titulares: ambas son inelegibles salvo prueba en contrario. Es causal de desestimación no subsanable.',
    legalRef: 'Arts. 66 y 68 Dto. 1030/16',
  }),
  os({
    id: 'u5-os-01',
    topic: 'Etapa preparatoria',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Ordená los pasos de la etapa preparatoria de una licitación pública.',
    sequenceLabel: 'Primer paso → último paso',
    items: [
      'Solicitud de contratación de la unidad requirente',
      'Afectación presupuestaria preventiva',
      'Pliego de Bases y Condiciones Particulares',
      'Dictamen jurídico previo',
      'Acto de autorización de la convocatoria',
    ],
    explanation:
      'La unidad requirente pide por COMPR.AR; se registra preventivamente el crédito (no hay gasto sin crédito); se elige el procedimiento y se elabora el pliego; interviene el servicio jurídico y recién entonces se autoriza la convocatoria y se aprueba el pliego.',
    legalRef: 'Art. 33 Ley 24.156; art. 7 inc. d Ley 19.549; Dto. 1030/16',
  }),
  os({
    id: 'u5-os-02',
    topic: 'Selección y adjudicación',
    difficulty: 3,
    firstMidterm: true,
    prompt: 'Ordená las etapas desde la convocatoria hasta el perfeccionamiento del contrato.',
    sequenceLabel: 'Primera etapa → última etapa',
    items: [
      'Publicación en el Boletín Oficial y difusión',
      'Presentación de ofertas con garantía del 5%',
      'Acto de apertura de ofertas',
      'Dictamen de evaluación de la comisión',
      'Plazo de impugnación del dictamen',
      'Acto administrativo de adjudicación',
      'Notificación de la orden de compra',
    ],
    explanation:
      'Se publica 2 días en el BO y se difunde; se presentan ofertas por COMPR.AR con garantía; se abren en acto público; la comisión emite su dictamen (5 días), que se impugna en 3 días; previo dictamen jurídico se adjudica, y la orden de compra notificada perfecciona el contrato.',
    legalRef: 'Dto. 1030/16 — etapas del procedimiento',
  }),
  os({
    id: 'u5-os-03',
    topic: 'Ejecución del contrato',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Ordená los pasos de la ejecución del contrato después de la orden de compra.',
    sequenceLabel: 'Primer paso → último paso',
    items: [
      'Integración de la garantía de cumplimiento del 10%',
      'Entrega de los bienes por el proveedor',
      'Conformidad de la comisión de recepción',
      'Presentación de la factura',
      'Pago dentro de los 30 días corridos',
    ],
    explanation:
      'El adjudicatario integra la garantía de cumplimiento (10% en 5 días), entrega, la comisión de recepción da la conformidad (10 días), recién entonces se presenta la factura y se paga a 30 días corridos.',
    legalRef: 'Dto. 1030/16 — garantía, recepción y pago (línea de tiempo U5)',
  }),
  dc({
    id: 'u5-dc-01',
    topic: 'Caracteres del contrato administrativo',
    difficulty: 1,
    firstMidterm: true,
    prompt: 'Completá el esquema: ¿qué carácter esencial del contrato administrativo falta?',
    diagramTitle: 'Caracteres esenciales del contrato administrativo',
    rootLabel: 'Contrato administrativo',
    rootSubtitle: 'Desigualdad de partes y régimen exorbitante',
    relationLabel: 'se caracteriza por',
    nodes: [
      { label: 'Sujeto estatal', detail: 'Una parte es persona jurídica pública' },
      { label: 'Fin público', detail: 'Su objeto satisface un interés general' },
      { label: 'Cláusulas exorbitantes', detail: 'Prerrogativas que serían ilícitas entre particulares', isMissing: true },
      { label: 'Formalismo escrito', detail: 'Forma escrita y procedimiento legal' },
    ],
    answer: 'Cláusulas exorbitantes',
    distractors: ['Libertad contractual plena', 'Igualdad jurídica de partes', 'Pacto comisorio tácito'],
    at: 2,
    explanation:
      'El contrato administrativo tiene sujeto estatal, fin público, cláusulas exorbitantes (ius variandi, control y sanción, rescisión unilateral) y formalismo. Justamente por eso no hay igualdad jurídica ni libertad contractual plena: prima el interés público.',
    legalRef: 'Art. 12 Dto. 1023/01; cuadro sinóptico U5 — Contrato administrativo',
  }),
  dc({
    id: 'u5-dc-02',
    topic: 'Elementos del contrato administrativo',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Completá el esquema: ¿qué elemento del contrato administrativo falta?',
    diagramTitle: 'Elementos del contrato administrativo',
    rootLabel: 'Contrato administrativo',
    rootSubtitle: 'Contrato de la U4 con el Estado como parte',
    relationLabel: 'elementos',
    nodes: [
      { label: 'Sujetos', detail: 'Administración y contratista' },
      { label: 'Consentimiento y competencia', detail: 'Voluntades válidas y aptitud legal' },
      { label: 'Objeto de interés público', detail: 'Cierto, lícito y posible: obra o servicio público' },
      { label: 'Causa', detail: 'Satisfacer un fin público', isMissing: true },
      { label: 'Forma escrita', detail: 'Expresa y escrita; garantiza al particular' },
    ],
    answer: 'Causa',
    distractors: ['Precio vil', 'Domicilio', 'Seña'],
    at: 0,
    explanation:
      'Los elementos son sujetos, consentimiento y competencia, objeto de interés público, causa (el fin público) y forma escrita. El precio vil es una causal de desestimación no subsanable, no un elemento.',
    legalRef: 'Cuadro sinóptico U5 — Contrato administrativo: elementos',
  }),
  dc({
    id: 'u5-dc-03',
    topic: 'Sistema de contrataciones',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Completá la definición conceptual del órgano señalado en el sistema de contrataciones.',
    diagramTitle: 'Organización del sistema de contrataciones (art. 23 Dto. 1023/01)',
    rootLabel: 'Sistema de contrataciones',
    rootSubtitle: 'Centralización normativa, descentralización operativa',
    relationLabel: 'integrado por',
    nodes: [
      { label: 'ONC — órgano rector', detail: 'Dicta políticas y normas, pliego único y sanciones', isMissing: true, missingTarget: 'detail' },
      { label: 'UOC — unidades operativas', detail: 'Gestionan las contrataciones en cada organismo' },
      { label: 'Comisión evaluadora 3+3', detail: 'Emite el dictamen de evaluación' },
      { label: 'Comisión de recepción 3+3', detail: 'Da la conformidad de lo recibido' },
    ],
    answer: 'Dicta políticas y normas, pliego único y sanciones',
    distractors: [
      'Gestiona cada compra dentro de su propio organismo',
      'Emite el dictamen de evaluación de las ofertas',
      'Verifica lo recibido y presta la conformidad',
    ],
    at: 1,
    explanation:
      'Centralización normativa: la ONC, órgano rector, dicta las políticas y normas, el pliego único, administra los sistemas y aplica sanciones. Descentralización operativa: cada UOC gestiona sus contrataciones. Los distractores son las funciones de la UOC y de las dos comisiones.',
    legalRef: 'Art. 23 Dto. 1023/01',
  }),
  dc({
    id: 'u5-dc-04',
    topic: 'Procedimientos de selección',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Completá el esquema: ¿qué procedimiento de selección corresponde al nodo faltante?',
    diagramTitle: 'Procedimientos de selección del contratista',
    rootLabel: 'Selección del contratista',
    rootSubtitle: 'Arts. 24–25 Dto. 1023/01',
    relationLabel: 'por',
    nodes: [
      { label: 'Licitación pública', detail: 'Regla general; criterio económico' },
      { label: 'Concurso público', detail: 'Criterio técnico, científico o artístico' },
      { label: 'Licitación privada', detail: 'Invitación a proveedores inscriptos' },
      { label: 'Subasta pública', detail: 'Comprar o vender bienes al mejor postor' },
      { label: 'Contratación directa', detail: 'Compulsa abreviada o adjudicación simple', isMissing: true },
    ],
    answer: 'Contratación directa',
    distractors: ['Concesión de uso', 'Orden de compra', 'Preselección'],
    at: 3,
    explanation:
      'Los procedimientos son licitación o concurso público (regla), licitación o concurso privado, subasta pública y contratación directa, que se divide en compulsa abreviada (se invita a varios) y adjudicación simple (sólo uno puede cumplir). La orden de compra perfecciona el contrato; no es un procedimiento.',
    legalRef: 'Arts. 24–25 Dto. 1023/01',
  }),
  mc({
    id: 'u5-mc-14',
    topic: 'Centralización normativa',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Qué significa «centralización normativa y descentralización operativa»?',
    answer: 'La ONC fija las reglas y cada UOC contrata',
    distractors: [
      'Cada organismo dicta sus normas y la ONC compra',
      'El Congreso aprueba cada contrato del Estado',
      'Las provincias contratan por la Nación',
    ],
    at: 0,
    explanation:
      'El art. 23 Dto. 1023/01 organiza el sistema así: un órgano rector (la ONC) que dicta políticas y normas, y unidades operativas en cada organismo que gestionan las contrataciones y arman el Plan Anual.',
    legalRef: 'Art. 23 Dto. 1023/01',
  }),
  tf({
    id: 'u5-tf-07',
    topic: 'Administración centralizada y descentralizada',
    difficulty: 2,
    firstMidterm: true,
    statement: 'El Ejército es una entidad autárquica, como Vialidad Nacional.',
    isTrue: false,
    justification: 'Es parte de la Administración central sin personalidad propia; en juicio actúa el Estado Nacional.',
    wrongJustifications: [
      'Es autárquica porque tiene un presupuesto asignado en la ley anual.',
      'Toda fuerza armada es autónoma porque dicta sus propias normas.',
    ],
    at: 2,
    explanation:
      'Centralizada: órganos del Ejecutivo sin personalidad propia (ministerios, Fuerzas Armadas). Descentralizada: entes con personalidad y patrimonio propios, como Vialidad Nacional. Por eso el Ejército no podría ir a juicio por sí solo.',
    legalRef: 'Notas de clase U5 — Administración centralizada y descentralizada',
  }),
  mc({
    id: 'u5-mc-15',
    topic: 'Ámbito del Dto. 1023/01',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Cuál de estos contratos está excluido del régimen por el art. 5 Dto. 1023/01?',
    answer: 'El empleo público',
    distractors: ['El leasing de equipos', 'La consultoría', 'La permuta de bienes'],
    at: 3,
    explanation:
      'El art. 4 comprende compraventa, suministros, servicios, locaciones, consultoría, leasing, permutas, concesiones y obra pública. El art. 5 excluye el empleo público, la caja chica, los contratos con Estados extranjeros u organismos multilaterales de crédito y las operaciones de crédito público.',
    legalRef: 'Arts. 4 y 5 Dto. 1023/01',
  }),
  tf({
    id: 'u5-tf-08',
    topic: 'Publicidad y difusión',
    difficulty: 1,
    firstMidterm: true,
    statement: 'Publicar el llamado es darlo a conocer en el Boletín Oficial; difundirlo es hacerlo en el sitio de la ONC o COMPR.AR.',
    isTrue: true,
    justification: 'Son dos medios distintos: la publicidad oficial y la difusión por internet.',
    wrongJustifications: [
      'Son sinónimos: ambos significan invitar a cinco proveedores del rubro.',
      'La difusión reemplaza a la publicidad desde que existe COMPR.AR.',
    ],
    at: 0,
    explanation:
      'Pregunta del profesor: publicar es dar a conocer en el Boletín Oficial (2 días); difundir es hacerlo conocer en el sitio de la ONC o COMPR.AR. Ambas sirven a los principios de transparencia y concurrencia.',
    legalRef: 'Art. 32 Dto. 1023/01; guía de pizarrón U5',
  }),
  mc({
    id: 'u5-mc-16',
    topic: 'Caso fortuito y fuerza mayor',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Doctrinariamente, ¿qué distingue al caso fortuito de la fuerza mayor?',
    answer: 'El fortuito es natural; la fuerza mayor, del hombre o la autoridad',
    distractors: [
      'El fortuito libera de multa; la fuerza mayor nunca libera',
      'La fuerza mayor es previsible; el fortuito, siempre evitable',
      'El fortuito lo declara la ONC; la fuerza mayor, un juez',
    ],
    at: 1,
    explanation:
      'Caso fortuito: hecho de la naturaleza (una inundación). Fuerza mayor: hecho del hombre o de la autoridad (una huelga, una prohibición de importar). El CCyCN los equipara: ambos liberan de penalidades si se documentan y comunican en 10 días.',
    legalRef: 'Art. 1730 CCyCN; guía de pizarrón U5',
  }),
];
