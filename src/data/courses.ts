import gastronomiaImg from '../assets/images/taller_gastronomia_servicios_1794782739119.jpg';
import informaticaImg from '../assets/images/taller_informatica_digital_1794782739947.jpg';
import instalacionesImg from '../assets/images/taller_instalaciones_electricidad_1794782739015.jpg';
import institucionImg from '../assets/images/institucion_formacion_practica_1794782738064.jpg';
import metalmecanicaImg from '../assets/images/taller_metalmecanica_soldadura_1794782738741.jpg';
import type { CourseCategory, CourseItem } from '../types/institution';

export const COURSE_CATEGORIES: Array<'Todas' | CourseCategory> = [
  'Todas',
  'Metalmecánica e Industria',
  'Construcción e Instalaciones',
  'Gastronomía y Servicios',
  'Administración y Tecnología',
  'Estética y Bienestar',
  'Oficios y Cuidados',
];

/**
 * Catálogo editable de capacitaciones.
 * IMPORTANTE:
 * - El listado base refleja áreas de referencia históricas publicadas por el Gobierno de Santa Fe.
 * - No se asume que todos los cursos se dicten en el ciclo actual ni se inventan fechas, cupos o duraciones.
 * - Para ocultar o habilitar un curso según la oferta vigente confirmada, cambiar `active: true | false`.
 * - Para publicar detalles confirmados, completar `duration`, `schedule`, `requirements` y `enrollmentStatus`.
 */
