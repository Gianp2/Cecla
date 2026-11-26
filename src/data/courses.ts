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
      'Trayectos orientados al mecanizado, soldadura, interpretación de planos, CNC y climatización.',
    image: metalmecanicaImg,
    imageAlt: 'Taller metalmecánico de capacitación laboral en oficios',
  },
  {
    category: 'Construcción e instalaciones',
    summary:
      'Capacitaciones en instalaciones eléctricas, sanitarias y de gas, construcción en seco y mantenimiento.',
    image: instalacionesImg,
    imageAlt: 'Tablero técnico de instalaciones eléctricas y sanitarias',
  },
  {
    category: 'Gastronomía',
    summary:
      'Formación práctica en cocina, panificación, facturería, pastelería y elaboración artesanal.',
    image: gastronomiaImg,
    imageAlt: 'Aula taller de gastronomía y panificación artesanal',
  },
  {
    category: 'Informática y administración',
    summary:
      'Herramientas digitales, gestión administrativa, comunicación en redes y servicio técnico.',
    image: informaticaImg,
    imageAlt: 'Sala de informática y formación administrativa digital',
  },
  {
    category: 'Diseño, estética y oficios creativos',
    summary:
      'Oficios textiles, producciones artesanales, estética personal y trabajos de confección.',
    image: institucionImg,
    imageAlt: 'Práctica de oficios creativos guiada por instructor',
  },
  {
    category: 'Servicios',
    summary:
      'Formación orientada al acompañamiento comunitario, cuidados y comunicación.',
    image: institucionImg,
    imageAlt: 'Espacio de capacitación en servicios y comunicación',
  },
];

/**
 * Catálogo editable de cursos de CECLA N.º 111.
 *
 * REGLA EDITORIAL ESTRICTA:
 * - Los cursos documentados pertenecen a ofertas publicadas en distintos años.
 * - NO asumir que todos se dictan actualmente.
 * - En la página pública (`getConfirmedCourses()`) se muestran ÚNICAMENTE los cursos
 *   con `status: 'vigente_confirmado'`.
 * - Para publicar un curso confirmado para el ciclo actual: cambiar su `status` a
 *   `'vigente_confirmado'` y completar solo los datos verificados (`duration`,
 *   `schedule`, `requirements`, `certificationNote`), sin inventar cupos, aranceles
 *   ni fechas no confirmadas.
 */
