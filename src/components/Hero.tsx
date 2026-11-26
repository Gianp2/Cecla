import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { INSTITUTION_DATA } from '../data/institution';
import { scrollToSection } from '../utils/navigation';
import { INSTITUTIONAL_EASE } from './MotionConfigWrapper';
import { PageContainer } from './PageContainer';
import { SafeImage } from './SafeImage';

export function Hero() {
  const { hero } = INSTITUTION_DATA;

  return (
    <section
      id="inicio"
      className="relative isolate flex h-[calc(100svh-3rem)] min-h-[450px] max-h-[780px] sm:h-[calc(100svh-3.5rem)] sm:max-h-[820px] flex-col justify-end overflow-hidden bg-[#081A3E] text-white"
    >
      {/* Protagonist Institutional Photography with Soft Dark-Blue Overlay */}
      <motion.div
        initial={{ scale: 1.03, opacity: 0.9 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: INSTITUTIONAL_EASE }}
        className="absolute inset-0 -z-10"
      >
        <SafeImage
          src={hero.image}
          alt={hero.imageAlt}
          priority
          className="h-full w-full object-cover object-center"
          containerClassName="h-full w-full bg-[#0B2559]"
        />
        {/* Measured Soft Navy Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#040E24]/95 via-[#07183B]/70 to-[#081C44]/20"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#040E24]/85 via-[#07183B]/45 to-transparent"
        />
      </motion.div>

      {/* Clean Minimalist Editorial Content */}
      <PageContainer className="pb-[var(--section-py-compact)]">
        <div className="max-w-xl lg:max-w-2xl [text-shadow:0_1px_14px_rgba(4,14,36,0.55)]">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: INSTITUTIONAL_EASE }}
            className="text-[clamp(0.75rem,2.4vw,0.875rem)] font-semibold leading-snug tracking-[0.03em] text-slate-100"
          >
            {hero.kicker}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.06,
              ease: INSTITUTIONAL_EASE,
            }}
            className="mt-2 font-display text-[clamp(1.85rem,6vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.025em] text-white"
          >
            {hero.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.12,
              ease: INSTITUTIONAL_EASE,
            }}
            className="mt-3 max-w-[48ch] text-[clamp(0.9375rem,2.6vw,1.125rem)] font-normal leading-[1.45] sm:leading-[1.52] text-slate-100"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.18,
              ease: INSTITUTIONAL_EASE,
            }}
            className="mt-6"
          >
            <a
              href="#cursos"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#cursos');
              }}
              className="group inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 text-xs sm:text-sm font-semibold text-[#0B2559] transition-colors duration-150 hover:bg-slate-100 active:scale-[0.985] whitespace-nowrap"
            >
              <span>{hero.primaryCtaLabel}</span>
              <ArrowDown
                className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>
      </PageContainer>
    </section>
  );
}
