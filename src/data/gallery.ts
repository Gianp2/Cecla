import heroTallerImg from '../assets/images/hero_taller_oficios_1794782738120.jpg';
import institucionPracticaImg from '../assets/images/institucion_formacion_practica_1794782738064.jpg';
import metalmecanicaImg from '../assets/images/taller_metalmecanica_soldadura_1794782738741.jpg';
import instalacionesImg from '../assets/images/taller_instalaciones_electricidad_1794782739015.jpg';
import gastronomiaImg from '../assets/images/taller_gastronomia_servicios_1794782739119.jpg';
import informaticaImg from '../assets/images/taller_informatica_digital_1794782739947.jpg';
import type { GalleryCategory, GalleryItem } from '../types/institution';

export const GALLERY_CATEGORIES: Array<'Todas' | GalleryCategory> = [
  'Todas',
  'Talleres y capacitaciones',
  'Estudiantes y docentes',
  'Instalaciones',
  'Trabajos realizados',
  'Eventos institucionales',
  'Entregas de certificados',
];

/**
 * Archivo editable de la galería institucional.
 * Para actualizar con fotografías reales de CECLA N.º 111:
 * reemplazar el campo `image`, actualizar `imageAlt` y marcar `isRealInstitutionalPhoto: true`.
 */
export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal-talleres',
    title: 'Talleres y capacitaciones en oficios',
    description:
      'Entornos de práctica técnica orientados al manejo de herramientas y equipamiento específico.',
    category: 'Talleres y capacitaciones',
    image: heroTallerImg,
    imageAlt: 'Taller técnico de capacitación en oficios',
    isRealInstitutionalPhoto: false,
  },
  {
    id: 'gal-estudiantes-docentes',
    title: 'Estudiantes y docentes en práctica',
    description:
      'Instancias de acompañamiento docente y aprendizaje práctico junto a los grupos de cursado.',
    category: 'Estudiantes y docentes',
    image: institucionPracticaImg,
    imageAlt: 'Instructor acompañando a estudiantes en prácticas de taller',
    isRealInstitutionalPhoto: false,
  },
  {
    id: 'gal-instalaciones',
    title: 'Instalaciones y aulas equipadas',
    description:
      'Espacios formativos acondicionados para el desarrollo de las diferentes especialidades.',
    category: 'Instalaciones',
    image: gastronomiaImg,
    imageAlt: 'Aula taller equipada para prácticas formativas',
    isRealInstitutionalPhoto: false,
  },
  {
    id: 'gal-trabajos',
    title: 'Trabajos realizados en taller',
    description:
      'Montajes, prácticas y producciones desarrolladas por quienes participan de cada trayecto.',
    category: 'Trabajos realizados',
    image: instalacionesImg,
    imageAlt: 'Tablero de prácticas e instalaciones técnicas realizadas en taller',
    isRealInstitutionalPhoto: false,
  },
  {
    id: 'gal-eventos',
    title: 'Eventos institucionales y muestras',
    description:
      'Jornadas abiertas, encuentros educativos y actividades junto a la comunidad de Las Parejas.',
    category: 'Eventos institucionales',
    image: informaticaImg,
    imageAlt: 'Sala de informática durante actividad formativa',
    isRealInstitutionalPhoto: false,
  },
  {
    id: 'gal-certificados',
    title: 'Entregas de certificados',
    description:
      'Cierres de ciclo lectivo y reconocimiento al esfuerzo de quienes finalizan su capacitación.',
    category: 'Entregas de certificados',
    image: metalmecanicaImg,
    imageAlt: 'Estación de trabajo y equipamiento de taller técnico',
    isRealInstitutionalPhoto: false,
  },
];
