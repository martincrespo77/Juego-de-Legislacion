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
        'ACTO JURÍDICO: sujeto · objeto · forma · causa',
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
    {
      question: '¿Por qué una persona jurídica no tiene capacidad de hecho?',
      answer: 'Porque no puede actuar por sí misma: siempre lo hace a través de sus representantes u órganos.',
    },
    {
      question: '¿Qué diferencia al delito del cuasidelito civil?',
      answer: 'En el delito hay intención de dañar (dolo); en el cuasidelito el daño viene de negligencia, imprudencia o impericia (culpa).',
    },
    {
      question: '¿Cuándo el error de hecho permite anular un acto?',
      answer: 'Cuando es esencial (recae sobre el objeto, la causa o la persona) y excusable (no hubo negligencia de quien se equivocó).',
    },
    {
      question: 'Nombrá los cuatro elementos del acto jurídico.',
      answer: 'Sujeto capaz, objeto, forma y causa.',
    },
    {
      question: '¿Qué diferencia hay entre un fruto y un producto?',
      answer: 'El fruto se produce periódicamente sin alterar la cosa (cosecha); el producto, una vez extraído, no se regenera (mineral).',
    },
    {
      question: '¿Una plaza pública puede venderse?',
      answer: 'No mientras sea bien del dominio público: está fuera del comercio. Primero debe desafectarse por ley.',
    },
  ],
  oralScript: [
    {
      column: 'Columna 1 · La persona',
      speech:
        'Persona es todo ente apto para adquirir derechos y contraer obligaciones. Hay dos clases: la humana, que existe desde la concepción hasta la muerte, y la jurídica, que nace con su constitución. Ambas tienen atributos: nombre, domicilio, patrimonio y capacidad; el estado civil es sólo de la humana. La capacidad tiene dos caras: de derecho, ser titular, y de hecho, ejercer por uno mismo. Un bebé tiene capacidad de derecho pero no de hecho, por eso actúan sus padres. La persona jurídica tampoco tiene capacidad de hecho: actúa por sus representantes y sólo dentro de su objeto.',
    },
    {
      column: 'Columna 2 · Del hecho al acto',
      speech:
        'Todo lo que pasa es un hecho. Si no produce efectos jurídicos es un simple hecho, como estornudar; si los produce, es un hecho jurídico: natural, como un terremoto, o humano. El humano puede ser involuntario o voluntario, es decir, con discernimiento, intención y libertad. Si es voluntario, lícito y busca un efecto jurídico, es un acto jurídico, como un contrato. Si es ilícito, es delito cuando hay dolo y cuasidelito cuando hay culpa. El acto jurídico necesita sujeto capaz, objeto lícito, forma y causa, y se cae si hay vicios: error, dolo o violencia.',
    },
    {
      column: 'Columna 3 · Bienes y cosas',
      speech:
        'Los actos recaen sobre bienes, que son inmateriales —derechos personales, reales e intelectuales—, y sobre cosas, que son materiales. Las cosas se clasifican en pares: muebles o inmuebles, fungibles o no, consumibles o no, frutos o productos. En una obra, el cemento es mueble, fungible y consumible.',
    },
    {
      column: 'Cierre',
      speech: 'El acto jurídico más importante es el contrato, y los actos generan obligaciones: eso es la Unidad 3.',
    },
  ],
  keyPhrases: [
    'discernimiento, intención y libertad',
    'principio de especialidad',
    'personalidad diferenciada',
    'redargución de falsedad',
    'nadie puede alegar su propia torpeza',
    'matriz y testimonio',
  ],
  synopticCharts: [
    {
      title: 'Persona',
      rootLabel: 'Persona',
      rootDetail: 'todo ente susceptible de adquirir derechos y contraer obligaciones',
      branches: [
        {
          label: 'Humana',
          detail: 'de existencia visible',
          children: [
            { label: 'Comienzo', detail: 'desde la concepción (art. 19 CCyCN)' },
            { label: 'Fin', detail: 'muerte; también presunción de fallecimiento por ausencia' },
          ],
        },
        {
          label: 'Jurídica',
          detail: 'ente al que la ley da aptitud para actuar según su objeto (art. 141)',
          children: [
            {
              label: 'Públicas',
              detail:
                'Estado nacional, provincias, CABA, municipios, entidades autárquicas, Estados extranjeros, organismos internacionales, Iglesia Católica',
            },
            {
              label: 'Privadas',
              detail:
                'sociedades, asociaciones civiles, simples asociaciones, fundaciones, entidades religiosas, mutuales, cooperativas, consorcio de propiedad horizontal',
            },
            {
              label: 'Comienzo',
              detail: 'con su constitución; si la ley exige autorización estatal, no funciona antes de obtenerla',
              example: 'una fundación necesita autorización',
            },
            { label: 'Fin', detail: 'decisión de sus miembros o de la ley, falta de patrimonio, objeto cumplido o vencimiento del plazo' },
          ],
        },
      ],
    },
    {
      title: 'Atributos de la persona',
      rootLabel: 'Atributos',
      rootDetail: 'cualidades propias de toda persona',
      branches: [
        { label: 'Nombre', detail: 'identifica; es necesario, único, irrenunciable e inmutable (salvo resolución judicial)' },
        {
          label: 'Domicilio',
          children: [
            { label: 'Real', detail: 'residencia habitual' },
            { label: 'Legal', detail: 'lo fija la ley sin admitir prueba en contrario', example: 'el del funcionario público, donde ejerce' },
            { label: 'Especial', detail: 'elegido en un contrato para sus efectos', example: 'domicilio electrónico constituido en COMPR.AR' },
          ],
        },
        { label: 'Patrimonio', detail: 'conjunto de bienes, derechos, cargas y obligaciones' },
        {
          label: 'Capacidad',
          children: [
            { label: 'De derecho', detail: 'aptitud para ser titular; sus límites son siempre relativos', example: 'los hermanos no pueden casarse entre sí' },
            {
              label: 'De hecho (ejercicio)',
              detail: 'aptitud para ejercer por sí; se suple con un representante',
              example: 'un menor vende un inmueble heredado mediante su representante',
            },
          ],
        },
        { label: 'Estado civil', detail: 'situación de familia (casado, soltero, padre…); sólo la persona humana' },
      ],
    },
    {
      title: 'Del hecho al acto jurídico',
      rootLabel: 'Hecho',
      rootDetail: 'cualquier acontecimiento',
      branches: [
        { label: 'Simple hecho', detail: 'sin consecuencias jurídicas', example: 'estornudar' },
        {
          label: 'Hecho jurídico',
          detail: 'adquiere, modifica, transfiere o extingue derechos',
          children: [
            { label: 'Natural', detail: 'sin intervención humana', example: 'la muerte abre la sucesión; un terremoto activa un seguro' },
            {
              label: 'Humano',
              children: [
                {
                  label: 'Involuntario',
                  detail: 'sin discernimiento, intención o libertad; en principio no obliga',
                  example: 'me empujan y rompo una vidriera',
                },
                {
                  label: 'Voluntario',
                  detail: 'con discernimiento, intención y libertad',
                  children: [
                    { label: 'Lícito', detail: 'si busca un efecto jurídico inmediato es acto jurídico', example: 'contrato, testamento' },
                    {
                      label: 'Ilícito',
                      detail: 'prohibido por la ley, causa daño, imputable',
                      children: [
                        { label: 'Delito', detail: 'con intención de dañar (dolo)' },
                        { label: 'Cuasidelito', detail: 'sin intención: negligencia, imprudencia o impericia (culpa)' },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'Acto jurídico: elementos, clasificación y efectos',
      rootLabel: 'Acto jurídico',
      rootDetail: 'acto voluntario lícito que busca crear, modificar, transferir, conservar o extinguir derechos (art. 259)',
      branches: [
        {
          label: 'Elementos',
          children: [
            { label: 'Sujeto', detail: 'con capacidad de hecho' },
            { label: 'Objeto', detail: 'cosa o hecho posible, lícito y dentro del comercio' },
            { label: 'Forma', detail: 'cómo se exterioriza la voluntad: formal o no formal' },
            { label: 'Causa', detail: 'fuente que le da origen y fin que se persigue' },
          ],
        },
        {
          label: 'Clasificación',
          detail: 'pares opuestos',
          children: [
            { label: 'Unilateral / bilateral', example: 'testamento / contrato' },
            { label: 'Entre vivos / de última voluntad', example: 'compraventa / testamento' },
            { label: 'Oneroso / gratuito', example: 'venta / donación' },
            { label: 'Disposición / administración', example: 'vender la casa / contratar al jardinero' },
            { label: 'Principal / accesorio', example: 'pagar el alquiler / cuidar el inmueble alquilado' },
            { label: 'Puro / modal', detail: 'modal: sujeto a condición, plazo o cargo' },
            { label: 'Positivo / negativo; patrimonial / extrapatrimonial; formal / no formal' },
          ],
        },
        {
          label: 'Efectos',
          children: [
            { label: 'Partes y sucesores universales', detail: 'sí los alcanza' },
            {
              label: 'Representantes y terceros',
              detail: 'no los alcanza (salvo excepciones legales)',
              example: 'si vendo un inmueble alquilado, el comprador debe respetar la locación',
            },
          ],
        },
      ],
    },
    {
      title: 'Defectos de los actos jurídicos',
      rootLabel: 'Defectos',
      branches: [
        {
          label: 'Falta de requisitos',
          children: [
            { label: 'En el sujeto', detail: 'incapaz' },
            { label: 'En el objeto', detail: 'prohibido' },
            { label: 'En la causa', detail: 'ilícita' },
            { label: 'En la forma', detail: 'falta la forma legal exigida' },
          ],
        },
        {
          label: 'Vicios de la voluntad',
          children: [
            { label: 'Error', detail: 'falsa noción sobre algo; el de derecho no excusa; el de hecho anula si es esencial y excusable' },
            {
              label: 'Dolo',
              detail: 'engaño, artificio u ocultamiento (art. 271)',
              children: [
                { label: 'Principal', detail: 'determina el acto: nulidad + daños' },
                { label: 'Incidental', detail: 'no lo determina: sólo daños' },
              ],
            },
            { label: 'Violencia', detail: 'fuerza o intimidación: nulidad + daños' },
          ],
        },
        {
          label: 'Vicios de la buena fe',
          children: [
            { label: 'Simulación', detail: 'se oculta un acto bajo la apariencia de otro' },
            { label: 'Fraude', detail: 'el deudor enajena o grava bienes en perjuicio de sus acreedores' },
          ],
        },
      ],
    },
    {
      title: 'Imputación de las consecuencias',
      rootLabel: 'Consecuencias de un hecho voluntario',
      branches: [
        {
          label: 'Inmediatas',
          detail: 'ocurren con el hecho; siempre imputables',
          example: 'vender animales enfermos: el comprador recibe animales enfermos',
        },
        {
          label: 'Mediatas',
          detail: 'resultan de la conexión con otro hecho; imputables si eran previsibles',
          example: 'contagian al resto del rodeo',
        },
        {
          label: 'Casuales',
          detail: 'no podían preverse; en principio no se imputan',
          example: 'el comprador gasta en remedios y se vuelve insolvente',
        },
        { label: 'Remotas', detail: 'muy lejanas; no se imputan', example: 'el comprador insolvente se suicida' },
      ],
    },
    {
      title: 'Bienes y cosas',
      rootLabel: 'Objetos susceptibles de valor',
      branches: [
        {
          label: 'Bienes (inmateriales)',
          detail: 'derechos patrimoniales',
          children: [
            { label: 'Personales o créditos', detail: 'vínculo acreedor–deudor; se reclaman a una persona determinada' },
            { label: 'Reales', detail: 'poder sobre una cosa, oponible a todos (U6)' },
            {
              label: 'Intelectuales',
              detail: 'patentes, derecho de autor, marcas',
              example: 'las teorías y descubrimientos científicos no se protegen como tales',
            },
          ],
        },
        {
          label: 'Cosas (materiales)',
          detail: 'incluye la energía y las fuerzas naturales apropiables',
          children: [
            { label: 'Muebles / inmuebles', detail: 'muebles semovientes (animales) o locomóviles (auto)', example: 'una casa es inmueble' },
            { label: 'Fungibles / no fungibles', example: 'dinero / un cuadro famoso' },
            { label: 'Consumibles / no consumibles', example: 'vino, combustible / ropa, libros' },
            { label: 'Divisibles / indivisibles', example: 'una cantidad de trigo / un caballo' },
            { label: 'Principales / accesorias', example: 'el auto / sus llaves' },
            { label: 'Frutos / productos', detail: 'los frutos se renuevan; los productos agotan la cosa', example: 'cosecha / mineral de una mina' },
            { label: 'Dentro / fuera del comercio', example: 'un terreno privado / una plaza' },
          ],
        },
        {
          label: 'Según a quién pertenecen',
          children: [
            { label: 'Públicos del Estado', detail: 'uso de todos, fuera del comercio, se desafectan por ley', example: 'ríos, calles, plazas' },
            {
              label: 'Privados del Estado',
              detail: 'propiedad como un particular; embargables salvo afectados a servicio público',
              example: 'tierras sin dueño, ferrocarriles',
            },
            { label: 'Municipales, de la Iglesia y de particulares' },
            { label: 'Sin dueño apropiables', example: 'peces, enjambres, tesoros abandonados' },
          ],
        },
      ],
    },
  ],
  comparisonTables: [
    {
      title: 'Persona humana y persona jurídica',
      headers: ['Aspecto', 'Persona humana', 'Persona jurídica'],
      rows: [
        ['Comienzo', 'Concepción', 'Constitución (o autorización, si la ley la exige)'],
        ['Fin', 'Muerte o presunción de fallecimiento', 'Disolución, falta de patrimonio, objeto cumplido, plazo vencido'],
        ['Capacidad de hecho', 'Sí (con restricciones para menores e incapaces)', 'No: actúa por representantes'],
        ['Capacidad de derecho', 'Amplia', 'Limitada por el principio de especialidad: sólo lo que hace a su objeto'],
        ['Estado civil', 'Sí', 'No'],
        [
          'Responsabilidad',
          'Propia',
          'Contractual por actos de sus representantes; extracontractual por quienes la dirigen y sus dependientes; penal con multa, clausura, suspensión o inhabilitación',
        ],
      ],
    },
    {
      title: 'Vicios de la voluntad',
      headers: ['Vicio', 'Qué es', '¿Anula?', '¿Daños?', 'Ejemplo'],
      rows: [
        ['Error de hecho', 'Falsa noción sobre el objeto o la causa', 'Sí, si es esencial y excusable', '—', 'Acepto alquilar la casa de Mendoza creyendo que era la de CABA'],
        ['Error de derecho', 'Desconocer la ley', 'No (la ley se presume conocida)', '—', '«No sabía que necesitaba escritura»'],
        ['Dolo principal', 'Engaño que determina el acto', 'Sí', 'Sí', 'Adulteran el horómetro de una retroexcavadora; sin eso no la comprabas'],
        ['Dolo incidental', 'Engaño que no determina el acto', 'No', 'Sí', 'La hubieras comprado igual, pero más barata'],
        ['Violencia', 'Fuerza física o intimidación', 'Sí', 'Sí', 'Firmar bajo amenaza de un daño'],
      ],
    },
    {
      title: 'Instrumentos público y privado',
      headers: ['Aspecto', 'Instrumento público', 'Instrumento privado'],
      rows: [
        ['Quién interviene', 'Oficial público (escribano, juez, registro civil)', 'Sólo las partes, con su firma'],
        [
          'Valor probatorio',
          'Hace plena fe; sólo se ataca por redargución de falsedad',
          'Vale una vez reconocida la firma; la certificación notarial le da autenticidad y fecha cierta',
        ],
        ['Ejemplo', 'Escritura de compraventa de un inmueble', 'Contrato de locación de servicios firmado por las partes'],
      ],
    },
  ],
  classNotes: [
    'La persona jurídica tiene capacidad de derecho pero no de hecho: esa es la diferencia principal con la persona humana.',
    'Ejemplo de incapacidad de derecho: históricamente, la mujer sin derecho a voto o la esclavitud; hoy, los hermanos no pueden casarse entre sí. Un bebé no es ejemplo: tiene derechos; le falta capacidad de hecho.',
    'Las universidades nacionales hoy son autónomas, no sólo autárquicas (art. 75 inc. 19 CN). Autarquía: el ente se administra dentro de normas que le dan; autonomía: además dicta sus propias normas.',
    'La muerte puede tener cualquier causa: basta que la persona esté clínicamente muerta.',
    'No se puede renunciar al nombre (ni al DNI): es una cuestión de orden público.',
    'Domicilio real: según la clase, allí se notifica la demanda.',
    'Asociarse sólo vale con fines lícitos; una sociedad con fin ilícito es inválida. Los miembros responden por la persona jurídica si la usaron para un fraude (art. 144 CCyCN).',
    'A los elementos del acto jurídico (sujeto, objeto, forma, causa) la clase suma la voluntad. No todo lo que genera derechos y obligaciones es un acto jurídico: un hecho ilícito también los genera, y es antijurídico.',
    'Un inmueble sólo se adquiere con escribano y escritura pública traslativa de dominio; si no, hay vicio de forma y el inmueble sigue siendo del otro. La escritura es la matriz firmada por el escribano; lo que uno tiene es el testimonio, una copia fiel.',
    'Ejemplos de vicio de forma: un acto administrativo sin dictamen jurídico; algo que debía ser escrito y se hizo verbal; la firma de alguien que se presenta como escribano sin serlo.',
    'El dolo no se presume: hay que probar la malicia. El error debe ser excusable: nadie puede alegar su propia torpeza.',
    'Pregunta de examen: diferencia entre instrumento público y privado.',
  ],
  conceptMap: {
    caption: 'La persona realiza hechos y actos jurídicos; esos actos recaen sobre bienes y cosas. Las tres ramas reaparecen en todas las unidades siguientes.',
    rootLabel: 'Unidad 2',
    rootDetail: 'sujetos, actos y objetos del derecho',
    rootRelation: 'estudia',
    branches: [
      {
        relation: 'puede ser',
        label: 'Persona',
        detail: 'ente apto para adquirir derechos y contraer obligaciones',
        children: [
          { label: 'Humana', detail: 'existe desde la concepción hasta la muerte' },
          { label: 'Jurídica', detail: 'creada por personas o por la ley; personalidad distinta de sus miembros' },
          { label: 'Atributos', detail: 'nombre, domicilio, patrimonio, capacidad; estado civil sólo la humana' },
        ],
      },
      {
        relation: 'incluyen',
        label: 'Hechos jurídicos',
        detail: 'acontecimientos con efectos jurídicos',
        children: [
          { label: 'Naturales y humanos', detail: 'un terremoto / una compra' },
          { label: 'Ilícitos', detail: 'delito (con dolo) y cuasidelito (con culpa)' },
          { label: 'Acto jurídico', detail: 'acto voluntario lícito con fin jurídico inmediato' },
          { label: 'Vicios', detail: 'error, dolo, violencia, simulación, fraude' },
        ],
      },
      {
        relation: 'se dividen en',
        label: 'Bienes y cosas',
        detail: 'objetos susceptibles de valor',
        children: [
          { label: 'Bienes', detail: 'inmateriales: derechos personales, reales e intelectuales' },
          { label: 'Cosas', detail: 'materiales: muebles o inmuebles, fungibles, consumibles…' },
          { label: 'Según el titular', detail: 'bienes públicos o privados del Estado, de particulares' },
        ],
      },
    ],
  },
  solvedExamples: [
    {
      title: 'Capacidad',
      situation: 'Un chico de 15 años hereda un terreno y quiere venderlo.',
      solution: 'Tiene capacidad de derecho (es dueño) pero no de ejercicio: vende su representante legal, con autorización judicial.',
    },
    {
      title: 'Principio de especialidad',
      situation: 'Una SRL cuyo objeto es la construcción quiere vender seguros.',
      solution: 'No puede: la persona jurídica sólo actúa dentro de su objeto. Una aseguradora tampoco puede operar como banco.',
    },
    {
      title: 'Simulación y fraude',
      situation: 'Un empresario endeudado “vende” su camioneta a un cuñado por un precio simbólico para que no se la embarguen.',
      solution: 'Es una venta simulada y, además, en fraude de los acreedores: pueden pedir que el acto sea declarado inoponible.',
    },
    {
      title: 'Clasificar una cosa',
      situation: 'Bolsas de cemento y una grúa torre identificada por su número de serie.',
      solution: 'Cemento: mueble, fungible, consumible y divisible. Grúa: mueble, no fungible, no consumible e indivisible.',
    },
  ],
};

const { mc, tf, cs, os, dc } = createUnitQuestionFactory('U2');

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
  dc({
    id: 'u2-dc-01',
    topic: 'Elementos del acto jurídico',
    difficulty: 1,
    firstMidterm: true,
    prompt: 'Completá el esquema: ¿qué elemento del acto jurídico falta?',
    diagramTitle: 'Elementos del acto jurídico (art. 259 CCyCN)',
    rootLabel: 'Acto jurídico',
    rootSubtitle: 'Acto voluntario lícito con fin jurídico inmediato',
    relationLabel: 'requiere',
    nodes: [
      { label: 'Sujeto', detail: 'Con capacidad de hecho' },
      { label: 'Objeto', detail: 'Cosa o hecho posible, lícito y dentro del comercio' },
      { label: 'Forma', detail: 'Cómo se exterioriza la voluntad' },
      { label: 'Causa', detail: 'Fuente que le da origen y fin que se persigue', isMissing: true },
    ],
    answer: 'Causa',
    distractors: ['Patrimonio', 'Domicilio', 'Sanción'],
    at: 3,
    explanation:
      'El acto jurídico tiene cuatro elementos: sujeto capaz, objeto, forma y causa (la clase suma la voluntad). Patrimonio y domicilio son atributos de la persona, y la sanción es propia de la norma, no del acto.',
    legalRef: 'Art. 259 CCyCN; cuadro sinóptico U2 — Acto jurídico',
  }),
  dc({
    id: 'u2-dc-02',
    topic: 'Elementos del acto jurídico',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Completá la definición conceptual del elemento señalado.',
    diagramTitle: 'Elementos del acto jurídico — definiciones',
    rootLabel: 'Acto jurídico',
    rootSubtitle: 'Art. 259 CCyCN',
    relationLabel: 'elemento',
    nodes: [
      { label: 'Sujeto', detail: 'Con capacidad de hecho' },
      { label: 'Objeto', detail: 'Cosa o hecho posible, lícito y dentro del comercio', isMissing: true, missingTarget: 'detail' },
      { label: 'Forma', detail: 'Cómo se exterioriza la voluntad: formal o no formal' },
      { label: 'Causa', detail: 'Fuente que le da origen y fin que se persigue' },
    ],
    answer: 'Cosa o hecho posible, lícito y dentro del comercio',
    distractors: [
      'Cómo se exterioriza la voluntad de las partes',
      'Fuente que le da origen y fin que se persigue',
      'Aptitud de la persona para ejercer por sí',
    ],
    at: 0,
    explanation:
      'El objeto del acto es la cosa o el hecho sobre el que recae: debe ser posible, lícito y estar dentro del comercio. La exteriorización de la voluntad es la forma, el origen y el fin son la causa y la aptitud para ejercer es la capacidad de hecho del sujeto.',
    legalRef: 'Art. 259 CCyCN; cuadro sinóptico U2 — Acto jurídico',
  }),
  dc({
    id: 'u2-dc-03',
    topic: 'Del hecho al acto jurídico',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Completá el árbol del hecho al acto jurídico: ¿qué categoría falta?',
    diagramTitle: 'Del hecho al acto jurídico',
    rootLabel: 'Hecho',
    rootSubtitle: 'Cualquier acontecimiento',
    relationLabel: 'puede ser',
    nodes: [
      { label: 'Simple hecho', detail: 'Sin consecuencias jurídicas (estornudar)' },
      { label: 'Hecho jurídico natural', detail: 'Sin intervención humana (un terremoto)' },
      { label: 'Acto jurídico', detail: 'Voluntario lícito con fin jurídico inmediato', isMissing: true },
      { label: 'Hecho ilícito', detail: 'Delito con dolo y cuasidelito con culpa' },
    ],
    answer: 'Acto jurídico',
    distractors: ['Hecho involuntario', 'Cuasicontrato', 'Vicio de la voluntad'],
    at: 2,
    explanation:
      'El hecho humano voluntario (discernimiento, intención y libertad) que es lícito y busca un efecto jurídico inmediato es acto jurídico (contrato, testamento). Si es ilícito, es delito (dolo) o cuasidelito (culpa). El involuntario en principio no obliga.',
    legalRef: 'Arts. 257–259 CCyCN; cuadro sinóptico U2 — Del hecho al acto',
  }),
  dc({
    id: 'u2-dc-04',
    topic: 'Atributos de la persona',
    difficulty: 1,
    firstMidterm: true,
    prompt: 'Completá el esquema: ¿qué atributo, exclusivo de la persona humana, falta?',
    diagramTitle: 'Atributos de la persona',
    rootLabel: 'Persona',
    rootSubtitle: 'Cualidades propias de toda persona',
    relationLabel: 'tiene',
    nodes: [
      { label: 'Nombre', detail: 'Identifica; irrenunciable' },
      { label: 'Domicilio', detail: 'Real, legal o especial' },
      { label: 'Patrimonio', detail: 'Bienes, derechos, cargas y obligaciones' },
      { label: 'Capacidad', detail: 'De derecho y de hecho' },
      { label: 'Estado civil', detail: 'Situación de familia: sólo la persona humana', isMissing: true },
    ],
    answer: 'Estado civil',
    distractors: ['Objeto social', 'Personería gremial', 'Matrícula profesional'],
    at: 1,
    explanation:
      'Los atributos son nombre, domicilio, patrimonio, capacidad y estado civil; este último es exclusivo de la persona humana (casado, soltero, padre). El objeto social limita la capacidad de la persona jurídica, pero no es un atributo común a toda persona.',
    legalRef: 'Cuadro sinóptico U2 — Atributos de la persona',
  }),
  dc({
    id: 'u2-dc-05',
    topic: 'Bienes y cosas',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Completá el esquema de los bienes inmateriales: ¿qué derecho patrimonial falta?',
    diagramTitle: 'Bienes (inmateriales) vs. cosas (materiales)',
    rootLabel: 'Bienes',
    rootSubtitle: 'Inmateriales: derechos patrimoniales',
    relationLabel: 'comprenden',
    nodes: [
      { label: 'Derechos personales', detail: 'Vínculo acreedor–deudor' },
      { label: 'Derechos reales', detail: 'Poder sobre una cosa, oponible a todos (U6)' },
      { label: 'Derechos intelectuales', detail: 'Patentes, derecho de autor, marcas', isMissing: true },
      { label: 'Cosas (por contraste)', detail: 'Materiales: muebles, inmuebles, fungibles…' },
    ],
    answer: 'Derechos intelectuales',
    distractors: ['Derechos semovientes', 'Frutos civiles', 'Bienes del dominio público'],
    at: 3,
    explanation:
      'Los bienes son objetos inmateriales susceptibles de valor: derechos personales (créditos), reales e intelectuales (patentes, marcas, derecho de autor). Las cosas son los objetos materiales. Semoviente es una clase de cosa mueble y los bienes del dominio público se clasifican por su titular.',
    legalRef: 'Cuadro sinóptico U2 — Bienes y cosas',
  }),
  mc({
    id: 'u2-mc-12',
    topic: 'Concepto de acto jurídico',
    difficulty: 1,
    firstMidterm: true,
    prompt: '¿Cuál es la definición de acto jurídico del art. 259 CCyCN?',
    answer: 'Acto voluntario lícito que busca efectos jurídicos inmediatos',
    distractors: [
      'Todo acontecimiento que produce efectos jurídicos',
      'Hecho humano involuntario que causa un daño a otro',
      'Acuerdo patrimonial que obliga siempre a ambas partes',
    ],
    at: 3,
    explanation:
      'El acto jurídico es el acto voluntario lícito que tiene por fin inmediato crear, modificar, transferir, conservar o extinguir relaciones o situaciones jurídicas. Todo acontecimiento con efectos es hecho jurídico (más amplio) y el acuerdo patrimonial bilateral es el contrato (U4).',
    legalRef: 'Art. 259 CCyCN',
  }),
  tf({
    id: 'u2-tf-06',
    topic: 'Delito y cuasidelito',
    difficulty: 1,
    firstMidterm: true,
    statement: 'El cuasidelito civil se distingue del delito porque el daño se causa por culpa y no por dolo.',
    isTrue: true,
    justification: 'En el cuasidelito hay negligencia, imprudencia o impericia, sin intención de dañar.',
    wrongJustifications: [
      'En el cuasidelito el autor quiso dañar, pero no logró el resultado.',
      'El cuasidelito sólo existe cuando el daño lo causa una cosa riesgosa.',
    ],
    at: 1,
    explanation:
      'Ambos son hechos voluntarios ilícitos. En el delito hay intención de dañar (dolo); en el cuasidelito el daño se produce sin intención, por negligencia, imprudencia o impericia (culpa). El riesgo de la cosa es un factor objetivo de atribución (U3).',
    legalRef: 'Cuadro sinóptico U2 — Del hecho al acto jurídico',
  }),
  mc({
    id: 'u2-mc-13',
    topic: 'Clasificación del acto jurídico',
    difficulty: 2,
    firstMidterm: true,
    prompt: 'Contratar al jardinero para el mantenimiento de la casa es un acto de...',
    answer: 'Administración: conserva el patrimonio sin alterarlo',
    distractors: [
      'Disposición: altera la composición del patrimonio',
      'Última voluntad: produce efectos tras la muerte',
      'Carácter modal: está sujeto a condición o cargo',
    ],
    at: 1,
    explanation:
      'El par disposición/administración del cuadro: vender la casa es disposición (modifica el patrimonio); contratar al jardinero, administración. Entre vivos/de última voluntad es otro par (compraventa/testamento) y el acto modal es el sujeto a condición, plazo o cargo.',
    legalRef: 'Cuadro sinóptico U2 — Clasificación del acto jurídico',
  }),
  tf({
    id: 'u2-tf-07',
    topic: 'Actos puros y modales',
    difficulty: 2,
    firstMidterm: true,
    statement: 'Un acto jurídico sujeto a un plazo es un acto puro.',
    isTrue: false,
    justification: 'Es modal: los actos modales están sujetos a condición, plazo o cargo.',
    wrongJustifications: [
      'El plazo sólo puede incluirse en actos de última voluntad.',
      'Es puro porque el plazo no forma parte de la voluntad de las partes.',
    ],
    at: 2,
    explanation:
      'El par puro/modal clasifica los actos según tengan o no modalidades: la condición (hecho futuro e incierto), el plazo (hecho futuro y cierto) y el cargo (obligación accesoria). El acto puro produce efectos sin ninguna de ellas.',
    legalRef: 'Cuadro sinóptico U2 — Clasificación del acto jurídico',
  }),
  mc({
    id: 'u2-mc-14',
    topic: 'Imputación de las consecuencias',
    difficulty: 3,
    firstMidterm: true,
    prompt: 'Se venden animales enfermos que contagian al resto del rodeo del comprador. ¿Qué consecuencia es el contagio?',
    answer: 'Mediata: imputable si era previsible',
    distractors: [
      'Remota: nunca se imputa al vendedor',
      'Casual: en principio no se imputa',
      'Inmediata: no admite prueba en contra',
    ],
    at: 0,
    explanation:
      'Recibir animales enfermos es consecuencia inmediata (siempre imputable). El contagio resulta de la conexión con otro hecho: es mediata, imputable si era previsible. Que el comprador se vuelva insolvente es casual y que luego se suicide, remota.',
    legalRef: 'Cuadro sinóptico U2 — Imputación de las consecuencias',
  }),
  tf({
    id: 'u2-tf-08',
    topic: 'Escritura matriz y testimonio',
    difficulty: 2,
    firstMidterm: true,
    statement: 'Lo que el comprador de un inmueble recibe del escribano es el testimonio, una copia fiel de la escritura matriz.',
    isTrue: true,
    justification: 'La matriz firmada queda en el protocolo del escribano; a las partes se les entrega el testimonio.',
    wrongJustifications: [
      'El comprador se lleva la matriz original y el escribano conserva una fotocopia simple.',
      'El testimonio es un instrumento privado que sólo vale si lo reconocen los firmantes.',
    ],
    at: 1,
    explanation:
      'La escritura pública es la matriz que el escribano firma y conserva en su protocolo; lo que uno tiene es el testimonio, copia fiel con valor de instrumento público. Sin escritura traslativa de dominio hay vicio de forma y el inmueble sigue siendo del otro.',
    legalRef: 'Notas de clase U2 — matriz y testimonio',
  }),
  mc({
    id: 'u2-mc-15',
    topic: 'Simulación y fraude',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Qué diferencia conceptual hay entre simulación y fraude?',
    answer: 'Simular oculta un acto; el fraude perjudica a los acreedores',
    distractors: [
      'La simulación es vicio de la voluntad; el fraude, de forma',
      'El fraude oculta un acto; la simulación daña a terceros',
      'Ambos son el mismo vicio con distinto nombre legal',
    ],
    at: 2,
    explanation:
      'Los dos son vicios de la buena fe. En la simulación se oculta un acto bajo la apariencia de otro; en el fraude, el deudor enajena o grava bienes en perjuicio de sus acreedores. Pueden darse juntos: la venta simulada de la camioneta al cuñado para evitar el embargo.',
    legalRef: 'Cuadro sinóptico U2 — Defectos de los actos jurídicos',
  }),
  mc({
    id: 'u2-mc-16',
    topic: 'Autarquía y autonomía',
    difficulty: 2,
    firstMidterm: true,
    prompt: '¿Qué tiene un ente autónomo que no tiene uno sólo autárquico?',
    answer: 'La facultad de dictar sus propias normas',
    distractors: [
      'Personalidad jurídica y patrimonio propios',
      'La capacidad de administrarse a sí mismo',
      'Un presupuesto asignado por el Congreso',
    ],
    at: 3,
    explanation:
      'Autarquía: el ente se administra a sí mismo dentro de normas que le dan. Autonomía: además dicta sus propias normas. Las universidades nacionales (art. 75 inc. 19 CN) y los municipios tienen autonomía desde la reforma de 1994.',
    legalRef: 'Art. 75 inc. 19 y art. 123 CN; notas de clase U2',
  }),
];
