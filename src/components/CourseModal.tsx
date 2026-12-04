import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  Building2,
  Calendar,
  Clock,
  FileText,
  Info,
  Layers,
  MapPin,
  Moon,
  User,
  Users,
  X,
} from 'lucide-react';
import { CONTACT_DATA, buildWhatsAppCourseUrl } from '../data/contact';
import { INSTITUTION_DATA } from '../data/institution';
import type { CourseItem } from '../types/institution';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './SocialIcons';

interface CourseModalProps {
  course: CourseItem | null;
  onClose: () => void;
}

export function CourseModal({ course, onClose }: CourseModalProps) {
  useEffect(() => {
    if (!course) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [course, onClose]);

  return (
    <AnimatePresence>
      {course && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl"
          >
            {/* Compact Editorial Banner */}
            <div className="relative h-28 sm:h-36 w-full shrink-0 overflow-hidden bg-[#0B2559]">
              <SafeImage
                src={course.image}
                alt={course.imageAlt}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#061534]/90 via-[#081C44]/45 to-[#081C44]/15"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-5 pb-3 sm:px-6">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-100">
                  <span>{course.category}</span>
                  <span className="text-white/45" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-sky-200">{INSTITUTION_DATA.shortName}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar información del curso"
                className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 text-slate-700 shadow-sm transition-colors hover:bg-white hover:text-[#0B2559]"
              >
                <X className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body with Balanced Complete Information */}
            <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5 space-y-4">
              {/* Title & Description */}
              <div>
                <h3
                  id="course-modal-title"
                  className="font-display text-lg sm:text-2xl font-bold tracking-tight text-slate-900 leading-snug"
                >
                  {course.name}
                </h3>

                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
                  {course.fullDescription}
                </p>
              </div>

              {/* 4-Metric Cursado Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="rounded-xl border border-slate-200/85 bg-slate-50/85 p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1D5FA6]">
                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Carga horaria</span>
                  </div>
                  <p className="mt-1 font-display text-xs sm:text-sm font-bold text-slate-900 tabular-nums">
                    {course.duration || 'A confirmar'}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/85 bg-slate-50/85 p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1D5FA6]">
                    <Calendar
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Desarrollo</span>
                  </div>
                  <p className="mt-1 font-display text-xs sm:text-sm font-bold text-slate-900">
                    {course.development || 'A confirmar'}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/85 bg-slate-50/85 p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1D5FA6]">
                    <Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Turno</span>
                  </div>
                  <p className="mt-1 font-display text-xs sm:text-sm font-bold text-slate-900">
                    {course.shift || 'A confirmar'}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/85 bg-slate-50/85 p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1D5FA6]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Modalidad</span>
                  </div>
                  <p className="mt-1 font-display text-xs sm:text-sm font-bold text-slate-900">
                    {course.modality}
                  </p>
                </div>
              </div>

              {/* Symmetrical 2x2 Institutional Info Grid */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8EFF8] text-[#0B2559]">
                    <User className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                      Docente a cargo
                    </dt>
                    <dd className="mt-0.5 text-xs sm:text-sm font-semibold text-slate-900">
                      {course.instructor || 'A confirmar'}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8EFF8] text-[#0B2559]">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                      {course.professionalFamily
                        ? 'Familia profesional'
                        : 'Área formativa'}
                    </dt>
                    <dd className="mt-0.5 text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                      {course.professionalFamily || course.category}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8EFF8] text-[#0B2559]">
                    <Users className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                      Destinatarios
                    </dt>
                    <dd className="mt-0.5 text-xs sm:text-sm font-semibold text-slate-900">
                      {INSTITUTION_DATA.targetAudience}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8EFF8] text-[#0B2559]">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                      Sede de cursado
                    </dt>
                    <dd className="mt-0.5 text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                      {CONTACT_DATA.address} · {INSTITUTION_DATA.locality}
                    </dd>
                  </div>
                </div>

                {course.schedule && (
                  <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8EFF8] text-[#0B2559]">
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                        Días y horarios
                      </dt>
                      <dd className="mt-0.5 text-xs sm:text-sm font-semibold text-slate-900">
                        {course.schedule}
                      </dd>
                    </div>
                  </div>
                )}

                {course.requirements && (
                  <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8EFF8] text-[#0B2559]">
                      <FileText className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                        Requisitos
                      </dt>
                      <dd className="mt-0.5 text-xs sm:text-sm font-semibold text-slate-900">
                        {course.requirements}
                      </dd>
                    </div>
                  </div>
                )}

                {course.certificationNote && (
                  <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-3 sm:col-span-2">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8EFF8] text-[#0B2559]">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                        Certificación
                      </dt>
                      <dd className="mt-0.5 text-xs sm:text-sm font-semibold text-slate-900">
                        {course.certificationNote}
                      </dd>
                    </div>
                  </div>
                )}
              </dl>

              {/* Institutional Guidance Banner */}
              <div className="flex items-start gap-2.5 rounded-xl border border-[#1D5FA6]/20 bg-[#F4F7FB] px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
                <Info
                  className="h-4 w-4 text-[#1D5FA6] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Escribinos por WhatsApp o llamá al{' '}
                  <span className="font-semibold text-[#0B2559] tabular-nums">
                    {CONTACT_DATA.phoneDisplay}
                  </span>{' '}
                  para consultar cupos, fechas de inicio y documentación de
                  inscripción.
                </span>
              </div>
            </div>

            {/* Compact Footer Action */}
            <div className="flex items-center justify-center sm:justify-end border-t border-slate-200 bg-slate-50/70 px-5 py-3.5 sm:px-6">
              <a
                href={buildWhatsAppCourseUrl(course.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-[#12733B] px-4 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#0D5B2E] whitespace-nowrap"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Inscribirse por WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
