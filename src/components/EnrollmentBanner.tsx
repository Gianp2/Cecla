import { ArrowDown } from 'lucide-react';
import { INSTITUTION_DATA } from '../data/institution';
import { Reveal } from './MotionConfigWrapper';

interface EnrollmentBannerProps {
  onConsultEnrollment: () => void;
}

export function EnrollmentBanner({
  onConsultEnrollment,
}: EnrollmentBannerProps) {
  const { enrollmentSection } = INSTITUTION_DATA;

  return (
    <section id="inscripciones" className="bg-[#0B2559] py-10 sm:py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
              {enrollmentSection.kicker}
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {enrollmentSection.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-200">
              {enrollmentSection.description}
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onConsultEnrollment}
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 sm:px-6 text-sm font-semibold text-[#0B2559] transition-colors hover:bg-slate-100 active:scale-[0.985] whitespace-nowrap"
            >
              <span>{enrollmentSection.ctaLabel}</span>
              <ArrowDown
                className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
