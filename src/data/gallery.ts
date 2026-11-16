import heroTallerImg from '../assets/images/hero_taller_oficios_1794782738120.jpg';
import institucionPracticaImg from '../assets/images/institucion_formacion_practica_1794782738064.jpg';
import metalmecanicaImg from '../assets/images/taller_metalmecanica_soldadura_1794782738741.jpg';
import instalacionesImg from '../assets/images/taller_instalaciones_electricidad_1794782739015.jpg';
import gastronomiaImg from '../assets/images/taller_gastronomia_servicios_1794782739119.jpg';
import informaticaImg from '../assets/images/taller_informatica_digital_1794782739947.jpg';
import type { GalleryCategory, GalleryItem } from '../types/institution';

export const GALLERY_CATEGORIES: Array<'Todas' | GalleryCategory> = [
  'Todas',
  'Talleres',
  'Estudiantes',
  'Docentes',
  'Instalaciones',
  'Trabajos realizados',
  'Eventos y certificados',
];

/**
 * Archivo editable de la galería institucional.
 * Para incorporar fotografías reales de CECLA N.º 111:
 * 1. Guardar los archivos optimizados (WebP/AVIF/JPG) en /public/images/galeria/
 * 2. Reemplazar el campo `image` y cambiar `isRealInstitutionalPhoto: true`.
 */
export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal-talleres',
    title: 'Talleres de formación en oficios',
    description:
      'Espacios equipados para la práctica técnica en tornería, soldadura y mecánica aplicada.',
    category: 'Talleres',
    image: heroTallerImg,
    imageAlt: 'Imagen ilustrativa de taller técnico de formación laboral con tornos y bancos',
    isRealInstitutionalPhoto: false,
    photoSourceLabel: 'Imagen ilustrativa · Lista para foto real del taller',
  },
  {
    id: 'gal-docentes',
    title: 'Acompañamiento docente en práctica',
    description:
      'Instancias de orientación personalizada junto a instructores en la lectura de planos y uso de instrumental.',
    category: 'Docentes',
    image: institucionPracticaImg,
    imageAlt: 'Imagen ilustrativa de docente explicando planos e instrumentos de medición a estudiantes',
    isRealInstitutionalPhoto: false,
    photoSourceLabel: 'Imagen ilustrativa · Lista para foto real de docentes',
  },
  {
    id: 'gal-estudiantes',
    title: 'Prácticas de informática y gestión',
    description:
      'Estudiantes desarrollando competencias digitales, administración y herramientas de comunicación.',
    category: 'Estudiantes',
    image: informaticaImg,
    imageAlt: 'Imagen ilustrativa de estudiantes adultos en sala de computación',
    isRealInstitutionalPhoto: false,
    photoSourceLabel: 'Imagen ilustrativa · Lista para foto real de estudiantes',
  },
  {
    id: 'gal-instalaciones',
    title: 'Áreas de cocina y gastronomía',
    description:
      'Mesadas de trabajo, equipamiento culinario y organización higiénica para las prácticas gastronómicas.',
    category: 'Instalaciones',
    image: gastronomiaImg,
    imageAlt: 'Imagen ilustrativa de aula taller gastronómica equipada con mesadas de acero',
    isRealInstitutionalPhoto: false,
    photoSourceLabel: 'Imagen ilustrativa · Lista para foto real de instalaciones',
  },
  {
    id: 'gal-trabajos',
    title: 'Tableros y montajes realizados',
    description:
      'Muestras prácticas de circuitos eléctricos domiciliarios y tendidos sanitarios ejecutados en clase.',
    category: 'Trabajos realizados',
    image: instalacionesImg,
    imageAlt: 'Imagen ilustrativa de tablero de instalaciones eléctricas y sanitarias realizadas en taller',
    isRealInstitutionalPhoto: false,
    photoSourceLabel: 'Imagen ilustrativa · Lista para foto real de trabajos',
  },
  {
    id: 'gal-eventos',
    title: 'Cierres de ciclo y entregas de certificados',
    description:
      'Espacio preparado para documentar actos de fin de año, muestras anuales y entregas de certificados de CECLA N.º 111.',
    category: 'Eventos y certificados',
    image: metalmecanicaImg,
    imageAlt: 'Imagen ilustrativa de estación de trabajo y piezas terminadas en taller técnico',
    isRealInstitutionalPhoto: false,
    photoSourceLabel: 'Espacio preparado · Incorporar fotos reales de actos y certificados',
  },
];
