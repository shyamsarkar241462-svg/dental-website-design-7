import { CheckCircle2, Coffee } from 'lucide-react';
import { OptimizedImage } from '@/components/agency/OptimizedImage';
import { siteConfig } from '@/config/site';

export function TeamSection() {
  const { doctor, teamMembers } = siteConfig;

  return (
    <section id="team" className="bg-canvas px-5 py-14 md:px-8 md:py-22">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="text-[13px] font-bold text-brand">
            Friendly faces before you arrive
          </p>
          <h2 className="mt-2 font-serif text-[28px] font-medium text-ink md:text-[40px]">
            Meet the humans behind your care
          </h2>
        </div>

        {/* Lead Founder Spotlight */}
        <div className="grid grid-cols-1 items-center gap-10 rounded-[32px] border border-warm-border bg-surface p-7 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-sand">
              <OptimizedImage
                src={siteConfig.hero.image}
                alt={`${doctor.name} welcoming patients at ${siteConfig.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-sage px-3.5 py-1 text-xs font-bold text-forest">
              Why I started this space
            </span>
            <h3 className="mt-3 font-serif text-2xl font-medium text-ink sm:text-3xl">
              {doctor.name}
            </h3>
            <p className="mt-1 text-sm font-bold text-brand">
              {doctor.role} • {doctor.degrees}
            </p>

            <p className="mt-4 text-base leading-[1.7] text-muted">
              {doctor.letter}
            </p>

            <ul className="mt-5 space-y-2 text-sm text-ink">
              {doctor.credentials.map((cred) => (
                <li key={cred} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                  <span>{cred}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-sand px-4 py-2 text-xs font-bold text-ink">
              <Coffee className="h-4 w-4 text-brand" aria-hidden="true" />
              <span>{doctor.personalDetail}</span>
            </p>
          </div>
        </div>

        {/* 3-Column Team Strip */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="rounded-3xl border border-warm-border bg-surface p-6"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage font-serif text-sm font-semibold text-forest">
                  {member.initials}
                </span>
                <div>
                  <h3 className="font-serif text-lg font-medium text-ink">
                    {member.name}
                  </h3>
                  <p className="text-xs font-bold text-brand">{member.role}</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {member.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
