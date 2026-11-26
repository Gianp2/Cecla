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
      <PageContainer className="py-[var(--section-py-compact)]">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white p-1 shrink-0">
                <img
                  src={INSTITUTION_DATA.logoPath}
                  alt={INSTITUTION_DATA.logoAlt}
                  width={36}
                  height={36}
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

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Enlaces rápidos
            </h3>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm">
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
          <div className="md:col-span-4 space-y-3">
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

        <div className="mt-9 border-t border-slate-800 pt-6 pb-14 sm:pb-4 text-center">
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

          <div className="mt-4 space-y-1 text-xs text-slate-500">
            <p className="tabular-nums">
              © {currentYear} {INSTITUTION_DATA.shortName} —{' '}
              {INSTITUTION_DATA.fullName}.
            </p>
            <p>
              {INSTITUTION_DATA.locality}, {INSTITUTION_DATA.province}.
            </p>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
