import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { INSTITUTION_DATA } from '../data/institution';

interface NavLinkItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Institución', href: '#institucion' },
  { label: 'Historia', href: '#historia' },
  { label: 'Cursos', href: '#cursos' },
  { label: 'Galería', href: '#galeria' },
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
    setIsMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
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
        <div className="mx-auto flex h-12 sm:h-14 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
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
        </div>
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
              className="fixed top-0 right-0 bottom-0 flex w-[80%] max-w-xs flex-col bg-white/92 backdrop-blur-xl backdrop-saturate-150 shadow-xl border-l border-slate-200/80"
            >
              <div className="flex h-12 items-center justify-between border-b border-slate-200/80 px-4">
                <div className="flex items-center gap-2">
                  <img
                    src={INSTITUTION_DATA.logoPath}
                    alt={INSTITUTION_DATA.logoAlt}
                    width={26}
                    height={26}
                    className="h-6.5 w-6.5 object-contain"
                  />
                  <span className="font-display text-sm font-bold text-[#0B2559]">
                    {INSTITUTION_DATA.shortName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileOpen(false)}
                  aria-label="Cerrar menú"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Menú móvil"
                className="flex-1 overflow-y-auto px-3 py-4"
              >
                <ul className="divide-y divide-slate-100">
                  {[...NAV_LINKS, { label: 'Contacto', href: '#contacto' }].map(
                    (item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(item.href);
                          }}
                          className="flex min-h-[46px] items-center justify-between px-2 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:text-[#0B2559]"
                        >
                          <span>{item.label}</span>
                          <ArrowRight
                            className="h-4 w-4 text-slate-400"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    )
                  )}
                </ul>
              </nav>

              <div className="border-t border-slate-200/80 px-4 py-4 bg-slate-50/70">
                <p className="text-xs text-slate-500">
                  {INSTITUTION_DATA.fullName} · {INSTITUTION_DATA.locality}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
