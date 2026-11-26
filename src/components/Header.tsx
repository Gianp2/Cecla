import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, MapPin, Menu, Phone, X } from 'lucide-react';
import { CONTACT_DATA } from '../data/contact';
import { INSTITUTION_DATA } from '../data/institution';
import { scrollToSection } from '../utils/navigation';
import { PageContainer } from './PageContainer';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

interface NavLinkItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Institución', href: '#institucion' },
  { label: 'Historia', href: '#historia' },
  { label: 'Cursos', href: '#cursos' },
];

const MOBILE_NAV_LINKS: NavLinkItem[] = [
  ...NAV_LINKS,
  { label: 'Inscripciones', href: '#inscripciones' },
  { label: 'Contacto', href: '#contacto' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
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
      window.setTimeout(() => scrollToSection(href), 120);
    } else {
      scrollToSection(href);
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b transition-all duration-300 backdrop-blur-xl backdrop-saturate-150 ${
          isScrolled
            ? 'bg-white/80 border-slate-200/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_6px_24px_-10px_rgba(11,37,89,0.12)]'
            : 'bg-white/72 border-slate-200/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]'
        }`}
      >
        <PageContainer className="flex h-12 sm:h-14 items-center justify-between gap-6">
          {/* Zone 1: Compact Proportionate Logo & Institutional Name */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#inicio');
            }}
            className="flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <img
              src={INSTITUTION_DATA.logoPath}
              alt={INSTITUTION_DATA.logoAlt}
              width={28}
              height={28}
              className="h-7 w-7 sm:h-8 sm:w-8 object-contain shrink-0"
            />
            <span className="font-display text-sm sm:text-[15px] font-bold tracking-tight text-[#0B2559] whitespace-nowrap shrink-0">
              {INSTITUTION_DATA.shortName}
            </span>
          </a>

          {/* Zone 2: Clean Editorial Nav Links with Consistent Spacing */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="relative py-1 text-[13px] font-medium text-slate-700 hover:text-[#0B2559] transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#0B2559] after:transition-all after:duration-200 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Compact Primary Action & Minimalist Hamburger */}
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
              className="inline-flex lg:hidden h-9 w-9 -mr-1.5 items-center justify-center rounded-md text-[#0B2559] transition-colors hover:bg-slate-100/80"
            >
              <Menu className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
            </button>
          </div>
        </PageContainer>
      </header>

      {/* Mobile Drawer */}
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
              transition={{ duration: 0.2 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 flex w-[84%] max-w-xs flex-col bg-white/96 backdrop-blur-xl backdrop-saturate-150 shadow-2xl border-l border-slate-200/80"
            >
              {/* Drawer Header */}
              <div className="flex h-14 items-center justify-between border-b border-slate-200/80 px-5 shrink-0">
                <div className="flex items-center gap-2.5">
                  <img
                    src={INSTITUTION_DATA.logoPath}
                    alt={INSTITUTION_DATA.logoAlt}
                    width={28}
                    height={28}
                    className="h-7 w-7 object-contain"
                  />
                  <div>
                    <span className="block font-display text-sm font-bold leading-tight text-[#0B2559]">
                      {INSTITUTION_DATA.shortName}
                    </span>
                    <span className="block text-[11px] text-slate-500">
                      {INSTITUTION_DATA.locality}, {INSTITUTION_DATA.province}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileOpen(false)}
                  aria-label="Cerrar menú"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Balanced Drawer Body: Spaced Sections + Direct Contact Info */}
              <div className="flex flex-1 flex-col justify-between gap-6 overflow-y-auto px-5 py-6">
                <nav aria-label="Menú móvil">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1D5FA6]">
                    Secciones
                  </p>
                  <ul className="divide-y divide-slate-100">
                    {MOBILE_NAV_LINKS.map((item, idx) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(item.href);
                          }}
                          className="group flex min-h-[52px] items-center justify-between py-3 text-[15px] font-medium text-slate-800 transition-colors hover:text-[#0B2559]"
                        >
                          <span className="flex items-center gap-3">
                            <span className="font-display text-xs font-semibold text-[#1D5FA6]/80 tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span>{item.label}</span>
                          </span>
                          <ArrowRight
                            className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#0B2559]"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Institutional Quick Contact & Actions */}
                <div className="space-y-4 border-t border-slate-200/80 pt-5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1D5FA6]">
                      Atención directa
                    </p>
                    <div className="mt-2.5 space-y-2 text-xs text-slate-600">
                      <a
                        href={CONTACT_DATA.phoneHref}
                        className="flex items-center gap-2 font-medium text-slate-800 hover:text-[#0B2559] tabular-nums"
                      >
                        <Phone
                          className="h-3.5 w-3.5 text-[#1D5FA6] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{CONTACT_DATA.phoneDisplay}</span>
                      </a>
                      <p className="flex items-start gap-2">
                        <MapPin
                          className="h-3.5 w-3.5 text-[#1D5FA6] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>
                          {CONTACT_DATA.address}, {INSTITUTION_DATA.locality}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={CONTACT_DATA.social.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram de CECLA N.º 111"
                      className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-[#0B2559] transition-colors hover:border-[#0B2559]"
                    >
                      <InstagramIcon className="h-4 w-4" />
                      <span>Instagram</span>
                    </a>

                    <a
                      href={CONTACT_DATA.social.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook de CECLA N.º 111"
                      className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-[#0B2559] transition-colors hover:border-[#0B2559]"
                    >
                      <FacebookIcon className="h-4 w-4" />
                      <span>Facebook</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Institutional Signature Footer */}
              <div className="border-t border-slate-200/80 bg-slate-50/80 px-5 py-3.5 shrink-0">
                <p className="text-[11px] leading-snug text-slate-500 text-center">
                  {INSTITUTION_DATA.fullName} · CUE {INSTITUTION_DATA.cue}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
