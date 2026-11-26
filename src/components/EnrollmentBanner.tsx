import { ArrowDown } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/contact';
import { INSTITUTION_DATA } from '../data/institution';
import { Reveal } from './MotionConfigWrapper';
import { PageContainer } from './PageContainer';
import { WhatsAppIcon } from './SocialIcons';

interface EnrollmentBannerProps {
  onConsultEnrollment: () => void;
}

export function EnrollmentBanner({
  onConsultEnrollment,
}: EnrollmentBannerProps) {
  const { enrollmentSection } = INSTITUTION_DATA;

  return (
    <section
      id="inscripciones"
      className="bg-[#0B2559] py-[var(--section-py-compact)] text-white"
    >
      <PageContainer>
        <Reveal className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-xl text-center md:text-left mx-auto md:mx-0">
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

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-white px-4 sm:px-5 text-xs sm:text-sm font-semibold text-[#0B2559] transition-colors hover:bg-slate-100 active:scale-[0.985] whitespace-nowrap"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#12733B]" />
              <span>Inscribirse por WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onConsultEnrollment}
              className="group inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-4 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-white/20 active:scale-[0.985] whitespace-nowrap"
            >
              <span>{enrollmentSection.ctaLabel}</span>
              <ArrowDown
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>
      </PageContainer>
    </section>
  );
}
