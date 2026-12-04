import institucionPracticaImg from '../assets/images/institucion_formacion_practica_1794782738064.jpg';
import type { InstitutionData } from '../types/institution';

/**
 * Archivo editable de identidad e información institucional de CECLA N.º 111.
 */
export const INSTITUTION_DATA: InstitutionData = {
  shortName: 'CECLA N.º 111',
  fullName: 'Centro de Capacitación Laboral N.º 111',
  locality: 'Las Parejas',
  province: 'Santa Fe',
  country: 'Argentina',
  institutionType:
    'Institución educativa pública de capacitación laboral y formación profesional',
  referenceModality: 'Presencial',
  targetAudience: 'Jóvenes y adultos',
  cue: '8204315',
  dependency: 'Ministerio de Educación de la Provincia de Santa Fe',
  logoPath: '/assets/aistudio/1000404885-removebg-preview_95a4bd40.png',
  logoAlt:
    'Escudo oficial del Centro de Capacitación Laboral N.º 111 — Las Parejas, Santa Fe',
  hero: {
    kicker: 'CECLA N.º 111 · Las Parejas, Santa Fe',
    title: 'Formación para tu futuro.',
    subtitle:
      'Aprendé nuevos oficios, desarrollá tus habilidades y descubrí nuevas oportunidades de formación profesional.',
    primaryCtaLabel: 'Conocé nuestros cursos',
    image: '/assets/aistudio/centro_capacitacion_retocada_v4_792f7481.jpg',
    imageAlt:
      'Fachada del Centro de Capacitación Laboral y Profesional N.º 111 en Las Parejas, Santa Fe',
  },
  about: {
    kicker: 'Sobre la institución',
    title: 'Centro de Capacitación Laboral N.º 111',
    paragraphs: [
      'El Centro de Capacitación Laboral N.º 111 es una institución educativa pública ubicada en Las Parejas, Santa Fe, dedicada a la formación profesional y la capacitación en oficios.',
      'Acompaña a jóvenes y adultos en el desarrollo de conocimientos y habilidades prácticas de taller, brindando herramientas concretas para ampliar sus oportunidades laborales y personales.',
      'Con una propuesta educativa vinculada a las necesidades de la comunidad y del sector productivo regional, promueve el aprendizaje continuo, la inclusión y el crecimiento a través de la educación para el trabajo.',
    ],
    image: institucionPracticaImg,
    imageAlt: 'Instructor acompañando a estudiantes en prácticas de taller',
    imageCaption:
      'Formación práctica orientada al aprendizaje de oficios y habilidades laborales.',
    pillars: [
      {
        index: '01',
        title: 'Formación práctica',
        description:
          'Aprendizaje en taller orientado al desarrollo de habilidades concretas en distintos oficios.',
      },
      {
        index: '02',
        title: 'Inserción y oficio',
        description:
          'Capacitaciones pensadas para ampliar oportunidades laborales y de crecimiento personal.',
      },
      {
        index: '03',
        title: 'Vínculo regional',
        description:
          'Propuesta educativa articulada con las necesidades de Las Parejas y el sector productivo regional.',
      },
    ],
  },
};
