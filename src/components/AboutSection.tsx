import { CONTACT_DATA } from '../data/contact';
import { INSTITUTION_DATA } from '../data/institution';
import { Reveal, StaggerGroup, StaggerItem } from './MotionConfigWrapper';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  const { about, dependency, fullName } = INSTITUTION_DATA;

  return (
    <section
      id="institucion"
      className="bg-white py-12 sm:py-16 lg:py-20 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Prose + Institutional Facts */}
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D5FA6]">
              {about.kicker}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {about.title}
            </h2>

            <p className="mt-4 max-w-prose text-sm sm:text-base leading-relaxed text-slate-700">
              {about.lead}
            </p>

            <div className="mt-3 max-w-prose space-y-3 text-sm leading-relaxed text-slate-600">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Institutional Metadata Moved from Hero into Clean Hairline Definition List */}
            <dl className="mt-7 divide-y divide-slate-200/80 border-y border-slate-200/80 text-xs sm:text-sm">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 py-2.5">
                <dt className="font-medium text-slate-500">Institución</dt>
                <dd className="font-medium text-slate-900 sm:text-right">
                  {fullName}
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 py-2.5">
                <dt className="font-medium text-slate-500">Dependencia</dt>
                <dd className="text-slate-800 sm:text-right">{dependency}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 py-2.5">
                <dt className="font-medium text-slate-500">Sede</dt>
                <dd className="text-slate-800 sm:text-right">
                  {CONTACT_DATA.address}, {INSTITUTION_DATA.locality}
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 py-2.5">
                <dt className="font-medium text-slate-500">Teléfono</dt>
                <dd className="sm:text-right">
                  <a
                    href={CONTACT_DATA.phoneHref}
                    className="font-medium text-[#0B2559] hover:underline tabular-nums"
                  >
                    {CONTACT_DATA.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          {/* Documentary Visual Column */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <figure className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <SafeImage
                  src={about.image}
                  alt={about.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-slate-200/80 bg-white px-4 py-2.5 text-xs text-slate-500">
                {about.imageCaption}
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Clean 3-Column Editorial Pillars (No Heavy Boxes) */}
        <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 border-t border-slate-200/80 pt-7">
          {about.pillars.map((pillar) => (
            <StaggerItem key={pillar.index}>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-xs font-semibold text-[#1D5FA6] tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="font-display text-base font-semibold text-slate-900">
                  {pillar.title}
                </h3>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {pillar.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
