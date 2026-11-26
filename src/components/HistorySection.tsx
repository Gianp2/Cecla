import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { HISTORY_DATA } from '../data/history';
import type { HistoryMilestone } from '../types/institution';
import { INSTITUTIONAL_EASE, Reveal } from './MotionConfigWrapper';
import { PageContainer } from './PageContainer';

const DESKTOP_COL_STARTS = [
  'col-start-1',
  'col-start-3',
  'col-start-5',
  'col-start-7',
  'col-start-9',
] as const;

interface TimelineNodeProps {
  isVisible: boolean;
  delay?: number;
}

function TimelineNode({ isVisible, delay = 0 }: TimelineNodeProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <span
        aria-hidden="true"
        className="relative z-10 block h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[#1D5FA6] bg-white transition-transform duration-200 group-hover:scale-125 group-hover:border-[#0B2559]"
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className="relative z-10 flex h-3.5 w-3.5 shrink-0 items-center justify-center"
    >
      {/* Subtle single ripple when the timeline reaches this milestone */}
      <motion.span
        initial={{ scale: 0.75, opacity: 0 }}
        animate={
          isVisible
            ? { scale: [0.85, 2.4], opacity: [0.55, 0] }
            : { scale: 0.75, opacity: 0 }
        }
        transition={{
          duration: 0.75,
          delay: delay + 0.06,
          ease: INSTITUTIONAL_EASE,
        }}
        className="pointer-events-none absolute inset-0 rounded-full border border-[#1D5FA6]/80"
      />

      {/* Crisp circular indicator */}
      <span className="block transition-transform duration-200 group-hover:scale-125">
        <motion.span
          initial={{ scale: 0.35, opacity: 0 }}
          animate={
            isVisible ? { scale: 1, opacity: 1 } : { scale: 0.35, opacity: 0 }
          }
          transition={{
            duration: 0.38,
            delay,
            ease: INSTITUTIONAL_EASE,
          }}
          className="block h-3.5 w-3.5 rounded-full border-2 border-[#1D5FA6] bg-white transition-colors duration-200 group-hover:border-[#0B2559]"
        />
      </span>
    </span>
  );
}

interface MilestoneYearProps {
  year: string;
  isVisible: boolean;
  yearClassName?: string;
  baseDelay?: number;
}

function MilestoneYear({
  year,
  isVisible,
  yearClassName = 'text-xl lg:text-2xl',
  baseDelay = 0,
}: MilestoneYearProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div>
      {/* Masked editorial sweep-up for the year */}
      <div className="-my-1 overflow-hidden py-1">
        <motion.p
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { y: '100%', opacity: 0, scale: 0.94 }
          }
          animate={
            isVisible
              ? { y: '0%', opacity: 1, scale: 1 }
              : shouldReduceMotion
                ? { opacity: 0 }
                : { y: '100%', opacity: 0, scale: 0.94 }
          }
          transition={{
            duration: 0.54,
            delay: baseDelay + 0.08,
            ease: INSTITUTIONAL_EASE,
          }}
          style={{ originX: 0, originY: 1 }}
          className={`font-display font-bold leading-tight tracking-tight text-[#1D5FA6] tabular-nums transition-colors duration-200 group-hover:text-[#0B2559] ${yearClassName}`}
        >
          {year}
        </motion.p>
      </div>

      {/* Institutional blue accent rule sweeping beneath the year */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? { opacity: 0 } : { scaleX: 0, opacity: 0 }}
        animate={
          isVisible
            ? { scaleX: 1, opacity: 1 }
            : shouldReduceMotion
              ? { opacity: 0 }
              : { scaleX: 0, opacity: 0 }
        }
        transition={{
          duration: 0.42,
          delay: baseDelay + 0.2,
          ease: INSTITUTIONAL_EASE,
        }}
        style={{ originX: 0 }}
        className="mt-1.5 h-[2px] w-7 bg-[#1D5FA6]/85 transition-all duration-200 group-hover:w-10 group-hover:bg-[#0B2559]"
      />
    </div>
  );
}

interface MilestoneBodyProps {
  milestone: HistoryMilestone;
  isVisible: boolean;
  baseDelay?: number;
  className?: string;
}

function MilestoneBody({
  milestone,
  isVisible,
  baseDelay = 0,
  className = '',
}: MilestoneBodyProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { y: 10, opacity: 0 }}
      animate={
        isVisible
          ? { y: 0, opacity: 1 }
          : shouldReduceMotion
            ? { opacity: 0 }
            : { y: 10, opacity: 0 }
      }
      transition={{
        duration: 0.46,
        delay: baseDelay + 0.22,
        ease: INSTITUTIONAL_EASE,
      }}
      className={className}
    >
      <h3 className="font-display text-[15px] font-semibold leading-snug text-slate-900 sm:text-base">
        {milestone.title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
        {milestone.description}
      </p>
    </motion.div>
  );
}

