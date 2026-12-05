import { Clock, HeartHandshake, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';

const icons = [Clock, HeartHandshake, MessageCircle];

export function SafeSpaceStrip() {
  return (
    <section
      aria-label="Our safe space promise"
      className="px-5 py-8 md:px-8 md:py-12"
    >
      <div className="mx-auto max-w-6xl rounded-[32px] bg-sage p-8 md:p-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {siteConfig.safeSpacePillars.map((pillar, idx) => {
            const IconComp = icons[idx] ?? HeartHandshake;
            return (
              <div key={pillar.title} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-forest">
                  <IconComp className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-serif text-lg font-medium text-ink">
                    {pillar.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-[1.6] text-muted">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
