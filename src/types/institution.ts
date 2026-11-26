export type CourseCategory =
  | 'Metalmecánica e industria'
  | 'Construcción e instalaciones'
  | 'Gastronomía'
  | 'Informática y administración'
  | 'Diseño, estética y oficios creativos'
  | 'Servicios';

export type CourseStatus = 'vigente_confirmado' | 'historico_pendiente';

export type CourseModality = 'Presencial' | 'Semipresencial' | 'A confirmar';

export interface CourseItem {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  category: CourseCategory;
  modality: CourseModality;
  /**
   * Estado editorial estricto:
   * - 'vigente_confirmado': se muestra en la página pública.
   * - 'historico_pendiente': permanece en el archivo editable como referencia histórica o pendiente de confirmación.
   */
  status: CourseStatus;
  /** Completar únicamente cuando la institución confirme estos datos */
  duration?: string;
  schedule?: string;
  requirements?: string;
  certificationNote?: string;
  image: string;
  imageAlt: string;
  isIllustrativeImage: boolean;
}

export interface TrainingAreaInfo {
  category: CourseCategory;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface InstitutionPillar {
  index: string;
  title: string;
  description: string;
}

export interface InstitutionData {
  shortName: string;
  fullName: string;
  locality: string;
  province: string;
  country: string;
  institutionType: string;
  referenceModality: string;
  targetAudience: string;
  cue: string;
  dependency: string;
  logoPath: string;
  logoAlt: string;
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryCtaLabel: string;
    image: string;
    imageAlt: string;
  };
  about: {
    kicker: string;
    title: string;
    paragraphs: string[];
    image: string;
    imageAlt: string;
    imageCaption: string;
    pillars: InstitutionPillar[];
  };
  enrollmentSection: {
    kicker: string;
    title: string;
    description: string;
    ctaLabel: string;
  };
}

export interface HistoryMilestone {
  id: string;
  year: string;
  title: string;
  description: string;
  /** Marcar en false una vez verificada la fuente institucional */
  pendingValidation?: boolean;
}

export interface HistoryData {
  kicker: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  milestones: HistoryMilestone[];
}

export type GalleryCategory =
  | 'Talleres y capacitaciones'
  | 'Estudiantes y docentes'
  | 'Instalaciones'
  | 'Trabajos realizados'
  | 'Eventos institucionales'
  | 'Entregas de certificados';

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  category: GalleryCategory;
  image: string;
  imageAlt: string;
  /** Cambiar a true únicamente al cargar fotografías reales tomadas en CECLA N.º 111 */
  isRealInstitutionalPhoto: boolean;
  photoSourceLabel?: string;
  dateLabel?: string;
}

export interface AuthorityMember {
  id: string;
  name: string;
  role: string;
  area?: string;
  /** Completar solo con fotografía real autorizada */
  photo?: string;
  photoAlt?: string;
  confirmed: boolean;
}

export interface AuthorityReference {
  id: string;
  name: string;
  referenceNote: string;
  periodLabel: string;
  confirmedAsCurrent: false;
}

export interface AuthoritiesData {
  sectionTitle: string;
  confirmedMembers: AuthorityMember[];
  historicalReferences: AuthorityReference[];
}

export interface SocialLinksData {
  instagramUrl: string;
  instagramHandle: string;
  facebookUrl: string;
  facebookLabel: string;
}

export interface OfficeHoursEntry {
  days: string;
  hours: string;
  confirmed: boolean;
}

export interface ContactData {
  sectionKicker: string;
  sectionTitle: string;
  sectionSubtitle: string;
  institutionName: string;
  address: string;
  addressVerificationNote?: string;
  locality: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  emailHref: string;
  googleMapsShareUrl: string;
  googleMapsEmbedUrl: string;
  social: SocialLinksData;
  officeHours: {
    statusNote?: string;
    entries: OfficeHoursEntry[];
  };
}