export const COURSES_DATA: CourseItem[] = [
  {
    id: 'torneria',
    name: 'Tornería',
    shortDescription:
      'Capacitación orientada al mecanizado de piezas metálicas, lectura de planos e instrumentos de precisión.',
    fullDescription:
      'Trayecto formativo enfocado en las operaciones fundamentales de torno paralelo, medición dimensional, interpretación de planos técnicos y normas de seguridad en taller metalmecánico.',
    category: 'Metalmecánica e Industria',
    modality: 'Presencial',
    active: true,
    enrollmentStatus: 'a_confirmar',
    isHistoricalReference: true,
    image: metalmecanicaImg,
    imageAlt: 'Imagen ilustrativa de torno paralelo y piezas mecanizadas en taller metalmecánico',
    isIllustrativeImage: true,
  },
  {
    id: 'soldadura',
    name: 'Soldadura',
    shortDescription:
      'Prácticas de unión de metales, preparación de materiales y técnicas de seguridad industrial.',
    fullDescription:
      'Formación orientada al dominio de procesos de soldadura, corte de materiales, interpretación básica de uniones estructurales y uso adecuado de elementos de protección personal.',
    category: 'Metalmecánica e Industria',
    modality: 'Presencial',
    active: true,
    enrollmentStatus: 'a_confirmar',
    isHistoricalReference: true,
    image: metalmecanicaImg,
    imageAlt: 'Imagen ilustrativa de puesto de soldadura con máscara protectora y guantes de cuero',
    isIllustrativeImage: true,
  },
  {
    id: 'instalaciones-electricas',
    name: 'Instalaciones eléctricas domiciliarias',
    shortDescription:
      'Diseño, montaje y mantenimiento seguro de circuitos eléctricos en viviendas.',
    fullDescription:
      'Capacitación orientada al tendido eléctrico domiciliario, cálculo básico de cargas, tableros de protección, puesta a tierra y aplicación de criterios de seguridad eléctrica.',
    category: 'Construcción e Instalaciones',
    modality: 'Presencial',
    active: true,
    enrollmentStatus: 'a_confirmar',
    isHistoricalReference: true,
    image: instalacionesImg,
    imageAlt: 'Imagen ilustrativa de tablero didáctico de instalaciones eléctricas domiciliarias',
    isIllustrativeImage: true,
  },
  {
    id: 'instalaciones-gas',
    name: 'Instalaciones de gas domiciliarias',
    shortDescription:
      'Fundamentos técnicos, materiales y criterios reglamentarios para redes domiciliarias de gas.',
    fullDescription:
      'Formación orientada a los conocimientos constructivos, trazado de cañerías, ventilaciones, artefactos y pautas normativas de seguridad en instalaciones domiciliarias de gas.',
    category: 'Construcción e Instalaciones',
    modality: 'Presencial',
    active: true,
    enrollmentStatus: 'a_confirmar',
    isHistoricalReference: true,
    image: instalacionesImg,
    imageAlt: 'Imagen ilustrativa de práctica técnica de cañerías e instalaciones domiciliarias',
    isIllustrativeImage: true,
  },
  {
    id: 'instalaciones-sanitarias',
    name: 'Instalaciones sanitarias',
    shortDescription:
      'Tendido y reparación de redes de agua fría, caliente y desagües domiciliarios.',
    fullDescription:
      'Trayecto orientado a la interpretación de planos sanitarios, unión de cañerías, colocación de griferías y artefactos, y mantenimiento de sistemas sanitarios.',
    category: 'Construcción e Instalaciones',
    modality: 'Presencial',
    active: true,
    enrollmentStatus: 'a_confirmar',
    isHistoricalReference: true,
    image: instalacionesImg,
    imageAlt: 'Imagen ilustrativa de panel de prácticas sanitarias con cañerías y válvulas',
    isIllustrativeImage: true,
  },
  {
    id: 'construccion-en-seco',
    name: 'Construcción en seco',
    shortDescription:
      'Armado de estructuras livianas, emplacado, terminaciones y aislaciones en obra.',
    fullDescription:
      'Capacitación práctica en el montaje de tabiques y cielorrasos con perfilería metálica y placas, tratamiento de juntas y optimización de materiales.',
    category: 'Construcción e Instalaciones',
    modality: 'Presencial',
    active: true,
    enrollmentStatus: 'a_confirmar',
    isHistoricalReference: true,
    image: institucionImg,
    imageAlt: 'Imagen ilustrativa de capacitación técnica y medición en banco de trabajo',
    isIllustrativeImage: true,
  },
  {
    id: 'aire-acondicionado',
    name: 'Aire acondicionado',
    shortDescription:
      'Instalación, diagnóstico básico y mantenimiento de equipos de climatización.',
    fullDescription:
      'Formación orientada a la comprensión del circuito frigorífico, buenas prácticas de montaje de unidades split, vacío, control de presiones y mantenimiento preventivo.',
    category: 'Construcción e Instalaciones',
    modality: 'Presencial',
    active: true,
    enrollmentStatus: 'a_confirmar',
    isHistoricalReference: true,
    image: instalacionesImg,
    imageAlt: 'Imagen ilustrativa de instrumental de medición eléctrica y técnica en taller',
    isIllustrativeImage: true,
  },
  {
    id: 'mantenimiento-edificios',
    name: 'Mantenimiento de edificios',
    shortDescription:
      'Tareas preventivas y correctivas integrales para el cuidado de instalaciones edilicias.',
    fullDescription:
      'Capacitación enfocada en el mantenimiento general de inmuebles: albañilería básica, plomería, electricidad elemental y conservación de espacios comunes.',
    category: 'Construcción e Instalaciones',
    modality: 'Presencial',
    active: true,
    enrollmentStatus: 'a_confirmar',
    isHistoricalReference: true,
    image: institucionImg,
    imageAlt: 'Imagen ilustrativa de herramientas de taller y planos para mantenimiento',
    isIllustrativeImage: true,
  },
  {
    id: 'gastronomia',
    name: 'Gastronomía',
    shortDescription:
      'Elaboración culinaria, manipulación higiénica de alimentos y organización de cocina.',
    fullDescription:
      'Trayecto orientado a técnicas base de cocina, panificación y pastelería, buenas prácticas de manufactura, bromatología aplicada y preparación para emprendimientos gastronómicos.',
    category: 'Gastronomía y Servicios',
    modality: 'Presencial',
    active: true,
    enrollmentStatus: 'a_confirmar',
    isHistoricalReference: true,
    image: gastronomiaImg,
    imageAlt: 'Imagen ilustrativa de taller de gastronomía con mesadas de acero y prácticas culinarias',
    isIllustrativeImage: true,
  },
  {
    id: 'confeccion-textil',
    name: 'Confección textil',
    shortDescription:
      'Moldería, corte, manejo de máquinas de coser y confección de prendas.',
    fullDescription:
      'Capacitación enfocada en el diseño de moldes base, selección de telas, ensamblado de prendas y terminaciones de costura orientadas a la producción independiente o en taller.',
    category: 'Oficios y Cuidados',
    modality: 'Presencial',
    active: true,
    enrollmentStatus: 'a_confirmar',
    isHistoricalReference: true,
    image: institucionImg,
    imageAlt: 'Imagen ilustrativa de formación práctica y trabajo detallado en taller',
    isIllustrativeImage: true,
  },
  {
    id: 'producciones-artesanales',
    name: 'Producciones artesanales',
    shortDescription:
      'Diseño y elaboración de piezas artesanales con enfoque productivo y comercial.',
    fullDescription:
      'Espacio formativo para desarrollar técnicas artesanales, manejo de materiales, terminaciones y criterios básicos para presentar productos en ferias y emprendimientos locales.',
    category: 'Oficios y Cuidados',
    modality: 'Presencial',
    active: true,
    enrollmentStatus: 'a_confirmar',
    isHistoricalReference: true,
    image: gastronomiaImg,
    imageAlt: 'Imagen ilustrativa de elaboración artesanal organizada en taller',
    isIllustrativeImage: true,
  },
  {
    id: 'informatica-administracion',
    name: 'Informática y administración',
    shortDescription:
      'Herramientas ofimáticas, planillas de cálculo y gestión administrativa laboral.',
    fullDescription:
      'Capacitación orientada al uso práctico de procesadores de texto, hojas de cálculo, organización documental y tareas administrativas frecuentes en oficinas y comercios.',
    category: 'Administración y Tecnología',
    modality: 'Presencial',
    active: true,
    enrollmentStatus: 'a_confirmar',
    isHistoricalReference: true,
    image: informaticaImg,
    imageAlt: 'Imagen ilustrativa de aula de informática equipada con computadoras de escritorio',
    isIllustrativeImage: true,
  },
  {
    id: 'marketing-digital',
    name: 'Marketing digital y redes sociales',
    shortDescription:
      'Gestión de comunicación digital y promoción de emprendimientos y comercios.',
    fullDescription:
      'Formación orientada a planificar contenidos, administrar perfiles comerciales en redes sociales y fortalecer la presencia digital de proyectos locales.',
    category: 'Administración y Tecnología',
    modality: 'A confirmar',
    active: true,
    enrollmentStatus: 'a_confirmar',
    isHistoricalReference: true,
    image: informaticaImg,
    imageAlt: 'Imagen ilustrativa de capacitación digital en sala de computación',
    isIllustrativeImage: true,
  },
  {
    id: 'edicion-imagenes',
    name: 'Edición de imágenes digitales',
    shortDescription:
      'Tratamiento visual, retoque y preparación de piezas gráficas digitales.',
    fullDescription:
      'Trayecto orientado a adquirir herramientas de edición fotográfica, composición básica y exportación de imágenes para comunicación institucional o emprendimientos.',
    category: 'Administración y Tecnología',
    modality: 'A confirmar',
    active: true,
    enrollmentStatus: 'a_confirmar',
    isHistoricalReference: true,
    image: informaticaImg,
    imageAlt: 'Imagen ilustrativa de aula informática para edición y herramientas digitales',
    isIllustrativeImage: true,
  },
  {
    id: 'reparacion-celulares',
    name: 'Reparación de celulares',
    shortDescription:
      'Diagnóstico técnico, desarme seguro y mantenimiento de dispositivos móviles.',
    fullDescription:
      'Capacitación centrada en la identificación de fallas habituales de hardware y software en telefonía móvil, uso de instrumental de banco y reposición de componentes.',
    category: 'Administración y Tecnología',
    modality: 'Presencial',
    active: true,
    enrollmentStatus: 'a_confirmar',
    isHistoricalReference: true,
    image: instalacionesImg,
    imageAlt: 'Imagen ilustrativa de banco técnico con instrumental de diagnóstico electrónico',
    isIllustrativeImage: true,
  },
  {
    id: 'estetica-capilar',
    name: 'Estética capilar',
    shortDescription:
      'Técnicas de cuidado capilar, corte, peinado y atención profesional en salón.',
    fullDescription:
      'Formación orientada a los cuidados del cabello, higiene de herramientas, técnicas de peluquería y atención al cliente en servicios de estética.',
    category: 'Estética y Bienestar',
    modality: 'Presencial',
    active: true,
    enrollmentStatus: 'a_confirmar',
    isHistoricalReference: true,
    image: institucionImg,
    imageAlt: 'Imagen ilustrativa de capacitación práctica guiada por docente',
    isIllustrativeImage: true,
  },
  {
    id: 'maquillaje',
    name: 'Maquillaje',
    shortDescription:
      'Preparación de la piel, colorimetría aplicada y técnicas de maquillaje social.',
    fullDescription:
      'Capacitación práctica en cuidados dermatológicos básicos, higiene de materiales, uso de pincelería y realización de maquillaje social y profesional.',
    category: 'Estética y Bienestar',
    modality: 'Presencial',
    active: true,
    enrollmentStatus: 'a_confirmar',
    isHistoricalReference: true,
    image: institucionImg,
    imageAlt: 'Imagen ilustrativa de aprendizaje práctico en aula de capacitación',
    isIllustrativeImage: true,
  },
  {
    id: 'cuidados-gerontologicos',
    name: 'Cuidados gerontológicos',
    shortDescription:
      'Acompañamiento integral, asistencia cotidiana y bienestar de personas mayores.',
    fullDescription:
      'Trayecto orientado a brindar herramientas humanísticas y prácticas para el cuidado responsable de adultos mayores, promoviendo la autonomía, el trato digno y el trabajo interdisciplinario.',
    category: 'Oficios y Cuidados',
    modality: 'Presencial',
    active: true,
    enrollmentStatus: 'a_confirmar',
    isHistoricalReference: true,
    image: institucionImg,
    imageAlt: 'Imagen ilustrativa de formación de adultos en ambiente educativo',
    isIllustrativeImage: true,
  },
];

export function getActiveCourses(): CourseItem[] {
  return COURSES_DATA.filter((course) => course.active);
}
