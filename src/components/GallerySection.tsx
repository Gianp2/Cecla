import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_DATA } from '../data/gallery';
import type { GalleryCategory } from '../types/institution';
import { LightboxModal } from './LightboxModal';
import {
  INSTITUTIONAL_EASE,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from './MotionConfigWrapper';
import { SafeImage } from './SafeImage';

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<
    'Todas' | GalleryCategory
  >('Todas');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'Todas') return GALLERY_DATA;
    return GALLERY_DATA.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    setCarouselIndex(0);
  }, [selectedCategory]);

  useEffect(() => {
    if (
      isAutoplayPaused ||
      lightboxIndex !== null ||
      filteredItems.length <= 1
    ) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % filteredItems.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [isAutoplayPaused, lightboxIndex, filteredItems.length]);

  const handlePrev = () => {
    setIsAutoplayPaused(true);
    setCarouselIndex(
      (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
    );
  };

  const handleNext = () => {
    setIsAutoplayPaused(true);
    setCarouselIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
  };

  const currentSlide = filteredItems[carouselIndex] || filteredItems[0];

  return (
    <section
      id="galeria"
      className="bg-slate-50/70 py-12 sm:py-16 lg:py-20 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D5FA6]">
              Galería institucional
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Espacios y vida institucional
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <p className="text-xs text-slate-500 max-w-xs">
              Registro por áreas formativas, listo para incorporar fotografías
              propias de la institución.
            </p>
          </Reveal>
        </div>

        {/* Category Filter Tabs */}
        <Reveal delay={0.07}>
          <div
            role="tablist"
            aria-label="Categorías de la galería"
            className="no-scrollbar mt-5 flex items-center gap-1 overflow-x-auto rounded-lg bg-slate-200/70 p-1"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0B2559] text-white'
                      : 'text-slate-700 hover:bg-white/80 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Photo-First Carousel Stage */}
        {currentSlide && (
          <Reveal delay={0.04}>
            <div
              className="mt-5 overflow-hidden rounded-xl border border-slate-200/90 bg-white"
              onMouseEnter={() => setIsAutoplayPaused(true)}
              onMouseLeave={() => setIsAutoplayPaused(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:max-h-[480px] w-full overflow-hidden bg-slate-100">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={{ opacity: 0.45 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.45 }}
                    transition={{ duration: 0.3, ease: INSTITUTIONAL_EASE }}
                    className="h-full w-full"
                  >
                    <SafeImage
                      src={currentSlide.image}
                      alt={currentSlide.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {filteredItems.length > 1 && (
                  <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 items-center justify-between pointer-events-none">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Imagen anterior"
                      className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0B2559] shadow-xs transition-colors hover:bg-white"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Imagen siguiente"
                      className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0B2559] shadow-xs transition-colors hover:bg-white"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setLightboxIndex(carouselIndex)}
                  aria-label={`Ampliar fotografía: ${currentSlide.title}`}
                  className="absolute right-3 bottom-3 inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0B2559]/85 px-3 text-xs font-medium text-white backdrop-blur-xs transition-colors hover:bg-[#0B2559]"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ampliar</span>
                </button>
              </div>

              {/* Clean Minimalist Caption Footer */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-slate-200/80 px-4 py-3.5 sm:px-5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#1D5FA6]">
                      {currentSlide.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {carouselIndex + 1} / {filteredItems.length}
                    </span>
                  </div>
                  <h3 className="mt-0.5 font-display text-sm sm:text-base font-semibold text-slate-900 truncate">
                    {currentSlide.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600 line-clamp-1">
                    {currentSlide.description}
                  </p>
                </div>

                {filteredItems.length > 1 && (
                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                    <div
                      className="flex items-center gap-1.5"
                      role="group"
                      aria-label="Indicadores del carrusel"
                    >
                      {filteredItems.map((item, index) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setIsAutoplayPaused(true);
                            setCarouselIndex(index);
                          }}
                          aria-label={`Ir a imagen ${index + 1}: ${item.title}`}
                          aria-current={index === carouselIndex}
                          className={`h-2 rounded-full transition-all ${
                            index === carouselIndex
                              ? 'w-5 bg-[#0B2559]'
                              : 'w-2 bg-slate-300 hover:bg-slate-400'
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsAutoplayPaused((prev) => !prev)}
                      aria-label={
                        isAutoplayPaused
                          ? 'Reanudar reproducción automática'
                          : 'Pausar reproducción automática'
                      }
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                    >
                      {isAutoplayPaused ? (
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        )}

        {/* Compact Thumbnail Strip */}
        {filteredItems.length > 1 && (
          <StaggerGroup className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-6 sm:gap-3">
            {filteredItems.map((item, idx) => {
              const isCurrent = idx === carouselIndex;
              return (
                <StaggerItem key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAutoplayPaused(true);
                      setCarouselIndex(idx);
                    }}
                    onDoubleClick={() => setLightboxIndex(idx)}
                    aria-label={`Seleccionar: ${item.title}`}
                    className={`group w-full overflow-hidden rounded-lg border bg-white text-left transition-colors ${
                      isCurrent
                        ? 'border-[#0B2559] ring-1 ring-[#0B2559]'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="truncate px-2 py-1.5 text-[11px] font-medium text-slate-700">
                      {item.category}
                    </p>
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        )}
      </div>

      <LightboxModal
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </section>
  );
}
