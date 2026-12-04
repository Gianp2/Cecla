import type { HistoryData } from '../types/institution';

/**
 * Archivo editable de historia institucional de CECLA N.º 111.
 *
 * IMPORTANTE — VERIFICACIÓN DE FUENTES:
 * Todos los acontecimientos y fechas de esta línea de tiempo (2002, 2005,
 * 2010, 2012 y 2026) se mantienen editables en este archivo y marcados con
 * `pendingValidation: true` para verificar sus fuentes antes de la
 * publicación definitiva.
 */
export const HISTORY_DATA: HistoryData = {
  kicker: 'Trayectoria institucional',
  title: 'Nuestra historia',
  subtitle: 'Más de dos décadas formando oportunidades.',
  paragraphs: [
    'El CECLA N.º 111 nació en 2002 como una iniciativa impulsada por instituciones y vecinos de Las Parejas, con el propósito de acercar la capacitación laboral a quienes buscaban aprender un oficio.',
    'En 2005 obtuvo reconocimiento provincial y, con el paso de los años, amplió su propuesta formativa y su alcance regional.',
    'La habilitación de su nuevo edificio en 2010 marcó un paso importante en su desarrollo. Desde entonces, la institución continuó fortaleciendo su vínculo con la comunidad, acompañando a generaciones de estudiantes en su formación profesional.',
  ],
  milestones: [
    {
      id: 'comienzos-2002',
      year: '2002',
      title: 'Nuestros comienzos',
      description:
        'Nace el CECLA como una iniciativa de formación laboral impulsada por instituciones y vecinos de Las Parejas.',
      pendingValidation: true,
    },
    {
      id: 'reconocimiento-2005',
      year: '2005',
      title: 'Reconocimiento oficial',
      description:
        'El Ministerio de Educación de Santa Fe reconoce institucionalmente el proyecto.',
      pendingValidation: true,
    },
    {
      id: 'nueva-etapa-2010',
      year: '2010',
      title: 'Una nueva etapa',
      description:
        'Se habilita el nuevo edificio institucional en Las Parejas, fortaleciendo los espacios de formación y práctica en taller.',
      pendingValidation: true,
    },
    {
      id: 'crecimiento-2012',
      year: '2012',
      title: 'Crecimiento regional',
      description:
        'La institución registra más de 500 estudiantes matriculados y aproximadamente 250 egresados durante el año.',
      pendingValidation: true,
    },
    {
      id: 'nuevas-oportunidades-2026',
      year: '2026',
      title: 'Nuevas oportunidades',
      description:
        'Se impulsa un convenio con la Escuela Técnica N.º 278 de Las Rosas para ampliar las oportunidades de capacitación regional.',
      pendingValidation: true,
    },
  ],
};