export const COURSES_DATA: CourseItem[] = [
  // 1. Metalmecánica e industria
  {
    id: 'torneria',
    name: 'Tornería',
    shortDescription:
      'Mecanizado básico de piezas metálicas, manejo de torno e instrumentos de medición.',
    fullDescription:
      'Capacitación orientada a las operaciones fundamentales de tornería, medición dimensional y criterios de seguridad en taller.',
    category: 'Metalmecánica e industria',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: metalmecanicaImg,
    imageAlt: 'Ambiente formativo: torno y mecanizado en taller metalmecánico',
    isIllustrativeImage: true,
  },
  {
    id: 'soldadura',
    name: 'Soldadura',
    shortDescription:
      'Técnicas de unión de metales, preparación de piezas y seguridad en taller.',
    fullDescription:
      'Capacitación enfocada en procesos de soldadura, corte de materiales y uso adecuado de elementos de protección personal.',
    category: 'Metalmecánica e industria',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: metalmecanicaImg,
    imageAlt: 'Ambiente formativo: puesto de soldadura y protección industrial',
    isIllustrativeImage: true,
  },
  {
    id: 'mecanizado',
    name: 'Mecanizado',
    shortDescription:
      'Operaciones de mecanizado convencional y ajuste de piezas metálicas.',
    fullDescription:
      'Capacitación orientada al trabajo con máquinas herramienta, control dimensional y procesos de manufactura mecánica.',
    category: 'Metalmecánica e industria',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: metalmecanicaImg,
    imageAlt: 'Ambiente formativo: piezas mecanizadas en banco de taller',
    isIllustrativeImage: true,
  },
  {
    id: 'interpretacion-de-planos',
    name: 'Interpretación de planos',
    shortDescription:
      'Lectura técnica de croquis, vistas, tolerancias y simbología industrial.',
    fullDescription:
      'Capacitación orientada a la comprensión de documentación gráfica técnica aplicada a talleres e industria.',
    category: 'Metalmecánica e industria',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: institucionImg,
    imageAlt: 'Ambiente formativo: lectura de planos técnicos en aula taller',
    isIllustrativeImage: true,
  },
  {
    id: 'operacion-tornos-cnc',
    name: 'Operación de tornos CNC',
    shortDescription:
      'Introducción al manejo y control de tornos de control numérico computarizado.',
    fullDescription:
      'Capacitación vinculada a la programación básica, puesta a punto y operación segura de equipamiento CNC.',
    category: 'Metalmecánica e industria',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: metalmecanicaImg,
    imageAlt: 'Ambiente formativo: equipamiento de mecanizado industrial',
    isIllustrativeImage: true,
  },
  {
    id: 'montaje-acondicionamiento-aire',
    name: 'Montaje de equipos de acondicionamiento de aire',
    shortDescription:
      'Principios técnicos de montaje, conexión y mantenimiento de equipos de climatización.',
    fullDescription:
      'Capacitación enfocada en buenas prácticas de instalación, control y mantenimiento básico de unidades de aire acondicionado.',
    category: 'Metalmecánica e industria',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: instalacionesImg,
    imageAlt: 'Ambiente formativo: instrumental técnico y medición en taller',
    isIllustrativeImage: true,
  },

  // 2. Construcción e instalaciones
  {
    id: 'instalaciones-electricas-domiciliarias',
    name: 'Instalaciones eléctricas domiciliarias',
    shortDescription:
      'Tendido eléctrico en viviendas, tableros de protección y seguridad eléctrica.',
    fullDescription:
      'Capacitación orientada al armado de circuitos domiciliarios, cálculos básicos y criterios de seguridad.',
    category: 'Construcción e instalaciones',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: instalacionesImg,
    imageAlt: 'Ambiente formativo: tablero didáctico de instalaciones eléctricas',
    isIllustrativeImage: true,
  },
  {
    id: 'instalaciones-sanitarias',
    name: 'Instalaciones sanitarias',
    shortDescription:
      'Tendido y mantenimiento de redes domiciliarias de agua y desagües.',
    fullDescription:
      'Capacitación enfocada en la interpretación de instalaciones sanitarias, unión de cañerías y colocación de artefactos.',
    category: 'Construcción e instalaciones',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: instalacionesImg,
    imageAlt: 'Ambiente formativo: práctica de instalaciones sanitarias',
    isIllustrativeImage: true,
  },
  {
    id: 'instalaciones-gas-domiciliarias',
    name: 'Instalaciones de gas domiciliarias',
    shortDescription:
      'Criterios técnicos, cañerías, ventilaciones y normas para instalaciones de gas.',
    fullDescription:
      'Capacitación orientada a fundamentos constructivos, seguridad y trazado de instalaciones domiciliarias de gas.',
    category: 'Construcción e instalaciones',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: instalacionesImg,
    imageAlt: 'Ambiente formativo: panel técnico de cañerías domiciliarias',
    isIllustrativeImage: true,
  },
  {
    id: 'construccion-en-seco',
    name: 'Construcción en seco',
    shortDescription:
      'Armado de estructuras livianas, emplacado y terminaciones en obra.',
    fullDescription:
      'Capacitación orientada al montaje de tabiques y cielorrasos con perfilería metálica y placas.',
    category: 'Construcción e instalaciones',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: institucionImg,
    imageAlt: 'Ambiente formativo: capacitación práctica de obra',
    isIllustrativeImage: true,
  },
  {
    id: 'mantenimiento-de-edificios',
    name: 'Mantenimiento de edificios',
    shortDescription:
      'Tareas preventivas y correctivas generales para instalaciones edilicias.',
    fullDescription:
      'Capacitación orientada a la conservación básica de inmuebles e instalaciones de uso cotidiano.',
    category: 'Construcción e instalaciones',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: institucionImg,
    imageAlt: 'Ambiente formativo: herramientas para mantenimiento edilicio',
    isIllustrativeImage: true,
  },

  // 3. Gastronomía
  {
    id: 'gastronomia',
    name: 'Gastronomía',
    shortDescription:
      'Técnicas culinarias base, organización de cocina y manipulación higiénica.',
    fullDescription:
      'Capacitación orientada a preparaciones culinarias, buenas prácticas de higiene y trabajo en cocina.',
    category: 'Gastronomía',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: gastronomiaImg,
    imageAlt: 'Ambiente formativo: aula taller gastronómica con mesadas de acero',
    isIllustrativeImage: true,
  },
  {
    id: 'panaderia',
    name: 'Panadería',
    shortDescription:
      'Elaboración artesanal de panificados, amasado, fermentación y horneado.',
    fullDescription:
      'Capacitación enfocada en masas básicas, procesos de fermentación y elaboración de productos de panadería.',
    category: 'Gastronomía',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: gastronomiaImg,
    imageAlt: 'Ambiente formativo: taller de panificación y cocina',
    isIllustrativeImage: true,
  },
  {
    id: 'factureria',
    name: 'Facturería',
    shortDescription:
      'Preparación de masas laminadas, rellenos y piezas tradicionales de facturería.',
    fullDescription:
      'Capacitación enfocada en técnicas de empaste, laminado, horneado y terminación de facturas.',
    category: 'Gastronomía',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: gastronomiaImg,
    imageAlt: 'Ambiente formativo: prácticas de pastelería y panificación',
    isIllustrativeImage: true,
  },
  {
    id: 'decoracion-de-tortas',
    name: 'Decoración de tortas',
    shortDescription:
      'Armado, cobertura y técnicas decorativas para repostería artesanal.',
    fullDescription:
      'Capacitación enfocada en terminaciones, manejo de manga, cubiertas y presentación de tortas.',
    category: 'Gastronomía',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: gastronomiaImg,
    imageAlt: 'Ambiente formativo: mesada de trabajo para repostería',
    isIllustrativeImage: true,
  },
  {
    id: 'elaboracion-de-conservas',
    name: 'Elaboración de conservas',
    shortDescription:
      'Métodos seguros de envasado, conservación de alimentos y bromatología básica.',
    fullDescription:
      'Capacitación orientada a la elaboración higiénica de conservas dulces y saladas para consumo o emprendimiento.',
    category: 'Gastronomía',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: gastronomiaImg,
    imageAlt: 'Ambiente formativo: taller gastronómico y preparación de alimentos',
    isIllustrativeImage: true,
  },

  // 4. Informática y administración
  {
    id: 'informatica',
    name: 'Informática',
    shortDescription:
      'Uso práctico de herramientas digitales, procesadores de texto y planillas.',
    fullDescription:
      'Capacitación orientada al manejo general de computadora y herramientas informáticas para el ámbito laboral.',
    category: 'Informática y administración',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: informaticaImg,
    imageAlt: 'Ambiente formativo: sala de informática con computadoras',
    isIllustrativeImage: true,
  },
  {
    id: 'administracion',
    name: 'Administración',
    shortDescription:
      'Gestión administrativa básica, organización documental y tareas de oficina.',
    fullDescription:
      'Capacitación enfocada en rutinas administrativas, documentación comercial y organización de tareas.',
    category: 'Informática y administración',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: informaticaImg,
    imageAlt: 'Ambiente formativo: capacitación administrativa en aula equipada',
    isIllustrativeImage: true,
  },
  {
    id: 'edicion-imagenes-digitales',
    name: 'Edición de imágenes digitales',
    shortDescription:
      'Retoque visual, composición básica y preparación de piezas digitales.',
    fullDescription:
      'Capacitación orientada a herramientas de edición fotográfica y gráfica digital.',
    category: 'Informática y administración',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: informaticaImg,
    imageAlt: 'Ambiente formativo: puesto de informática para edición digital',
    isIllustrativeImage: true,
  },
  {
    id: 'marketing-online',
    name: 'Marketing online',
    shortDescription:
      'Estrategias digitales básicas para visibilizar proyectos y comercios locales.',
    fullDescription:
      'Capacitación orientada a la comunicación y promoción digital de productos y servicios.',
    category: 'Informática y administración',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: informaticaImg,
    imageAlt: 'Ambiente formativo: formación digital en sala de computación',
    isIllustrativeImage: true,
  },
  {
    id: 'administracion-redes-sociales',
    name: 'Administración de redes sociales',
    shortDescription:
      'Organización de contenidos y gestión cotidiana de canales sociales.',
    fullDescription:
      'Capacitación enfocada en la planificación y mantenimiento de perfiles comerciales e institucionales.',
    category: 'Informática y administración',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: informaticaImg,
    imageAlt: 'Ambiente formativo: aula de herramientas digitales',
    isIllustrativeImage: true,
  },
  {
    id: 'reparacion-de-celulares',
    name: 'Reparación de celulares',
    shortDescription:
      'Diagnóstico técnico, desarme seguro y mantenimiento de telefonía móvil.',
    fullDescription:
      'Capacitación orientada a la detección de fallas comunes y manejo de instrumental de banco.',
    category: 'Informática y administración',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: instalacionesImg,
    imageAlt: 'Ambiente formativo: banco de trabajo técnico e instrumental',
    isIllustrativeImage: true,
  },

  // 5. Diseño, estética y oficios creativos
  {
    id: 'confeccion-textil',
    name: 'Confección textil',
    shortDescription:
      'Moldería base, corte y manejo de máquinas para confección de prendas.',
    fullDescription:
      'Capacitación enfocada en técnicas de costura, trazado de moldes y armado de indumentaria.',
    category: 'Diseño, estética y oficios creativos',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: institucionImg,
    imageAlt: 'Ambiente formativo: capacitación práctica de oficio',
    isIllustrativeImage: true,
  },
  {
    id: 'producciones-artesanales',
    name: 'Producciones artesanales',
    shortDescription:
      'Elaboración de piezas artesanales con enfoque creativo y productivo.',
    fullDescription:
      'Capacitación orientada al manejo de materiales, terminaciones y desarrollo de objetos artesanales.',
    category: 'Diseño, estética y oficios creativos',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: institucionImg,
    imageAlt: 'Ambiente formativo: taller de trabajo artesanal',
    isIllustrativeImage: true,
  },
  {
    id: 'maquillaje-facial',
    name: 'Maquillaje facial',
    shortDescription:
      'Preparación de la piel, colorimetría y técnicas de maquillaje social.',
    fullDescription:
      'Capacitación enfocada en higiene de materiales, uso de herramientas y aplicación profesional.',
    category: 'Diseño, estética y oficios creativos',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: institucionImg,
    imageAlt: 'Ambiente formativo: espacio formativo práctico',
    isIllustrativeImage: true,
  },
  {
    id: 'estetica-capilar',
    name: 'Estética capilar',
    shortDescription:
      'Cuidado del cabello, corte, peinado e higiene en servicios de peluquería.',
    fullDescription:
      'Capacitación orientada a prácticas de atención y técnicas capilares básicas.',
    category: 'Diseño, estética y oficios creativos',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: institucionImg,
    imageAlt: 'Ambiente formativo: capacitación práctica guiada por docente',
    isIllustrativeImage: true,
  },
  {
    id: 'reparacion-de-calzado',
    name: 'Reparación de calzado',
    shortDescription:
      'Oficio artesanal orientado al arreglo, pegado, costura y renovación de calzado.',
    fullDescription:
      'Capacitación enfocada en herramientas, materiales y técnicas de compostura de calzado.',
    category: 'Diseño, estética y oficios creativos',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: institucionImg,
    imageAlt: 'Ambiente formativo: trabajo manual en banco de taller',
    isIllustrativeImage: true,
  },

  // 6. Servicios
  {
    id: 'cuidados-gerontologicos',
    name: 'Cuidados gerontológicos',
    shortDescription:
      'Acompañamiento integral y asistencia respetuosa a personas mayores.',
    fullDescription:
      'Capacitación orientada al cuidado responsable, la promoción de la autonomía y el bienestar cotidiano.',
    category: 'Servicios',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: institucionImg,
    imageAlt: 'Ambiente formativo: formación orientada a cuidados y comunidad',
    isIllustrativeImage: true,
  },
  {
    id: 'oratoria',
    name: 'Oratoria',
    shortDescription:
      'Herramientas de expresión oral, claridad comunicativa y presentación en público.',
    fullDescription:
      'Capacitación orientada a fortalecer la comunicación verbal en ámbitos laborales, educativos y comunitarios.',
    category: 'Servicios',
    modality: 'Presencial',
    status: 'historico_pendiente',
    image: informaticaImg,
    imageAlt: 'Ambiente formativo: aula formativa para comunicación',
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
