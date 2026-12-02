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
  ],
};

const { mc, tf, cs, os } = createUnitQuestionFactory('U5');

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
];
