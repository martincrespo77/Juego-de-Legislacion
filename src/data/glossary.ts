import type { GlossaryItem } from '../types/game';

/** Expresiones latinas y términos técnicos clave del curso. */
export const GLOSSARY_ITEMS: readonly GlossaryItem[] = [
  {
    id: 'g-honeste-vivere',
    term: 'Honeste vivere',
    meaning: 'Vivir honestamente: primer precepto del Derecho según Ulpiano.',
    unitId: 'U1',
    example: 'Se cita junto con alterum non laedere y suum cuique tribuere al definir el Derecho.',
  },
  {
    id: 'g-alterum-non-laedere',
    term: 'Alterum non laedere',
    meaning: 'No dañar a otro: precepto de Ulpiano y base de la responsabilidad civil.',
    unitId: 'U3',
    example: 'La constructora cuyo andamio deja caer una herramienta sobre un peatón debe reparar el daño.',
  },
  {
    id: 'g-suum-cuique-tribuere',
    term: 'Suum cuique tribuere',
    meaning: 'Dar a cada uno lo suyo: tercer precepto de Ulpiano, ligado a la idea de justicia.',
    unitId: 'U1',
    example: 'Pagarle al subcontratista exactamente lo que se le debe por la obra ejecutada.',
  },
  {
    id: 'g-orden-publico',
    term: 'Orden público',
    meaning:
      'Condiciones fundamentales de la vida social: sus normas no pueden dejarse sin efecto por la voluntad de las partes ni por una ley extranjera (art. 12 CCyCN).',
    unitId: 'U1',
    example: 'Es nula la cláusula por la que los obreros renuncian a sus vacaciones pagas a cambio de un bono.',
  },
  {
    id: 'g-mora',
    term: 'Mora',
    meaning:
      'Retardo imputable en el cumplimiento. La del deudor es automática al vencer el plazo como regla; la del acreedor ocurre cuando no coopera o rechaza sin causa el pago.',
    unitId: 'U3',
    example: 'El proveedor que no entrega el transformador en la fecha pactada queda en mora sin necesidad de intimación.',
  },
  {
    id: 'g-caso-fortuito',
    term: 'Caso fortuito (o fuerza mayor)',
    meaning:
      'Hecho que no ha podido preverse o que, previsto, no ha podido evitarse. Exime de responsabilidad salvo pacto o mora previa (art. 1730 CCyCN).',
    unitId: 'U3',
    example: 'Una inundación corta la ruta y el proveedor no puede entregar: si lo comunica en 10 días, no se le aplican penalidades.',
  },
  {
    id: 'g-imprevision',
    term: 'Imprevisión',
    meaning:
      'Excesiva onerosidad sobreviniente: una alteración extraordinaria de las circunstancias, ajena a las partes, vuelve muy gravosa la prestación (art. 1091 CCyCN).',
    unitId: 'U3',
    example: 'Una devaluación abrupta multiplica el costo de los insumos importados de una obra a precio fijo.',
  },
  {
    id: 'g-astreintes',
    term: 'Astreintes',
    meaning: 'Condenas pecuniarias que fija el juez por cada día de retardo en cumplir un mandato judicial (art. 804 CCyCN).',
    unitId: 'U3',
    example: 'El juez fija una suma diaria hasta que la empresa retire los escombros de la vereda.',
  },
  {
    id: 'g-clausula-penal',
    term: 'Cláusula penal',
    meaning:
      'Pena o multa que una parte se obliga a pagar si retarda o no ejecuta la obligación; fija de antemano la indemnización (art. 790 CCyCN).',
    unitId: 'U3',
    example: 'El contrato de obra prevé una multa por cada día de atraso en la entrega del galpón.',
  },
  {
    id: 'g-intuitu-personae',
    term: 'Intuitu personae',
    meaning: 'En consideración a la persona: la prestación sólo puede cumplirla quien fue elegido por sus cualidades.',
    unitId: 'U3',
    example: 'El cálculo estructural encargado a un ingeniero por su prestigio; el trabajador tampoco puede hacerse reemplazar.',
  },
  {
    id: 'g-pacta-sunt-servanda',
    term: 'Pacta sunt servanda',
    meaning: 'Lo pactado obliga: el contrato válido es ley para las partes (art. 959 CCyCN).',
    unitId: 'U4',
    example: 'La constructora debe respetar el precio y el plazo firmados aunque luego le convenga otra cosa.',
  },
  {
    id: 'g-exceptio-non-adimpleti',
    term: 'Exceptio non adimpleti contractus',
    meaning: 'Excepción de incumplimiento: en prestaciones simultáneas, una parte suspende su prestación hasta que la otra cumpla (art. 1031 CCyCN).',
    unitId: 'U4',
    example: 'El comprador no paga el compresor mientras el vendedor no lo entregue.',
  },
  {
    id: 'g-ex-nunc-ex-tunc',
    term: 'Ex nunc / ex tunc',
    meaning: 'Desde ahora (efecto hacia el futuro, como la rescisión) / desde entonces (efecto retroactivo, como la resolución).',
    unitId: 'U4',
    example: 'Al rescindir la locación de la oficina, los alquileres ya pagados quedan firmes.',
  },
  {
    id: 'g-ad-solemnitatem',
    term: 'Ad solemnitatem / ad probationem',
    meaning: 'Forma exigida como requisito de validez / forma exigida sólo para probar el contrato.',
    unitId: 'U4',
    example: 'La donación de un inmueble sin escritura pública es nula; un contrato con forma probatoria vale igual.',
  },
  {
    id: 'g-eviccion',
    term: 'Evicción',
    meaning: 'Garantía de saneamiento frente a la turbación de derecho de un tercero que pretende un derecho sobre la cosa transmitida.',
    unitId: 'U4',
    example: 'Un tercero demuestra ser dueño del terreno vendido para levantar la planta: el vendedor debe responder.',
  },
  {
    id: 'g-vicios-redhibitorios',
    term: 'Vicios redhibitorios (ocultos)',
    meaning: 'Defectos ocultos de la cosa, existentes al tiempo de la adquisición, que la hacen impropia para su destino o disminuyen su utilidad.',
    unitId: 'U4',
    example: 'Una partida de vigas de acero con fisuras internas que no se veían al recibirlas.',
  },
  {
    id: 'g-clausulas-exorbitantes',
    term: 'Cláusulas exorbitantes',
    meaning:
      'Prerrogativas de la Administración en el contrato administrativo que serían ilícitas entre particulares: modificar, interpretar, dirigir, sancionar y rescindir por interés público.',
    unitId: 'U5',
    example: 'El organismo amplía un 20% la compra de notebooks sin pedir conformidad al proveedor.',
  },
  {
    id: 'g-ius-variandi',
    term: 'Ius variandi',
    meaning:
      'Facultad de modificar unilateralmente el contrato: en el administrativo, hasta un 20%; en el laboral, cambios razonables que no alteren lo esencial ni causen perjuicio (art. 66 LCT).',
    unitId: 'U5',
    example: 'La Administración aumenta un 20% lo contratado a los mismos precios unitarios.',
  },
  {
    id: 'g-erga-omnes',
    term: 'Erga omnes',
    meaning: 'Oponible a todos: característica de los derechos reales frente al derecho personal, que sólo se opone al deudor.',
    unitId: 'U6',
    example: 'La hipoteca inscripta sobre la nave industrial se opone a cualquier comprador posterior.',
  },
  {
    id: 'g-numerus-clausus',
    term: 'Numerus clausus',
    meaning: 'Número cerrado: sólo existen los derechos reales que crea la ley; las partes no pueden inventar otros (art. 1884 CCyCN).',
    unitId: 'U6',
    example: 'No vale pactar un «derecho real de uso de grúa» que el Código no prevé.',
  },
  {
    id: 'g-dominio',
    term: 'Dominio',
    meaning:
      'Derecho real que otorga todas las facultades de usar, gozar y disponer material y jurídicamente de una cosa; el perfecto es perpetuo, exclusivo y excluyente.',
    unitId: 'U6',
    example: 'La empresa propietaria del terreno donde construye su planta.',
  },
  {
    id: 'g-tenencia-vs-posesion',
    term: 'Tenencia vs. posesión',
    meaning:
      'Posesión: tener la cosa comportándose como titular de un derecho real (animus domini). Tenencia: tenerla reconociendo que el poseedor es otro.',
    unitId: 'U6',
    example: 'El inquilino es tenedor y no puede usucapir; quien recibió las llaves con boleto puede ser poseedor.',
  },
  {
    id: 'g-animus-domini',
    term: 'Animus domini',
    meaning: 'Intención de comportarse como dueño: el elemento que distingue la posesión de la tenencia.',
    unitId: 'U6',
    example: 'Quien ocupa un lote, lo cerca y paga sus impuestos como propio actúa con animus domini.',
  },
  {
    id: 'g-propter-rem',
    term: 'Obligación propter rem',
    meaning: 'Obligación que sigue a la cosa: la debe quien sea su titular en cada momento.',
    unitId: 'U6',
    example: 'Las expensas de un departamento las debe el propietario actual de la unidad.',
  },
  {
    id: 'g-affectio-societatis',
    term: 'Affectio societatis',
    meaning: 'Voluntad de los socios de asociarse y colaborar en un emprendimiento común, participando de beneficios y pérdidas.',
    unitId: 'U7',
    example: 'Tres ingenieros que aportan capital y trabajo para explotar juntos una empresa de montajes.',
  },
  {
    id: 'g-in-dubio-pro-operario',
    term: 'In dubio pro operario',
    meaning: 'En caso de duda, a favor del trabajador: regla del principio protectorio (art. 9 LCT).',
    unitId: 'U8',
    example: 'Si una cláusula del convenio admite dos lecturas, se aplica la más favorable al trabajador.',
  },
  {
    id: 'g-in-dubio-pro-reo',
    term: 'In dubio pro reo',
    meaning: 'En caso de duda, a favor del acusado: principio del derecho penal.',
    unitId: 'U3',
    example: 'Si no se prueba que el capataz actuó con culpa, no puede ser condenado por lesiones.',
  },
  {
    id: 'g-nullum-crimen',
    term: 'Nullum crimen, nulla poena sine lege',
    meaning: 'No hay delito ni pena sin ley penal previa que los establezca: principio de legalidad penal.',
    unitId: 'U3',
    example: 'Una conducta en obra que no está tipificada como delito no puede generar pena, aunque sí responsabilidad civil.',
  },
];
