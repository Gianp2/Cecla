import gastronomiaImg from '../assets/images/taller_gastronomia_servicios_1794782739119.jpg';
import informaticaImg from '../assets/images/taller_informatica_digital_1794782739947.jpg';
import instalacionesImg from '../assets/images/taller_instalaciones_electricidad_1794782739015.jpg';
import institucionImg from '../assets/images/institucion_formacion_practica_1794782738064.jpg';
import metalmecanicaImg from '../assets/images/taller_metalmecanica_soldadura_1794782738741.jpg';
import type {
  CourseCategory,
  CourseItem,
  TrainingAreaInfo,
} from '../types/institution';

export const COURSE_CATEGORIES: Array<'Todas' | CourseCategory> = [
  'Todas',
  'Metalmecánica e industria',
  'Construcción e instalaciones',
  'Gastronomía',
  'Informática y administración',
  'Diseño, estética y oficios creativos',
  'Servicios',
];

export const TRAINING_AREAS_OVERVIEW: TrainingAreaInfo[] = [
  {
    category: 'Metalmecánica e industria',
    summary:
      'Tornería, soldadura básica, operación de soldadoras MIG-MAG y TIG y aplicación de pintura en máquinas e implementos agrícolas.',
    image: metalmecanicaImg,
    imageAlt: 'Taller metalmecánico de capacitación laboral en oficios',
  },
  {
    category: 'Construcción e instalaciones',
    summary:
      'Albañilería, instalaciones de gas en unidades unifuncionales, electricidad en inmuebles y mantenimiento de aire acondicionado.',
    image: instalacionesImg,
    imageAlt: 'Tablero técnico de instalaciones eléctricas y sanitarias',
  },
  {
    category: 'Gastronomía',
    summary:
      'Capacitaciones laborales en decoración de tortas, elaboración de bocaditos dulces y salados y dulces y conservas artesanales.',
    image: gastronomiaImg,
    imageAlt: 'Aula taller de gastronomía y elaboración artesanal',
  },
  {
    category: 'Informática y administración',
    summary:
      'Informática orientada a tareas administrativas, secretariado administrativo, liquidación de sueldos e impuestos y diseño asistido CAD.',
    image: informaticaImg,
    imageAlt: 'Sala de informática y formación administrativa digital',
  },
  {
    category: 'Diseño, estética y oficios creativos',
    summary:
      'Capacitaciones en auxiliar de peluquería, maquillaje facial y confección textil (modista/o).',
    image: institucionImg,
    imageAlt: 'Práctica de oficios guiada por docente en CECLA N.º 111',
  },
  {
    category: 'Servicios',
    summary: 'Formación profesional en atención de salón y servicio gastronómico.',
    image: gastronomiaImg,
    imageAlt: 'Espacio de capacitación en servicios de salón',
  },
];

/**
 * Catálogo oficial de cursos de CECLA N.º 111 (extraído de planilla institucional).
 * Nota: El registro 20 de la planilla (docente Duca Jorge) figura sin denominación
 * ni familia profesional asignada, por lo que no se publica como tarjeta de curso.
 */
