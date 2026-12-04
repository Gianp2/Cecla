import { useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import { ArrowRight, ChevronDown, Search, X } from 'lucide-react';
import {
  CONTACT_DATA,
  buildWhatsAppCourseUrl,
  buildWhatsAppUrl,
} from '../data/contact';
import {
  COURSE_CATEGORIES,
  COURSES_DATA,
  TRAINING_AREAS_OVERVIEW,
} from '../data/courses';
import { INSTITUTION_DATA } from '../data/institution';
import type { CourseCategory, CourseItem } from '../types/institution';
import { CourseModal } from './CourseModal';
import { INSTITUTIONAL_EASE, Reveal } from './MotionConfigWrapper';
import { PageContainer } from './PageContainer';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './SocialIcons';

interface CourseCardProps {
  course: CourseItem;
  index: number;
  onSelectCourse: (course: CourseItem) => void;
}

function CourseCard({ course, index, onSelectCourse }: CourseCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 'some' });
  const shouldReduceMotion = useReducedMotion();
  const whatsappHref = buildWhatsAppCourseUrl(course.name);

  return (
    <motion.article
      ref={cardRef}
      initial={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 18, scale: 0.975 }
      }
      animate={
        isInView
          ? { opacity: 1, y: 0, scale: 1 }
          : shouldReduceMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 18, scale: 0.975 }
      }
      transition={{
        duration: shouldReduceMotion ? 0.2 : 0.42,
        delay: shouldReduceMotion ? 0 : Math.min((index % 6) * 0.055, 0.28),
        ease: INSTITUTIONAL_EASE,
      }}
      className="group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-4 sm:p-5 transition-all duration-200 hover:border-[#1D5FA6]/45 hover:shadow-[0_10px_24px_-14px_rgba(11,37,89,0.16)]"
    >
      <div>
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-slate-500">
          <span className="font-semibold text-[#1D5FA6] truncate">
            {course.category}
          </span>
        </div>

        <h4 className="mt-1.5 font-display text-[15px] sm:text-base font-bold tracking-tight text-slate-900 leading-snug">
          {course.name}
        </h4>

        <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-slate-600">
          {course.shortDescription}
        </p>

        {/* Complete Structured Course Metadata Block */}
        <dl className="mt-3.5 rounded-lg border border-slate-200/75 bg-slate-50/75 p-2.5 text-[11px] space-y-2">
          <div className="border-b border-slate-200/70 pb-1.5">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-400">
              {course.professionalFamily
                ? 'Familia profesional'
                : 'Área formativa'}
            </dt>
            <dd className="mt-0.5 font-medium text-slate-800 leading-snug">
              {course.professionalFamily || course.category}
            </dd>
          </div>

          <div className="border-b border-slate-200/70 pb-1.5">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-400">
              Docente
            </dt>
            <dd className="mt-0.5 font-semibold text-slate-900">
              {course.instructor || 'A confirmar'}
            </dd>
          </div>

          <div className="grid grid-cols-2 gap-x-3 gap-y-2">
            {course.duration && (
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                  Carga horaria
                </dt>
                <dd className="mt-0.5 font-semibold text-slate-900 tabular-nums">
                  {course.duration}
                </dd>
              </div>
            )}

            {course.development && (
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                  Desarrollo
                </dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {course.development}
                </dd>
              </div>
            )}

            {course.shift && (
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                  Turno
                </dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {course.shift}
                </dd>
              </div>
            )}

            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                Modalidad
              </dt>
              <dd className="mt-0.5 font-semibold text-slate-900">
                {course.modality}
              </dd>
            </div>
          </div>

          {course.schedule && (
            <div className="border-t border-slate-200/70 pt-1.5">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                Horarios
              </dt>
              <dd className="mt-0.5 font-medium text-slate-800">
                {course.schedule}
              </dd>
            </div>
          )}

          {course.requirements && (
            <div className="border-t border-slate-200/70 pt-1.5">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                Requisitos
              </dt>
              <dd className="mt-0.5 font-medium text-slate-800">
                {course.requirements}
              </dd>
            </div>
          )}
        </dl>
      </div>

      {/* Compact Action Row */}
      <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Inscribirse por WhatsApp al curso ${course.name}`}
          className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg bg-[#12733B] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#0D5B2E] active:scale-[0.99] whitespace-nowrap"
        >
          <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
          <span>Inscribirse</span>
        </a>

        <button
          type="button"
          onClick={() => onSelectCourse(course)}
          className="group/btn inline-flex h-8 items-center gap-1 text-xs font-semibold text-[#0B2559] transition-colors hover:text-[#1D5FA6] whitespace-nowrap"
        >
          <span>Ver detalles</span>
          <ArrowRight
            className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover/btn:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </motion.article>
  );
}

export function CoursesSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    'Todas' | CourseCategory
  >('Todas');
  const [expandedAreas, setExpandedAreas] = useState<CourseCategory[]>([
    'Metalmecánica e industria',
  ]);
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);
  const catalogRef = useRef<HTMLDivElement>(null);
  const isCatalogInView = useInView(catalogRef, { once: true, amount: 'some' });
  const shouldReduceMotion = useReducedMotion();

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isFiltering = selectedCategory !== 'Todas' || normalizedQuery !== '';

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    counts.set('Todas', COURSES_DATA.length);
    for (const course of COURSES_DATA) {
      counts.set(course.category, (counts.get(course.category) || 0) + 1);
    }
    return counts;
  }, []);

  const filteredCourses = useMemo(() => {
    return COURSES_DATA.filter((course) => {
      const matchesCategory =
        selectedCategory === 'Todas' || course.category === selectedCategory;
      const matchesSearch =
        normalizedQuery === '' ||
        course.name.toLowerCase().includes(normalizedQuery) ||
        course.shortDescription.toLowerCase().includes(normalizedQuery) ||
        course.fullDescription.toLowerCase().includes(normalizedQuery) ||
        course.category.toLowerCase().includes(normalizedQuery) ||
        (course.professionalFamily?.toLowerCase().includes(normalizedQuery) ??
          false) ||
        (course.instructor?.toLowerCase().includes(normalizedQuery) ?? false);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, normalizedQuery]);

  const groupedAreas = useMemo(() => {
    return TRAINING_AREAS_OVERVIEW.map((area, areaIndex) => {
      const courses = filteredCourses.filter(
        (course) => course.category === area.category
      );
      return {
        area,
        areaNumber: String(areaIndex + 1).padStart(2, '0'),
        courses,
      };
    }).filter((group) => group.courses.length > 0);
  }, [filteredCourses]);

  const allExpanded =
    expandedAreas.length === TRAINING_AREAS_OVERVIEW.length;

  const toggleArea = (category: CourseCategory) => {
    setExpandedAreas((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  };

  const toggleAllAreas = () => {
    if (allExpanded) {
      setExpandedAreas([]);
    } else {
      setExpandedAreas(TRAINING_AREAS_OVERVIEW.map((area) => area.category));
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Todas');
  };

  return (
    <section
      id="cursos"
      aria-labelledby="cursos-heading"
      className="bg-white py-[var(--section-py)] border-b border-slate-200/70"
    >
      <PageContainer>
        {/* Clean Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-5 border-b border-slate-200/80">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D5FA6]">
              Oferta formativa
            </p>
            <h2
              id="cursos-heading"
              className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            >
              Cursos y capacitaciones en oficios
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
              Propuestas presenciales para{' '}
              {INSTITUTION_DATA.targetAudience.toLowerCase()} en{' '}
              {INSTITUTION_DATA.locality}, {INSTITUTION_DATA.province}. Buscá un
              curso o seleccioná un área para ver el detalle e inscribirte por
              WhatsApp.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="shrink-0">
            <p className="text-xs font-medium text-slate-500 tabular-nums">
              {COURSES_DATA.length} cursos ·{' '}
              {String(TRAINING_AREAS_OVERVIEW.length).padStart(2, '0')} áreas ·{' '}
              {INSTITUTION_DATA.referenceModality}
            </p>
          </Reveal>
        </div>

        {/* Search & Architectural Underline Category Bar */}
        <Reveal delay={0.06} className="mt-5 space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="relative w-full sm:max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar curso o especialidad..."
                aria-label="Buscar curso por nombre o área"
                className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50/70 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1D5FA6] focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute top-1/2 right-2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4 text-xs shrink-0">
              <span className="font-medium text-slate-500 tabular-nums">
                {isFiltering
                  ? `Mostrando ${filteredCourses.length} de ${COURSES_DATA.length}`
                  : `${COURSES_DATA.length} capacitaciones disponibles`}
              </span>

              {!isFiltering && (
                <button
                  type="button"
                  onClick={toggleAllAreas}
                  className="font-semibold text-[#1D5FA6] transition-colors hover:text-[#0B2559] whitespace-nowrap"
                >
                  {allExpanded ? 'Contraer áreas' : 'Expandir todas'}
                </button>
              )}
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar cursos por área formativa"
            className="no-scrollbar flex items-center gap-5 sm:gap-6 overflow-x-auto border-b border-slate-200/80"
          >
            {COURSE_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              const count = categoryCounts.get(category) ?? 0;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative min-h-[40px] pb-2.5 pt-1 text-xs sm:text-[13px] transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'font-semibold text-[#0B2559]'
                      : 'font-medium text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <span>
                    {category}{' '}
                    <span className="tabular-nums opacity-70">({count})</span>
                  </span>
                  {isSelected && (
                    <motion.span
                      layoutId="courses-active-tab-rule"
                      transition={{
                        duration: 0.24,
                        ease: INSTITUTIONAL_EASE,
                      }}
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0B2559]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Compact Collapsible Area Directory / Filtered Results */}
        <div ref={catalogRef} className="mt-6">
          {groupedAreas.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50/75 px-5 py-9 text-center">
              <p className="font-display text-base font-semibold text-slate-900">
                No encontramos cursos con esos criterios
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                Probá con otro término de búsqueda o volvé a mostrar todas las
                áreas formativas disponibles.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex h-9 items-center justify-center rounded-lg bg-[#0B2559] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#163B82] whitespace-nowrap"
                >
                  Mostrar todos los cursos
                </button>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-[#12733B] transition-colors hover:border-[#12733B] whitespace-nowrap"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>Consultar al {CONTACT_DATA.phoneDisplay}</span>
                </a>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={
                isCatalogInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
              }
              transition={{ duration: 0.35, ease: INSTITUTIONAL_EASE }}
              className="divide-y divide-slate-200/80 border-y border-slate-200/80"
            >
              {groupedAreas.map(({ area, areaNumber, courses }) => {
                const isExpanded =
                  isFiltering || expandedAreas.includes(area.category);
                const coursePreviewList = courses
                  .map((course) => course.name)
                  .join(' · ');

                return (
                  <section
                    key={area.category}
                    aria-labelledby={`area-${areaNumber}`}
                  >
                    {/* Interactive Area Row Header */}
                    {isFiltering ? (
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-4">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="h-11 w-14 shrink-0 overflow-hidden rounded-lg border border-slate-200/80 bg-slate-100">
                            <SafeImage
                              src={area.image}
                              alt={area.imageAlt}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 text-xs">
                              <span className="font-display font-bold text-[#1D5FA6] tabular-nums">
                                {areaNumber}
                              </span>
                              <span
                                className="text-slate-300"
                                aria-hidden="true"
                              >
                                ·
                              </span>
                              <span className="font-medium text-slate-500 tabular-nums">
                                {courses.length}{' '}
                                {courses.length === 1 ? 'curso' : 'cursos'}
                              </span>
                            </div>
                            <h3
                              id={`area-${areaNumber}`}
                              className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900"
                            >
                              {area.category}
                            </h3>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 sm:max-w-md sm:text-right">
                          {area.summary}
                        </p>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleArea(area.category)}
                        aria-expanded={isExpanded}
                        aria-controls={`area-panel-${areaNumber}`}
                        className="group flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:bg-slate-50/70 rounded-lg px-1.5 -mx-1.5"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="h-11 w-14 sm:h-12 sm:w-16 shrink-0 overflow-hidden rounded-lg border border-slate-200/80 bg-slate-100">
                            <SafeImage
                              src={area.image}
                              alt={area.imageAlt}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2 text-xs">
                              <span className="font-display font-bold text-[#1D5FA6] tabular-nums">
                                {areaNumber}
                              </span>
                              <span
                                className="text-slate-300"
                                aria-hidden="true"
                              >
                                ·
                              </span>
                              <span className="font-medium text-slate-500 tabular-nums">
                                {courses.length}{' '}
                                {courses.length === 1 ? 'curso' : 'cursos'}
                              </span>
                            </div>

                            <h3
                              id={`area-${areaNumber}`}
                              className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 group-hover:text-[#0B2559]"
                            >
                              {area.category}
                            </h3>

                            <p className="mt-0.5 text-xs text-slate-500 line-clamp-1">
                              {isExpanded ? area.summary : coursePreviewList}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-500 transition-colors group-hover:border-[#0B2559]/30 group-hover:text-[#0B2559]">
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    )}

                    {/* Expanded Course Cards with Smooth Panel & Staggered Scroll-Aware Reveals */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          key={`panel-${area.category}`}
                          id={`area-panel-${areaNumber}`}
                          initial={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: -6 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: -6 }
                          }
                          transition={{
                            duration: 0.24,
                            ease: INSTITUTIONAL_EASE,
                          }}
                          className="pb-6 pt-1"
                        >
                          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
                            {courses.map((course, idx) => (
                              <CourseCard
                                key={`${selectedCategory}-${normalizedQuery}-${course.id}`}
                                course={course}
                                index={idx}
                                onSelectCourse={setSelectedCourse}
                              />
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </section>
                );
              })}
            </motion.div>
          )}
        </div>
      </PageContainer>

      <CourseModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </section>
  );
}
