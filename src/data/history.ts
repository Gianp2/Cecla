import type { HistoryData } from '../types/institution';

/**
 * Archivo editable de historia institucional de CECLA N.º 111.
 *
 * IMPORTANTE — VALIDACIÓN INSTITUCIONAL PENDIENTE:
 * Todos los hitos históricos y fechas de esta línea de tiempo (2002, 2005,
 * 2010, 2012 y 2026) se mantienen editables en este archivo y marcados con
 * `pendingValidation: true` como pendientes de validación institucional
 * antes de su publicación definitiva.
 */
export const HISTORY_DATA: HistoryData = {
  kicker: 'Trayectoria institucional',
  title: 'Nuestra historia',
  paragraphs: [
    'El Centro de Capacitación Laboral N.º 111, ubicado en Las Parejas, Santa Fe, forma parte de la educación para el trabajo de nuestra comunidad.',
    'A lo largo de su trayectoria, la institución ha brindado oportunidades de formación en distintos oficios y especialidades, acompañando a jóvenes y adultos en el desarrollo de conocimientos y habilidades para el mundo laboral.',
    'Con una propuesta educativa orientada al aprendizaje práctico, el CECLA N.º 111 continúa promoviendo la capacitación, el crecimiento personal y la formación profesional, contribuyendo al desarrollo de Las Parejas y la región.',
  ],
  milestones: [
    {
      id: 'comienzos-2002',
      year: '2002',
      title: 'Los comienzos',
      description:
        'Nace la iniciativa de crear un centro de capacitación laboral para brindar oportunidades de formación en oficios a la comunidad.',
      pendingValidation: true,
    },
    {
      id: 'reconocimiento-2005',
      year: '2005',
      title: 'Reconocimiento oficial',
      description:
        'La institución obtiene el reconocimiento del Ministerio de Educación de Santa Fe.',
      pendingValidation: true,
    },
    {
      id: 'nueva-etapa-2010',
      year: '2010',
      title: 'Una nueva etapa',
      description:
        'Se habilita el edificio compartido con la Escuela Especial N.º 2078, fortaleciendo sus espacios de formación.',
      pendingValidation: true,
    },
    {
      id: 'crecimiento-2012',
      year: '2012',
      title: 'Crecimiento institucional',
      description:
        'El CECLA supera los 500 estudiantes matriculados y alcanza los 250 egresados durante el año.',
      pendingValidation: true,
    },
    {
      id: 'expansion-regional-2026',
      year: '2026',
      title: 'Expansión regional',
      description:
        'Se impulsa un convenio con la Escuela Técnica N.º 278 de Las Rosas para ampliar las oportunidades de capacitación.',
      pendingValidation: true,
    },
  ],
};
