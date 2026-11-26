import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  Building2,
  Calendar,
  Clock,
  FileText,
  Info,
  Mail,
  MapPin,
  Users,
  X,
} from 'lucide-react';
import { buildWhatsAppCourseUrl } from '../data/contact';
import { INSTITUTION_DATA } from '../data/institution';
import type { CourseItem } from '../types/institution';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './SocialIcons';

interface CourseModalProps {
  course: CourseItem | null;
  onClose: () => void;
  onInquireCourse: (courseName: string) => void;
}

export function CourseModal({
  course,
  onClose,
  onInquireCourse,
}: CourseModalProps) {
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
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
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Header Image */}
            <div className="relative aspect-[16/9] max-h-52 w-full shrink-0 overflow-hidden bg-slate-100">
              <SafeImage
                src={course.image}
                alt={course.imageAlt}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar información del curso"
                className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/95 text-slate-700 shadow-sm transition-colors hover:bg-white hover:text-slate-900"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#1D5FA6]">
                <span>{course.category}</span>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-500">{course.modality}</span>
              </div>

              <h3
                id="course-modal-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
              >
                {course.name}
              </h3>

              <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-slate-600">
                {course.fullDescription}
              </p>

              {/* Complete Institutional Course Details */}
              <dl className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/70">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-4 py-3 text-sm">
                  <dt className="flex items-center gap-2 font-medium text-slate-700">
                    <MapPin
                      className="h-4 w-4 text-[#1D5FA6] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Modalidad</span>
                  </dt>
                  <dd className="text-slate-900 font-medium sm:text-right">
                    {course.modality}
                  </dd>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-4 py-3 text-sm">
                  <dt className="flex items-center gap-2 font-medium text-slate-700">
                    <Users
                      className="h-4 w-4 text-[#1D5FA6] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Destinatarios</span>
                  </dt>
                  <dd className="text-slate-900 font-medium sm:text-right">
                    {INSTITUTION_DATA.targetAudience}
                  </dd>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-4 py-3 text-sm">
                  <dt className="flex items-center gap-2 font-medium text-slate-700">
                    <Building2
                      className="h-4 w-4 text-[#1D5FA6] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Institución y sede</span>
                  </dt>
                  <dd className="text-slate-700 sm:text-right">
                    {INSTITUTION_DATA.shortName} · {INSTITUTION_DATA.locality},{' '}
                    {INSTITUTION_DATA.province}
                  </dd>
                </div>

                {course.duration && (
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-4 py-3 text-sm">
                    <dt className="flex items-center gap-2 font-medium text-slate-700">
                      <Clock
                        className="h-4 w-4 text-[#1D5FA6] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Duración</span>
                    </dt>
                    <dd className="text-slate-700 sm:text-right">
                      {course.duration}
                    </dd>
                  </div>
                )}

                {course.schedule && (
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-4 py-3 text-sm">
                    <dt className="flex items-center gap-2 font-medium text-slate-700">
                      <Calendar
                        className="h-4 w-4 text-[#1D5FA6] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Días y horarios</span>
                    </dt>
                    <dd className="text-slate-700 sm:text-right">
                      {course.schedule}
                    </dd>
                  </div>
                )}

                {course.requirements && (
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-4 py-3 text-sm">
                    <dt className="flex items-center gap-2 font-medium text-slate-700">
                      <FileText
                        className="h-4 w-4 text-[#1D5FA6] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Requisitos</span>
                    </dt>
                    <dd className="text-slate-700 sm:text-right">
                      {course.requirements}
                    </dd>
                  </div>
                )}

                {course.certificationNote && (
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-4 py-3 text-sm">
                    <dt className="flex items-center gap-2 font-medium text-slate-700">
                      <Award
                        className="h-4 w-4 text-[#1D5FA6] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Certificación</span>
                    </dt>
                    <dd className="text-slate-700 sm:text-right">
                      {course.certificationNote}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
                <Info
                  className="h-4 w-4 text-[#1D5FA6] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Escribinos por WhatsApp para consultar cupos, fechas de inicio,
                  horarios vigentes y documentación de inscripción.
                </span>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2.5 border-t border-slate-200 bg-white px-5 py-4 sm:px-6">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 px-4 text-xs sm:text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
              >
                Cerrar
              </button>

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const name = course.name;
                    onClose();
                    onInquireCourse(name);
                  }}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-xs sm:text-sm font-semibold text-[#0B2559] transition-colors hover:border-[#0B2559] hover:bg-slate-50 whitespace-nowrap"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Ir a contacto</span>
                </button>

                <a
                  href={buildWhatsAppCourseUrl(course.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#12733B] px-4 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#0D5B2E] whitespace-nowrap"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Inscribirse por WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
