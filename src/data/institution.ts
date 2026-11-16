import heroTallerImg from '../assets/images/hero_taller_oficios_1794782738120.jpg';
import institucionPracticaImg from '../assets/images/institucion_formacion_practica_1794782738064.jpg';
import type { InstitutionData } from '../types/institution';

/**
 * Archivo editable de identidad e información institucional.
 */
export const INSTITUTION_DATA: InstitutionData = {
  shortName: 'CECLA N.º 111',
  fullName: 'Centro de Capacitación Laboral N.º 111',
  locality: 'Las Parejas',
  province: 'Santa Fe',
  country: 'Argentina',
  dependency: 'Ministerio de Educación de la Provincia de Santa Fe',
  logoPath: '/assets/aistudio/1000404885-removebg-preview_95a4bd40.png',
  logoAlt:
    'Escudo oficial del Centro de Capacitación Laboral N.º 111 — Las Parejas, Santa Fe',
  hero: {
    kicker: 'Centro de Capacitación Laboral N.º 111 · Las Parejas, Santa Fe',
    title: 'Formación que abre oportunidades',
    subtitle:
      'En CECLA N.º 111 impulsamos el aprendizaje de oficios y habilidades para el desarrollo personal y laboral de nuestra comunidad.',
    primaryCtaLabel: 'Conocé nuestros cursos',
    secondaryCtaLabel: 'Nuestra institución',
    image: heroTallerImg,
    imageAlt:
      'Imagen ilustrativa de un taller de capacitación laboral con equipamiento técnico',
    imageNote: 'Imagen ilustrativa de ambiente de taller',
  },
  about: {
    kicker: 'Sobre la institución',
    title: 'Aprender, crecer y construir futuro',
    lead: 'Institución pública de formación profesional dependiente del Ministerio de Educación de la Provincia de Santa Fe, dedicada a la capacitación laboral de jóvenes y adultos en Las Parejas y la región.',
    paragraphs: [
      'Acompañamos la inserción en el mundo del trabajo y el emprendimiento independiente mediante prácticas de taller y saberes técnicos alineados con el perfil productivo del Departamento Belgrano.',
    ],
    image: institucionPracticaImg,
    imageAlt:
      'Imagen ilustrativa de instructor acompañando a estudiantes adultos en prácticas de taller',
    imageCaption:
      'Formación práctica en taller · Imagen ilustrativa de referencia.',
    pillars: [
      {
        index: '01',
        title: 'Formación práctica',
        description:
          'Aprendizaje en taller con herramientas reales y criterios de seguridad técnica.',
      },
      {
        index: '02',
        title: 'Desarrollo profesional',
        description:
          'Capacitaciones orientadas a iniciar un oficio o actualizar competencias laborales.',
      },
      {
        index: '03',
        title: 'Vínculo comunitario',
        description:
          'Propuestas accesibles pensadas para las necesidades productivas de Las Parejas y la región.',
      },
    ],
  },
  enrollmentSection: {
    kicker: 'Inscripciones',
    title: 'Tu próximo paso comienza acá',
    description:
      'Las fechas de apertura, cupos, días y horarios de cursado se confirman en cada ciclo lectivo a través de la secretaría.',
    note: 'Consultá por nuestros canales oficiales qué capacitaciones se encuentran vigentes.',
    ctaLabel: 'Consultar inscripciones',
  },
};
