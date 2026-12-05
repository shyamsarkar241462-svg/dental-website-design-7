import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function WhoWeHelpSection() {
  return (
    <section id="how-we-help" className="bg-canvas px-5 py-14 md:px-8 md:py-22">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="text-[13px] font-bold text-brand">
            Warm, judgment-free care
          </p>
          <h2 className="mt-2 font-serif text-[28px] font-medium text-ink md:text-[40px]">
            How we care for your family
          </h2>
          <p className="mt-3 text-base leading-[1.7] text-muted">
            Every visit is paced around your comfort—whether it’s a child’s first checkup or soothing long-delayed tooth pain.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-3xl border border-warm-border bg-surface p-7 transition-colors duration-300 hover:bg-canvas"
            >
              <div>
                <h3 className="font-serif text-2xl font-medium text-ink">
                  {service.humanTitle}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-muted">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-warm-border">
                <Link
                  href={`/services/${service.slug}`}
                  aria-label={`Learn how we approach ${service.humanTitle}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-brand transition-colors hover:text-brand-hover"
                >
                  <span>Learn how we approach this</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
