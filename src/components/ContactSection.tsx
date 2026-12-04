import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { CONTACT_DATA, buildWhatsAppUrl } from '../data/contact';
import { Reveal } from './MotionConfigWrapper';
import { PageContainer } from './PageContainer';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';

export function ContactSection() {

  return (
    <section
      id="contacto"
      className="bg-slate-50/70 py-[var(--section-py)] border-b border-slate-200/70"
    >
      <PageContainer>
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D5FA6]">
            {CONTACT_DATA.sectionKicker}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {CONTACT_DATA.sectionTitle}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
            {CONTACT_DATA.sectionSubtitle}
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Unified Institutional Contact Directory */}
          <Reveal className="lg:col-span-5 flex flex-col justify-center">
            <dl className="divide-y divide-slate-200/80 border-y border-slate-200/80 text-sm">
              <div className="flex items-start gap-3.5 py-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-[#0B2559]">
                  <Phone className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Teléfono y WhatsApp
                  </dt>
                  <dd className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a
                      href={CONTACT_DATA.phoneHref}
                      className="font-display font-semibold text-[#0B2559] hover:underline tabular-nums"
                    >
                      {CONTACT_DATA.phoneDisplay}
                    </a>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-display text-xs font-semibold text-[#12733B] hover:underline"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>WhatsApp</span>
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-[#0B2559]">
                  <Mail className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-slate-500">
                    Correo electrónico
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={CONTACT_DATA.emailHref}
                      className="break-all font-display font-semibold text-[#0B2559] hover:underline"
                    >
                      {CONTACT_DATA.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-[#0B2559]">
                  <MapPin className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Dirección
                  </dt>
                  <dd className="mt-0.5 font-medium text-slate-900">
                    {CONTACT_DATA.address}, {CONTACT_DATA.locality}
                  </dd>
                </div>
              </div>

              {CONTACT_DATA.officeHours.entries.some(
                (entry) => entry.confirmed
              ) && (
                <div className="flex items-start gap-3.5 py-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-[#0B2559]">
                    <Clock className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      Horarios de atención
                    </dt>
                    <dd className="mt-0.5 text-slate-700">
                      {CONTACT_DATA.officeHours.entries
                        .filter((entry) => entry.confirmed)
                        .map((entry) => (
                          <span key={entry.days} className="block">
                            {entry.days}: {entry.hours}
                          </span>
                        ))}
                    </dd>
                  </div>
                </div>
              )}

              <div className="py-4">
                <dt className="text-xs font-medium text-slate-500 mb-2.5">
                  Redes sociales oficiales
                </dt>
                <dd className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={CONTACT_DATA.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#0B2559] hover:text-[#0B2559]"
                  >
                    <InstagramIcon className="h-4 w-4 text-[#0B2559]" />
                    <span>Instagram</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={CONTACT_DATA.social.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#0B2559] hover:text-[#0B2559]"
                  >
                    <FacebookIcon className="h-4 w-4 text-[#0B2559]" />
                    <span>Facebook</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          {/* Interactive Google Map Beside Directory */}
          <Reveal delay={0.08} className="lg:col-span-7 flex flex-col">
            <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200/80 bg-white px-4 py-3.5 sm:px-5">
                <div>
                  <h3 className="font-display text-sm sm:text-base font-semibold text-slate-900">
                    Ubicación en Las Parejas
                  </h3>
                  <p className="text-xs text-slate-600">
                    {CONTACT_DATA.address}, {CONTACT_DATA.locality}
                  </p>
                </div>

                <a
                  href={CONTACT_DATA.googleMapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-[#0B2559] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#163B82] whitespace-nowrap shrink-0 self-start sm:self-auto"
                >
                  <Navigation
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Cómo llegar</span>
                </a>
              </div>

              <div className="min-h-[260px] sm:min-h-[320px] flex-1 w-full bg-slate-100">
                <iframe
                  title="Mapa de ubicación de CECLA N.º 111 en Las Parejas, Santa Fe"
                  src={CONTACT_DATA.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full min-h-[260px] sm:min-h-[320px] border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </Reveal>
        </div>
      </PageContainer>
    </section>
  );
}
