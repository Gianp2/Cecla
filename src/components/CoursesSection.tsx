import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import { COURSE_CATEGORIES, getActiveCourses } from '../data/courses';
import type {
  CourseCategory,
  CourseItem,
  EnrollmentStatus,
} from '../types/institution';
import { CourseModal } from './CourseModal';
import { INSTITUTIONAL_EASE, Reveal } from './MotionConfigWrapper';
import { SafeImage } from './SafeImage';

interface CoursesSectionProps {
  onInquireCourse: (courseName: string) => void;
}

const ENROLLMENT_STATUS_TEXT: Record<EnrollmentStatus, string> = {
  confirmado_abierto: 'Inscripción abierta',
  confirmado_cerrado: 'Inscripción cerrada',
  a_confirmar: 'Vigencia a confirmar',
};

const INITIAL_VISIBLE_COUNT = 6;

export function CoursesSection({ onInquireCourse }: CoursesSectionProps) {
  const activeCourses = useMemo(() => getActiveCourses(), []);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    'Todas' | CourseCategory
  >('Todas');
  const [showAllCourses, setShowAllCourses] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);

  const isFiltered =
    searchQuery.trim() !== '' || selectedCategory !== 'Todas';

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return activeCourses.filter((course) => {
      const matchesCategory =
        selectedCategory === 'Todas' || course.category === selectedCategory;
      const matchesSearch =
        query === '' ||
        course.name.toLowerCase().includes(query) ||
        course.shortDescription.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCourses, searchQuery, selectedCategory]);

  const displayedCourses = useMemo(() => {
    if (isFiltered || showAllCourses) return filteredCourses;
    return filteredCourses.slice(0, INITIAL_VISIBLE_COUNT);
  }, [filteredCourses, isFiltered, showAllCourses]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Todas');
  };

  return (
    <section
      id="cursos"
      className="bg-white py-12 sm:py-16 lg:py-20 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D5FA6]">
              Oferta formativa
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Descubrí nuestros cursos
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
              Capacitaciones orientadas a desarrollar habilidades, aprender
              oficios y ampliar tus oportunidades.
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <p className="text-xs leading-relaxed text-slate-500 max-w-sm">
              Áreas de referencia provincial. La vigencia, días y horarios se
              confirman al consultar con la institución.
            </p>
          </Reveal>
        </div>

        {/* Search & Category Controls */}
        <Reveal delay={0.08} className="mt-6 flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <div className="relative w-full sm:max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar curso..."
                aria-label="Buscar curso por nombre"
                className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-8 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1D5FA6] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute top-1/2 right-1.5 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <p className="text-xs text-slate-500 tabular-nums shrink-0">
              Mostrando {displayedCourses.length} de {filteredCourses.length}{' '}
              capacitaciones
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar cursos por categoría"
            className="no-scrollbar flex items-center gap-1 overflow-x-auto rounded-lg bg-slate-100 p-1"
          >
            {COURSE_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#0B2559] text-white'
                      : 'text-slate-600 hover:bg-white/80 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Compact Course Grid or Empty State */}
        {filteredCourses.length === 0 ? (
          <div className="mt-7 rounded-xl border border-slate-200 bg-slate-50/70 px-5 py-10 text-center">
            <p className="font-display text-base font-semibold text-slate-900">
              No encontramos cursos con esos criterios
            </p>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              Probá con otro término o seleccioná todas las categorías.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 inline-flex h-10 items-center justify-center rounded-lg bg-[#0B2559] px-4 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-[#163B82]"
            >
              Mostrar todos los cursos
            </button>
          </div>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
              {displayedCourses.map((course, idx) => (
                <motion.article
                  key={course.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min((idx % 6) * 0.05, 0.25),
                    ease: INSTITUTIONAL_EASE,
                  }}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white transition-colors duration-150 hover:border-slate-300"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                    <SafeImage
                      src={course.image}
                      alt={course.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="flex flex-wrap items-center gap-x-1.5 text-[11px] text-slate-500">
                      <span className="font-medium text-[#1D5FA6]">
                        {course.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{course.modality}</span>
                    </div>

                    <h3 className="mt-1 font-display text-base font-semibold text-slate-900 leading-snug">
                      {course.name}
                    </h3>

                    <p className="mt-1.5 flex-1 text-xs sm:text-sm leading-relaxed text-slate-600 line-clamp-2">
                      {course.shortDescription}
                    </p>

                    <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                      <span className="text-[11px] text-slate-500 truncate">
                        {course.duration ||
                          ENROLLMENT_STATUS_TEXT[course.enrollmentStatus]}
                      </span>

                      <button
                        type="button"
                        onClick={() => setSelectedCourse(course)}
                        className="group/btn inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#0B2559] hover:text-[#1D5FA6] transition-colors shrink-0"
                      >
                        <span>Ver detalles</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {!isFiltered && filteredCourses.length > INITIAL_VISIBLE_COUNT && (
              <Reveal delay={0.05} className="mt-7 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllCourses((prev) => !prev)}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 text-xs sm:text-sm font-medium text-[#0B2559] transition-colors hover:border-[#0B2559] hover:bg-slate-50"
                >
                  {showAllCourses ? (
                    <>
                      <span>Mostrar menos</span>
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>
                        Ver todas las áreas ({filteredCourses.length})
                      </span>
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </Reveal>
            )}
          </>
        )}
      </div>

      <CourseModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
        onInquireCourse={onInquireCourse}
      />
    </section>
  );
}