interface MilestoneContentProps {
  milestone: HistoryMilestone;
  isVisible: boolean;
  yearClassName?: string;
  baseDelay?: number;
}

function MilestoneContent({
  milestone,
  isVisible,
  yearClassName = 'text-xl lg:text-2xl',
  baseDelay = 0,
}: MilestoneContentProps) {
  return (
    <div>
      <MilestoneYear
        year={milestone.year}
        isVisible={isVisible}
        yearClassName={yearClassName}
        baseDelay={baseDelay}
      />
      <MilestoneBody
        milestone={milestone}
        isVisible={isVisible}
        baseDelay={baseDelay}
        className="mt-2"
      />
    </div>
  );
}

interface MobileTimelineItemProps {
  milestone: HistoryMilestone;
  index: number;
}

function MobileTimelineItem({ milestone, index }: MobileTimelineItemProps) {
  const itemRef = useRef<HTMLLIElement>(null);
  const isInView = useInView(itemRef, { once: true, amount: 'some' });
  const delay = index === 0 ? 0.04 : 0.02;

  return (
    <li ref={itemRef} className="group relative pl-6 sm:pl-8">
      <div className="absolute top-1.5 left-0">
        <TimelineNode isVisible={isInView} delay={delay} />
      </div>

      {/* Dedicated sticky year column beside the title and paragraph so the year stays visible without overlapping text */}
      <div className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-start gap-x-3 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-x-6">
        <div className="sticky top-16 self-start sm:top-[4.5rem]">
          <MilestoneYear
            year={milestone.year}
            isVisible={isInView}
            yearClassName="text-lg sm:text-xl"
            baseDelay={delay}
          />
        </div>

        <MilestoneBody
          milestone={milestone}
          isVisible={isInView}
          baseDelay={delay}
          className="pt-0.5"
        />
      </div>
    </li>
  );
}