export const COURSES_DATA: CourseItem[] = [
  // 1. Metalmecánica e industria
  {
    id: 'tornero',
    name: 'Tornero',
    shortDescription:
      'Formación en conformación de piezas por arranque de viruta y operación de torno en taller.',
    fullDescription:
      'Trayecto de la familia profesional Conformación de piezas por arranque de viruta orientado al aprendizaje práctico de tornería y mecanizado en taller.',
    category: 'Metalmecánica e industria',
    professionalFamily: 'Conformación de piezas por arranque de viruta',
    instructor: 'Montes Miguel Ángel',
    duration: '450 hs cátedra',
    development: 'Anual',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: metalmecanicaImg,
    imageAlt: 'Taller metalmecánico para formación en tornería',
    isIllustrativeImage: true,
  },
  {
    id: 'soldador-basico',
    name: 'Soldador Básico',
    shortDescription:
      'Capacitación en técnicas fundamentales de soldadura, preparación de piezas y seguridad en taller.',
    fullDescription:
      'Formación de la familia profesional Soldadura enfocada en el dominio de uniones metálicas básicas, manejo de equipos y criterios de seguridad.',
    category: 'Metalmecánica e industria',
    professionalFamily: 'Soldadura',
    instructor: 'Pineda Mario Enfemio',
    duration: '300 hs cátedra',
    development: 'Anual',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: metalmecanicaImg,
    imageAlt: 'Puesto de soldadura en taller industrial',
    isIllustrativeImage: true,
  },
  {
    id: 'operador-soldadoras-mig-mag-tig',
    name: 'Operador de Soldadoras MIG-MAG y TIG',
    shortDescription:
      'Práctica especializada en procesos de soldadura MIG-MAG y TIG aplicados al ámbito metalmecánico.',
    fullDescription:
      'Capacitación de la familia profesional Soldadura orientada a la regulación y operación técnica de equipos MIG-MAG y TIG.',
    category: 'Metalmecánica e industria',
    professionalFamily: 'Soldadura',
    instructor: 'González Wilhjelm Arnaldo Javier',
    duration: '150 hs cátedra',
    development: 'Ambos cuatrimestres',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: metalmecanicaImg,
    imageAlt: 'Equipamiento para soldadura MIG-MAG y TIG en taller',
    isIllustrativeImage: true,
  },
  {
    id: 'aplicacion-pintura-maquinas-implementos-agricolas',
    name: 'Cap. Lab. en Aplicación de Pintura en Máquinas e Implementos Agrícolas',
    shortDescription:
      'Capacitación laboral en preparación de superficies y aplicación de pintura en maquinaria agrícola.',
    fullDescription:
      'Propuesta orientada a técnicas de alistamiento, protección y aplicación de pintura industrial en máquinas e implementos agrícolas de la región.',
    category: 'Metalmecánica e industria',
    instructor: 'A confirmar',
    duration: '160 hs cátedra',
    development: '1.º cuatrimestre',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: metalmecanicaImg,
    imageAlt: 'Taller orientado al sector metalmecánico y agrícola',
    isIllustrativeImage: true,
  },

  // 2. Construcción e instalaciones
  {
    id: 'albanil',
    name: 'Albañil',
    shortDescription:
      'Formación en técnicas constructivas de base húmeda, mampostería, revoques y tareas de obra.',
    fullDescription:
      'Trayecto de la familia profesional Construcciones de base húmeda orientado al desempeño práctico en tareas generales de albañilería.',
    category: 'Construcción e instalaciones',
    professionalFamily: 'Construcciones de base húmeda',
    instructor: 'Sacchi Ezequiel',
    duration: '420 hs cátedra',
    development: '1.º cuatrimestre',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: institucionImg,
    imageAlt: 'Práctica de construcción y oficios en taller',
    isIllustrativeImage: true,
  },
  {
    id: 'gasista-unidades-unifuncionales',
    name: 'Gasista de Unidades Unifuncionales',
    shortDescription:
      'Capacitación en trazado, montaje y normativa vigente para instalaciones domiciliarias de gas.',
    fullDescription:
      'Formación anual de la familia profesional Instalaciones sanitarias y de gas enfocada en el proyecto y ejecución de instalaciones en unidades unifuncionales.',
    category: 'Construcción e instalaciones',
    professionalFamily: 'Instalaciones sanitarias y de gas',
    instructor: 'Iturra Ruben',
    duration: '606 hs cátedra',
    development: 'Anual',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: instalacionesImg,
    imageAlt: 'Panel técnico de instalaciones sanitarias y de gas',
    isIllustrativeImage: true,
  },
  {
    id: 'auxiliar-instalacion-mantenimiento-aire-acondicionado',
    name: 'Auxiliar en Instalación y Mantenimiento de Aire Acondicionado',
    shortDescription:
      'Principios técnicos para el montaje, revisión y mantenimiento de equipos de climatización.',
    fullDescription:
      'Capacitación anual de la familia profesional Climatización orientada al acompañamiento técnico en instalación y servicio de sistemas de aire acondicionado.',
    category: 'Construcción e instalaciones',
    professionalFamily: 'Climatización',
    instructor: 'Delgado Joel Eliseo',
    duration: '400 hs cátedra',
    development: 'Anual',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: instalacionesImg,
    imageAlt: 'Instrumental técnico de climatización e instalaciones',
    isIllustrativeImage: true,
  },
  {
    id: 'electricista-en-inmuebles',
    name: 'Electricista en Inmuebles',
    shortDescription:
      'Tendido eléctrico en viviendas y edificios, tableros de protección y seguridad eléctrica.',
    fullDescription:
      'Formación integral de la familia profesional Utilización de energía eléctrica domiciliaria para el diseño, montaje y mantenimiento de instalaciones eléctricas en inmuebles.',
    category: 'Construcción e instalaciones',
    professionalFamily: 'Utilización de energía eléctrica domiciliaria',
    instructor: 'Reinozo Daniel Adrian',
    duration: '850 hs cátedra',
    development: '1.º cuatrimestre',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: instalacionesImg,
    imageAlt: 'Tablero didáctico de instalaciones eléctricas en inmuebles',
    isIllustrativeImage: true,
  },

  // 3. Gastronomía
  {
    id: 'decoracion-de-tortas',
    name: 'Capacitación Laboral en Decoración de Tortas',
    shortDescription:
      'Técnicas de armado, cubiertas, manejo de manga y terminaciones decorativas en pastelería.',
    fullDescription:
      'Capacitación de la familia profesional Gastronomía orientada a técnicas artesanales de cobertura, montaje y decoración de tortas.',
    category: 'Gastronomía',
    professionalFamily: 'Gastronomía',
    instructor: 'Santos Verónica Graciela',
    duration: '160 hs cátedra',
    development: '1.º cuatrimestre',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: gastronomiaImg,
    imageAlt: 'Aula taller de gastronomía y pastelería',
    isIllustrativeImage: true,
  },
  {
    id: 'elaboracion-bocaditos-dulces-salados',
    name: 'Capacitación Laboral en Elaboración de bocaditos dulces y salados',
    shortDescription:
      'Preparación práctica de bocaditos dulces y salados para eventos y emprendimientos gastronómicos.',
    fullDescription:
      'Formación de la familia profesional Gastronomía dedicada a recetas, técnicas de cocción, presentación e higiene en elaboración de bocaditos.',
    category: 'Gastronomía',
    professionalFamily: 'Gastronomía',
    instructor: 'Santos Verónica Graciela',
    duration: '120 hs cátedra',
    development: '1.º cuatrimestre',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: gastronomiaImg,
    imageAlt: 'Mesada de trabajo en aula taller gastronómica',
    isIllustrativeImage: true,
  },
  {
    id: 'elaboracion-artesanal-dulces-conservas',
    name: 'Cap. Lab. en Elaboración artesanal de dulces y conservas',
    shortDescription:
      'Métodos artesanales de cocción, envasado seguro y elaboración de dulces y conservas.',
    fullDescription:
      'Capacitación de la familia profesional Gastronomía enfocada en buenas prácticas de manufactura, esterilización y conservación artesanal de alimentos.',
    category: 'Gastronomía',
    professionalFamily: 'Gastronomía',
    instructor: 'Santos Verónica Graciela',
    duration: '180 hs cátedra',
    development: '1.º cuatrimestre',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: gastronomiaImg,
    imageAlt: 'Práctica de elaboración de conservas y dulces en taller',
    isIllustrativeImage: true,
  },

  // 4. Informática y administración
  {
    id: 'informatica-tareas-administrativas',
    name: 'Capacitación Laboral en Informática: Orientada a Tareas Administrativas',
    shortDescription:
      'Uso práctico de herramientas informáticas aplicadas a la gestión de oficina y documentos.',
    fullDescription:
      'Capacitación de la familia profesional Administración/Gestión de las organizaciones orientada al dominio de utilitarios digitales para tareas administrativas.',
    category: 'Informática y administración',
    professionalFamily: 'Administración/Gestión de las organizaciones',
    instructor: 'Perassi Fabricio',
    duration: '120 hs cátedra',
    development: '1.º cuatrimestre',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: informaticaImg,
    imageAlt: 'Sala de informática equipada para capacitación administrativa',
    isIllustrativeImage: true,
  },
  {
    id: 'secretario-administrativo',
    name: 'Secretario/a Administrativo/a',
    shortDescription:
      'Organización de oficina, gestión documental, atención institucional y rutinas administrativas.',
    fullDescription:
      'Formación anual de la familia profesional Administración/Gestión de las organizaciones orientada al desempeño integral en secretaría administrativa.',
    category: 'Informática y administración',
    professionalFamily: 'Administración/Gestión de las organizaciones',
    instructor: 'Sacco Yanina',
    duration: '200 hs cátedra',
    development: 'Anual',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: informaticaImg,
    imageAlt: 'Aula de administración y secretariado',
    isIllustrativeImage: true,
  },
  {
    id: 'liquidacion-sueldos-impuestos',
    name: 'Cap. Lab. en Liquidación de sueldos e impuestos',
    shortDescription:
      'Herramientas prácticas para el cálculo de haberes, cargas laborales y liquidaciones impositivas.',
    fullDescription:
      'Capacitación de la familia profesional Administración/Gestión de las organizaciones enfocada en nociones y procedimientos de liquidación de sueldos e impuestos.',
    category: 'Informática y administración',
    professionalFamily: 'Administración/Gestión de las organizaciones',
    instructor: 'Arrieta Verónica Soledad',
    duration: '120 hs cátedra',
    development: '1.º cuatrimestre',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: informaticaImg,
    imageAlt: 'Espacio de capacitación contable y administrativa',
    isIllustrativeImage: true,
  },
  {
    id: 'curso-practico-cad',
    name: 'Curso Práctico de CAD-Diseño asistido por computadoras',
    shortDescription:
      'Dibujo técnico digital y confección de planos en entorno CAD asistido por computadora.',
    fullDescription:
      'Formación de la familia profesional Diseño asistido por computadora enfocada en el manejo práctico de herramientas de dibujo y modelado técnico CAD.',
    category: 'Informática y administración',
    professionalFamily: 'Diseño asistido por computadora',
    instructor: 'A confirmar',
    duration: '144 hs cátedra',
    development: '1.º cuatrimestre',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: informaticaImg,
    imageAlt: 'Puesto de trabajo para diseño asistido por computadora CAD',
    isIllustrativeImage: true,
  },

  // 5. Diseño, estética y oficios creativos
  {
    id: 'auxiliar-de-peluqueria',
    name: 'Auxiliar de Peluquería',
    shortDescription:
      'Prácticas de estética capilar, cuidado del cabello, corte, peinado y atención en salón.',
    fullDescription:
      'Trayecto anual de la familia profesional Estética capilar orientado a técnicas básicas e higiene profesional en servicios de peluquería.',
    category: 'Diseño, estética y oficios creativos',
    professionalFamily: 'Estética capilar',
    instructor: 'Falzetti Jaquelina',
    duration: '400 hs cátedra',
    development: 'Anual',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: institucionImg,
    imageAlt: 'Capacitación práctica de estética capilar',
    isIllustrativeImage: true,
  },
  {
    id: 'maquillaje-facial',
    name: 'Capacitación Laboral en Maquillaje Facial',
    shortDescription:
      'Preparación de la piel, colorimetría, higiene de herramientas y técnicas de maquillaje social.',
    fullDescription:
      'Capacitación de la familia profesional Estética facial y corporal orientada a la aplicación profesional de maquillaje facial.',
    category: 'Diseño, estética y oficios creativos',
    professionalFamily: 'Estética facial y corporal',
    instructor: 'Iñiguez Karina Trinidad',
    duration: '220 hs cátedra',
    development: '1.º cuatrimestre',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: institucionImg,
    imageAlt: 'Espacio de formación en maquillaje y estética facial',
    isIllustrativeImage: true,
  },
  {
    id: 'modista-modisto',
    name: 'Modista/o',
    shortDescription:
      'Trazado de moldería, corte, manejo de máquinas y confección integral de indumentaria.',
    fullDescription:
      'Formación anual de la familia profesional Confección textil orientada al diseño de moldes, corte y confección de prendas.',
    category: 'Diseño, estética y oficios creativos',
    professionalFamily: 'Confección textil',
    instructor: 'Dure Sandra',
    duration: '670 hs cátedra',
    development: 'Anual',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: institucionImg,
    imageAlt: 'Taller práctico de confección textil',
    isIllustrativeImage: true,
  },

  // 6. Servicios
  {
    id: 'mozo-camarero-de-salon',
    name: 'Mozo/Camarero de salón',
    shortDescription:
      'Atención al cliente, armado de salón, protocolo de servicio de mesa y trabajo gastronómico.',
    fullDescription:
      'Trayecto anual de la familia profesional Camarero de salón orientado al servicio profesional en salones gastronómicos y eventos.',
    category: 'Servicios',
    professionalFamily: 'Camarero de salón',
    instructor: 'Beltramone Mario Ángel',
    duration: '410 hs cátedra',
    development: 'Anual',
    shift: 'Turno Noche',
    modality: 'Presencial',
    status: 'vigente_confirmado',
    image: gastronomiaImg,
    imageAlt: 'Capacitación práctica en servicio y atención de salón',
    isIllustrativeImage: true,
  },
];

/**
 * Cursos vigentes confirmados: únicamente estos se muestran en la página pública.
 */
export function getConfirmedCourses(): CourseItem[] {
  return COURSES_DATA.filter((course) => course.status === 'vigente_confirmado');
}

/**
 * Cursos históricos o pendientes de confirmación para el ciclo actual.
 */
export function getHistoricalOrPendingCourses(): CourseItem[] {
  return COURSES_DATA.filter((course) => course.status === 'historico_pendiente');
}
