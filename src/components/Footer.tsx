import { Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_DATA } from '../data/contact';
import { INSTITUTION_DATA } from '../data/institution';
import { scrollToSection } from '../utils/navigation';
import { PageContainer } from './PageContainer';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

const QUICK_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Institución', href: '#institucion' },
  { label: 'Nuestra historia', href: '#historia' },
  { label: 'Cursos', href: '#cursos' },
  { label: 'Contacto', href: '#contacto' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300">
      <PageContainer className="flex min-h-[calc(100dvh-4rem)] flex-col justify-between gap-6 pt-7 pb-12 sm:pt-9 md:min-h-0 md:pt-10 md:pb-6">
        <div className="grid flex-1 grid-cols-1 content-evenly gap-6 sm:gap-7 md:flex-initial md:grid-cols-12 md:content-normal">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl bg-white p-1.5 shrink-0">
                <img
                  src={INSTITUTION_DATA.logoPath}
                  alt={INSTITUTION_DATA.logoAlt}
                  width={48}
                  height={48}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-base font-bold text-white">
                  {INSTITUTION_DATA.shortName}
                </p>
                <p className="text-xs text-slate-400">
                  {INSTITUTION_DATA.locality}, {INSTITUTION_DATA.province}
                </p>
              </div>
            </div>

            <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-slate-400">
              {INSTITUTION_DATA.fullName}. Educación pública orientada a la
              capacitación laboral y el aprendizaje de oficios para jóvenes y
              adultos.
            </p>

            <p className="text-xs text-slate-500">
              {INSTITUTION_DATA.dependency}
            </p>
          </div>

          {/* Quick Links (compact wrapped layout on mobile, vertical column on desktop) */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Enlaces rápidos
            </h3>
            <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs sm:text-sm md:mt-3 md:block md:space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="inline-block py-0.5 text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="md:col-span-4 space-y-2.5 md:space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Contacto y ubicación
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin
                  className="h-4 w-4 text-slate-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  {CONTACT_DATA.address}, {CONTACT_DATA.locality}
                </span>
              </li>

              <li className="flex items-center gap-2">
                <Phone
                  className="h-4 w-4 text-slate-400 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={CONTACT_DATA.phoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {CONTACT_DATA.phoneDisplay}
                </a>
              </li>

              <li className="flex items-center gap-2">
                <Mail
                  className="h-4 w-4 text-slate-400 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={CONTACT_DATA.emailHref}
                  className="break-all hover:text-white transition-colors"
                >
                  {CONTACT_DATA.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="shrink-0 border-t border-slate-800 pt-5 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-sm">
            <a
              href={CONTACT_DATA.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-slate-300 transition-colors hover:text-white"
            >
              <InstagramIcon className="h-4 w-4" />
              <span>Instagram</span>
            </a>
            <span className="text-slate-700" aria-hidden="true">
              ·
            </span>
            <a
              href={CONTACT_DATA.social.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-slate-300 transition-colors hover:text-white"
            >
              <FacebookIcon className="h-4 w-4" />
              <span>Facebook</span>
            </a>
            <span className="text-slate-700" aria-hidden="true">
              ·
            </span>
            <a
              href={CONTACT_DATA.googleMapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-slate-300 transition-colors hover:text-white"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Cómo llegar</span>
            </a>
          </div>

          <div className="mt-3.5 space-y-1.5 text-xs text-slate-500">
            <p className="tabular-nums">
              © {currentYear} {INSTITUTION_DATA.shortName} —{' '}
              {INSTITUTION_DATA.fullName}.
            </p>
            <div>
              <a
                href="https://www.instagram.com/gian_pasquinelli"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Desarrollado por G. Pasquinelli — Instagram"
                className="inline-flex items-center justify-center py-0.5 text-xs font-medium text-slate-400 transition-colors hover:text-white whitespace-nowrap"
              >
                <span>Desarrollado por G. Pasquinelli</span>
              </a>
            </div>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