export function HistorySection() {
  const milestones = HISTORY_DATA.milestones;
  const useAlternatingDesktopGrid = milestones.length === 5;
  const shouldReduceMotion = useReducedMotion();

  const desktopTimelineRef = useRef<HTMLOListElement>(null);
  const isDesktopInView = useInView(desktopTimelineRef, {
    once: true,
    amount: 'some',
  });

  const mobileTimelineRef = useRef<HTMLDivElement>(null);
  const isMobileAxisInView = useInView(mobileTimelineRef, {
    once: true,
    amount: 'some',
  });

  return (
    <section
      id="historia"
      aria-labelledby="historia-heading"
      className="overflow-x-clip border-b border-slate-200/70 bg-slate-50/70 py-[var(--section-py)]"
    >
      <PageContainer>
        {/* Editorial Intro */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D5FA6]">
              {HISTORY_DATA.kicker}
            </p>
            <h2
              id="historia-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              {HISTORY_DATA.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base font-medium text-[#1D5FA6]">
              {HISTORY_DATA.subtitle}
            </p>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-8">
            <div className="max-w-3xl space-y-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {HISTORY_DATA.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Desktop Timeline: Balanced Alternating Horizontal Composition */}
        <div className="mt-12 hidden lg:mt-14 lg:block">
          {useAlternatingDesktopGrid ? (
            <motion.ol
              ref={desktopTimelineRef}
              className="relative grid grid-cols-11 grid-rows-[auto_16px_auto] gap-x-4"
            >
              {/* Crisp Institutional Blue Horizontal Axis */}
              <li
                aria-hidden="true"
                role="presentation"
                className="col-span-full row-start-2 ml-[7px] list-none self-center"
              >
                <div className="relative h-[2px] w-full">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#1D5FA6]/35 via-[#1D5FA6]/30 to-transparent" />
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { scaleX: 0, opacity: 0.85 }
                    }
                    animate={
                      isDesktopInView
                        ? { scaleX: 1, opacity: 1 }
                        : shouldReduceMotion
                          ? { opacity: 0 }
                          : { scaleX: 0, opacity: 0.85 }
                    }
                    transition={{
                      duration: 0.9,
                      delay: 0.04,
                      ease: INSTITUTIONAL_EASE,
                    }}
                    style={{ originX: 0 }}
                    className="absolute inset-0 bg-gradient-to-r from-[#0B2559] via-[#1D5FA6] to-[#1D5FA6]/25"
                  />
                </div>
              </li>

              {milestones.map((milestone, index) => {
                const isTop = index % 2 === 0;
                const colStart = DESKTOP_COL_STARTS[index];
                const baseDelay = 0.08 + index * 0.13;

                return (
                  <li
                    key={milestone.id}
                    className={`group ${colStart} col-span-3 flex flex-col ${
                      isTop
                        ? 'row-start-1 row-span-2 justify-between'
                        : 'row-start-2 row-span-2 justify-start'
                    }`}
                  >
                    {isTop ? (
                      <>
                        <div className="pr-3">
                          <MilestoneContent
                            milestone={milestone}
                            isVisible={isDesktopInView}
                            yearClassName="text-2xl xl:text-[26px]"
                            baseDelay={baseDelay}
                          />
                        </div>
                        <motion.div
                          aria-hidden="true"
                          initial={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { scaleY: 0, opacity: 0 }
                          }
                          animate={
                            isDesktopInView
                              ? { scaleY: 1, opacity: 1 }
                              : shouldReduceMotion
                                ? { opacity: 0 }
                                : { scaleY: 0, opacity: 0 }
                          }
                          transition={{
                            duration: 0.36,
                            delay: baseDelay + 0.06,
                            ease: INSTITUTIONAL_EASE,
                          }}
                          style={{ originY: 1 }}
                          className="ml-[6.25px] mt-3 min-h-5 w-[1.5px] flex-1 bg-[#1D5FA6]/60 transition-colors duration-200 group-hover:bg-[#0B2559]"
                        />
                        <div className="flex h-4 items-center">
                          <TimelineNode
                            isVisible={isDesktopInView}
                            delay={baseDelay}
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex h-4 items-center">
                          <TimelineNode
                            isVisible={isDesktopInView}
                            delay={baseDelay}
                          />
                        </div>
                        <motion.div
                          aria-hidden="true"
                          initial={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { scaleY: 0, opacity: 0 }
                          }
                          animate={
                            isDesktopInView
                              ? { scaleY: 1, opacity: 1 }
                              : shouldReduceMotion
                                ? { opacity: 0 }
                                : { scaleY: 0, opacity: 0 }
                          }
                          transition={{
                            duration: 0.36,
                            delay: baseDelay + 0.06,
                            ease: INSTITUTIONAL_EASE,
                          }}
                          style={{ originY: 0 }}
                          className="mb-3 ml-[6.25px] h-5 w-[1.5px] bg-[#1D5FA6]/60 transition-colors duration-200 group-hover:bg-[#0B2559]"
                        />
                        <div className="pr-3">
                          <MilestoneContent
                            milestone={milestone}
                            isVisible={isDesktopInView}
                            yearClassName="text-2xl xl:text-[26px]"
                            baseDelay={baseDelay}
                          />
                        </div>
                      </>
                    )}
                  </li>
                );
              })}
            </motion.ol>
          ) : (
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute top-[6px] right-0 left-[7px] h-[2px] bg-[#1D5FA6]/75"
              />
              <ol
                ref={desktopTimelineRef}
                className="grid grid-cols-3 gap-8 xl:grid-cols-5"
              >
                {milestones.map((milestone, index) => (
                  <li key={milestone.id} className="group relative pt-7">
                    <div className="absolute top-0 left-0">
                      <TimelineNode
                        isVisible={isDesktopInView}
                        delay={index * 0.1}
                      />
                    </div>
                    <MilestoneContent
                      milestone={milestone}
                      isVisible={isDesktopInView}
                      yearClassName="text-2xl"
                      baseDelay={index * 0.1}
                    />
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="mt-9 lg:hidden">
          <div ref={mobileTimelineRef} className="relative max-w-2xl">
            {/* Crisp Vertical Institutional Blue Line */}
            <div
              aria-hidden="true"
              className="absolute top-[13px] bottom-2 left-[6px] w-[2px]"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-[#1D5FA6]/35 via-[#1D5FA6]/30 to-transparent" />
              <motion.div
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { scaleY: 0, opacity: 0.85 }
                }
                animate={
                  isMobileAxisInView
                    ? { scaleY: 1, opacity: 1 }
                    : shouldReduceMotion
                      ? { opacity: 0 }
                      : { scaleY: 0, opacity: 0.85 }
                }
                transition={{ duration: 0.85, ease: INSTITUTIONAL_EASE }}
                style={{ originY: 0 }}
                className="absolute inset-0 bg-gradient-to-b from-[#0B2559] via-[#1D5FA6] to-[#1D5FA6]/30"
              />
            </div>

            <ol className="space-y-7 sm:space-y-8">
              {milestones.map((milestone, index) => (
                <MobileTimelineItem
                  key={milestone.id}
                  milestone={milestone}
                  index={index}
                />
              ))}
            </ol>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
