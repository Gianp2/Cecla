import type { AuthoritiesData } from '../types/institution';

/**
 * Archivo editable de autoridades y equipo docente de CECLA N.º 111.
 *
 * NOTAS INTERNAS DE MANTENIMIENTO (no se muestran en la web pública):
 * - Mantener `confirmedMembers` vacío hasta contar con la nómina oficial confirmada.
 * - El bloque público permanece oculto automáticamente mientras `confirmedMembers` esté vacío.
 * - Referencias internas registradas para futura validación con la institución:
 *   - Gustavo Pasquinelli: director en publicaciones de 2010–2012; supervisor Región V (2026).
 *   - Arnaldo González: mencionado como director del CECLA (marzo 2026).
 */
export const AUTHORITIES_DATA: AuthoritiesData = {
  sectionTitle: 'Autoridades y equipo docente',
  confirmedMembers: [],
  historicalReferences: [
    {
      id: 'ref-gustavo-pasquinelli',
      name: 'Gustavo Pasquinelli',
      periodLabel: '2010–2012 · 2026',
      referenceNote:
        'Director en registros de 2010 a 2012; supervisor de la Región V en 2026.',
      confirmedAsCurrent: false,
    },
    {
      id: 'ref-arnaldo-gonzalez',
      name: 'Arnaldo González',
      periodLabel: '2026',
      referenceNote: 'Mencionado como director en marzo de 2026.',
      confirmedAsCurrent: false,
    },
  ],
};
