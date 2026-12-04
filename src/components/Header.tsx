import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Clock,
  Home,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { CONTACT_DATA } from '../data/contact';
import { COURSES_DATA } from '../data/courses';
import { INSTITUTION_DATA } from '../data/institution';
import { scrollToSection } from '../utils/navigation';
import { INSTITUTIONAL_EASE } from './MotionConfigWrapper';
import { PageContainer } from './PageContainer';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

interface NavLinkItem {
  label: string;
  href: string;
}

interface MobileNavItem extends NavLinkItem {
  subtitle: string;
  icon: typeof Home;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Institución', href: '#institucion' },
  { label: 'Historia', href: '#historia' },
  { label: 'Cursos', href: '#cursos' },
];

const MOBILE_NAV_LINKS: MobileNavItem[] = [
  {
    label: 'Inicio',
    href: '#inicio',
    subtitle: 'Portada principal',
    icon: Home,
  },
  {
    label: 'Institución',
    href: '#institucion',
    subtitle: 'Identidad y pilares educativos',
    icon: Building2,
  },
  {
    label: 'Historia',
    href: '#historia',
    subtitle: 'Trayectoria desde 2002',
    icon: Clock,
  },
  {
    label: 'Cursos',
    href: '#cursos',
    subtitle: `${COURSES_DATA.length} capacitaciones en oficios`,
    icon: BookOpen,
  },
  {
    label: 'Contacto',
    href: '#contacto',
    subtitle: 'Sede, teléfono y mapa',
    icon: Mail,
  },
];

