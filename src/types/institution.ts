export type CourseCategory =
  | 'Metalmecánica e Industria'
  | 'Construcción e Instalaciones'
  | 'Gastronomía y Servicios'
  | 'Administración y Tecnología'
  | 'Estética y Bienestar'
  | 'Oficios y Cuidados';

export type CourseModality = 'Presencial' | 'Semipresencial' | 'A confirmar';

export type EnrollmentStatus =
  | 'confirmado_abierto'
  | 'confirmado_cerrado'
  | 'a_confirmar';

export interface CourseItem {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  category: CourseCategory;
  modality: CourseModality;
  /** Permite activar o desactivar el curso desde el archivo de datos sin borrar el registro */
  active: boolean;
  /** Estado de inscripción: nunca inventar apertura sin confirmación institucional */
  enrollmentStatus: EnrollmentStatus;
  /** Completar solo cuando la institución confirme estos datos */
  duration?: string;
  schedule?: string;
  requirements?: string;
  certificationNote?: string;
  /** Marca si corresponde al listado histórico de referencia del Gobierno de Santa Fe */
  isHistoricalReference: boolean;
  image: string;
  imageAlt: string;
  isIllustrativeImage: boolean;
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
  dependency: string;
  logoPath: string;
  logoAlt: string;
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    image: string;
    imageAlt: string;
    imageNote: string;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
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
    note: string;
    ctaLabel: string;
  };
}

export interface HistoryMilestone {
  id: string;
  year: string;
  title: string;
  description: string;
  /** Marcar en false una vez validada institucionalmente la fecha y reseña */
  pendingValidation?: boolean;
}

export interface HistoryData {
  kicker: string;
  title: string;
  paragraphs: string[];
  validationNote?: string;
  milestones: HistoryMilestone[];
}

export type GalleryCategory =
  | 'Talleres'
  | 'Estudiantes'
  | 'Docentes'
  | 'Instalaciones'
  | 'Trabajos realizados'
  | 'Eventos y certificados';

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  category: GalleryCategory;
  image: string;
  imageAlt: string;
  /** True cuando se cargue una fotografía real tomada en CECLA N.º 111 */
  isRealInstitutionalPhoto: boolean;
  photoSourceLabel: string;
  dateLabel?: string;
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
  addressNote: string;
  locality: string;
  phoneDisplay: string;
  phoneHref: string;
  phoneSourceNote: string;
  email: string;
  emailHref: string;
  googleMapsShareUrl: string;
  googleMapsEmbedUrl: string;
  social: {
    instagramUrl: string;
    instagramHandle: string;
    facebookUrl: string;
    facebookLabel: string;
  };
  officeHours: {
    statusNote: string;
    entries: OfficeHoursEntry[];
  };
}
