import { AUTHORITIES_DATA } from '../data/authorities';
import { CONTACT_DATA } from '../data/contact';
import { INSTITUTION_DATA } from '../data/institution';
import { Reveal, StaggerGroup, StaggerItem } from './MotionConfigWrapper';
import { PageContainer } from './PageContainer';
import { SafeImage } from './SafeImage';

export function AuthoritiesBlock() {
  const confirmedMembers = AUTHORITIES_DATA.confirmedMembers.filter(
    (member) => member.confirmed
  );

  if (confirmedMembers.length === 0) {
    return null;
  }

  return (
    <Reveal delay={0.06} className="mt-10 border-t border-slate-200/80 pt-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h3 className="font-display text-lg font-semibold text-slate-900">
            {AUTHORITIES_DATA.sectionTitle}
          </h3>
        </div>

        <div className="lg:col-span-8">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {confirmedMembers.map((member) => (
              <li
                key={member.id}
                className="flex items-center gap-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 p-4"
              >
                {member.photo && (
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-slate-200">
                    <SafeImage
                      src={member.photo}
                      alt={member.photoAlt || member.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-slate-900 truncate">
                    {member.name}
                  </p>
                  <p className="text-xs font-medium text-[#1D5FA6]">
                    {member.role}
                  </p>
                  {member.area && (
                    <p className="mt-0.5 text-xs text-slate-500">
                      {member.area}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}

export function AboutSection() {
  const {
    about,
    cue,
    dependency,
    locality,
    province,
    referenceModality,
    targetAudience,
  } = INSTITUTION_DATA;

  const institutionalFacts = [
    {
      label: 'Identificación oficial',
      value: `CUE ${cue}`,
      detail: dependency,
    },
    {
      label: 'Modalidad',
      value: referenceModality,
      detail: 'Institución educativa pública',
    },
    {
      label: 'Destinatarios',
      value: targetAudience,
      detail: `${locality}, ${province}`,
    },
    {
      label: 'Atención e información',
      value: CONTACT_DATA.phoneDisplay,
      detail: CONTACT_DATA.address,
      href: CONTACT_DATA.phoneHref,
    },
  ];

  return (
    <section
      id="institucion"
      aria-labelledby="institucion-heading"
      className="bg-white py-[var(--section-py)] border-b border-slate-200/70"
    >
      <PageContainer>
        {/* Balanced 2-Column Editorial Split */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D5FA6]">
              {about.kicker}
            </p>
            <h2
              id="institucion-heading"
              className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            >
              {about.title}
            </h2>

            <div className="mt-4 max-w-prose space-y-3.5 text-sm sm:text-base leading-relaxed text-slate-600">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={index === 0 ? 'text-slate-800 font-medium' : ''}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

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

        {/* Organized 4-Column Institutional Key Facts Strip */}
        <Reveal delay={0.05}>
          <dl className="mt-10 grid grid-cols-1 gap-6 border-y border-slate-200/80 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {institutionalFacts.map((fact) => (
              <div key={fact.label} className="space-y-1">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1D5FA6]">
                  {fact.label}
                </dt>
                <dd className="font-display text-base font-semibold text-slate-900 tabular-nums">
                  {fact.href ? (
                    <a
                      href={fact.href}
                      className="text-[#0B2559] transition-colors hover:text-[#1D5FA6] hover:underline"
                    >
                      {fact.value}
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
                <dd className="text-xs leading-relaxed text-slate-500">
                  {fact.detail}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Clean 3-Column Institutional Pillars */}
        <StaggerGroup className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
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

        {/* Authorities & Teaching Staff (renders automatically once confirmedMembers is populated) */}
        <AuthoritiesBlock />
      </PageContainer>
    </section>
  );
}