const SECTION_IDS = ['inicio', 'institucion', 'historia', 'cursos', 'contacto'];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const headerOffset = 96;
      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= headerOffset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileOpen]);

  const handleNavClick = (href: string) => {
    const wasDrawerOpen = isMobileOpen;
    setIsMobileOpen(false);
    if (wasDrawerOpen) {
      window.setTimeout(() => scrollToSection(href), 140);
    } else {
      scrollToSection(href);
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b transition-all duration-300 backdrop-blur-xl backdrop-saturate-150 ${
          isScrolled
            ? 'bg-white/85 border-slate-200/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_6px_24px_-10px_rgba(11,37,89,0.12)]'
            : 'bg-white/75 border-slate-200/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]'
        }`}
      >
        <PageContainer className="flex h-16 sm:h-[72px] items-center justify-between gap-6">
          {/* Zone 1: Prominent Institutional Logo & Name */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#inicio');
            }}
            className="flex items-center gap-3 sm:gap-3.5 whitespace-nowrap shrink-0"
          >
            <img
              src={INSTITUTION_DATA.logoPath}
              alt={INSTITUTION_DATA.logoAlt}
              width={54}
              height={54}
              className="h-11 w-11 sm:h-[54px] sm:w-[54px] object-contain shrink-0"
            />
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0B2559] whitespace-nowrap shrink-0">
              {INSTITUTION_DATA.shortName}
            </span>
          </a>

          {/* Zone 2: Clean Editorial Nav Links with Consistent Spacing */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_LINKS.map((item) => {
              const isCurrent = `#${activeSection}` === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`relative py-1 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[#0B2559] after:transition-all after:duration-200 ${
                    isCurrent
                      ? 'text-[#0B2559] after:w-full'
                      : 'text-slate-700 hover:text-[#0B2559] after:w-0 hover:after:w-full'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Compact Primary Action & Refined Hamburger Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contacto');
              }}
              className="hidden lg:inline-flex h-8 items-center justify-center rounded-md bg-[#0B2559] px-3.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#163B82] whitespace-nowrap shrink-0"
            >
              Contacto
            </a>

            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={isMobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex lg:hidden h-10 w-10 -mr-1 items-center justify-center rounded-lg border border-slate-200/80 bg-white/80 text-[#0B2559] transition-colors hover:border-[#0B2559]/30 hover:bg-slate-50 active:scale-95"
            >
              <Menu className="h-5 w-5 stroke-[1.85]" aria-hidden="true" />
            </button>
          </div>
        </PageContainer>
      </header>

      {/* Mobile Drawer with Staggered Entrance Animations */}
      <AnimatePresence>
        {isMobileOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            id="mobile-nav-drawer"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: INSTITUTIONAL_EASE }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            />

            <motion.aside
              initial={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
              animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{
                duration: shouldReduceMotion ? 0.18 : 0.3,
                ease: INSTITUTIONAL_EASE,
              }}
              className="fixed top-0 right-0 bottom-0 flex w-[86%] max-w-xs flex-col bg-white shadow-2xl border-l border-slate-200/90"
            >
              {/* Institutional Drawer Header */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: 0.06, ease: INSTITUTIONAL_EASE }}
                className="flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-gradient-to-b from-[#F4F7FB] to-white px-5 shrink-0"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={INSTITUTION_DATA.logoPath}
                    alt={INSTITUTION_DATA.logoAlt}
                    width={44}
                    height={44}
                    className="h-11 w-11 object-contain shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="block font-display text-[15px] font-bold leading-tight text-[#0B2559] truncate">
                      {INSTITUTION_DATA.shortName}
                    </span>
                    <span className="block text-[11px] font-medium text-slate-500 truncate">
                      {INSTITUTION_DATA.locality}, {INSTITUTION_DATA.province}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsMobileOpen(false)}
                  aria-label="Cerrar menú"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-[#0B2559]"
                >
                  <X className="h-4.5 w-4.5" aria-hidden="true" />
                </button>
              </motion.div>

              {/* Organized Drawer Content */}
              <div className="flex flex-1 flex-col justify-between gap-5 overflow-y-auto px-4 py-5">
                <nav aria-label="Menú móvil">
                  <motion.p
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: 0.08,
                      ease: INSTITUTIONAL_EASE,
                    }}
                    className="mb-2.5 px-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1D5FA6]"
                  >
                    Navegación
                  </motion.p>

                  <ul className="space-y-1.5">
                    {MOBILE_NAV_LINKS.map((item, idx) => {
                      const Icon = item.icon;
                      const isCurrent = `#${activeSection}` === item.href;

                      return (
                        <motion.li
                          key={item.href}
                          initial={
                            shouldReduceMotion
                              ? false
                              : { opacity: 0, x: 16 }
                          }
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.26,
                            delay: shouldReduceMotion ? 0 : 0.1 + idx * 0.045,
                            ease: INSTITUTIONAL_EASE,
                          }}
                        >
                          <a
                            href={item.href}
                            onClick={(e) => {
                              e.preventDefault();
                              handleNavClick(item.href);
                            }}
                            aria-current={isCurrent ? 'location' : undefined}
                            className={`group flex items-center justify-between gap-3 rounded-xl px-2.5 py-2.5 transition-all duration-150 ${
                              isCurrent
                                ? 'bg-[#0B2559]/[0.06] ring-1 ring-[#0B2559]/15'
                                : 'hover:bg-slate-50 active:bg-slate-100/80'
                            }`}
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <span
                                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                                  isCurrent
                                    ? 'bg-[#0B2559] text-white'
                                    : 'bg-[#E8EFF8]/85 text-[#0B2559] group-hover:bg-[#0B2559] group-hover:text-white'
                                }`}
                              >
                                <Icon className="h-4 w-4" aria-hidden="true" />
                              </span>

                              <span className="min-w-0">
                                <span className="flex items-center gap-1.5">
                                  <span
                                    className={`font-display text-[14.5px] font-semibold leading-tight ${
                                      isCurrent
                                        ? 'text-[#0B2559]'
                                        : 'text-slate-900 group-hover:text-[#0B2559]'
                                    }`}
                                  >
                                    {item.label}
                                  </span>
                                </span>
                                <span className="mt-0.5 block text-[11px] text-slate-500 truncate">
                                  {item.subtitle}
                                </span>
                              </span>
                            </span>

                            <ArrowRight
                              className={`h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 ${
                                isCurrent
                                  ? 'text-[#0B2559]'
                                  : 'text-slate-400 group-hover:text-[#0B2559]'
                              }`}
                              aria-hidden="true"
                            />
                          </a>
                        </motion.li>
                      );
                    })}
                  </ul>
                </nav>

                {/* Organized Direct Contact Card */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: shouldReduceMotion ? 0 : 0.28,
                    ease: INSTITUTIONAL_EASE,
                  }}
                  className="rounded-xl border border-slate-200/85 bg-slate-50/85 p-3.5 space-y-3"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1D5FA6]">
                    Atención directa
                  </p>

                  <div className="space-y-2 text-xs text-slate-600">
                    <a
                      href={CONTACT_DATA.phoneHref}
                      className="flex items-center gap-2.5 font-semibold text-slate-900 hover:text-[#0B2559] tabular-nums"
                    >
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-[#1D5FA6]">
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{CONTACT_DATA.phoneDisplay}</span>
                    </a>

                    <div className="flex items-start gap-2.5">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-[#1D5FA6]">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="pt-1 leading-snug text-slate-700">
                        {CONTACT_DATA.address}, {INSTITUTION_DATA.locality}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-200/70">
                    <a
                      href={CONTACT_DATA.social.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram de CECLA N.º 111"
                      className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-[#0B2559] transition-colors hover:border-[#0B2559]"
                    >
                      <InstagramIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>Instagram</span>
                    </a>

                    <a
                      href={CONTACT_DATA.social.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook de CECLA N.º 111"
                      className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-[#0B2559] transition-colors hover:border-[#0B2559]"
                    >
                      <FacebookIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>Facebook</span>
                    </a>
                  </div>
                </motion.div>
              </div>

              {/* Clean Institutional Signature Footer */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.24,
                  delay: shouldReduceMotion ? 0 : 0.34,
                }}
                className="border-t border-slate-200/80 bg-slate-50/90 px-5 py-3 shrink-0"
              >
                <p className="text-[11px] font-medium leading-snug text-slate-500 text-center">
                  {INSTITUTION_DATA.fullName}
                </p>
              </motion.div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
