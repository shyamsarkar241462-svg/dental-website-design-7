import type { Metadata } from 'next';
import Link from 'next/link';
import { BreadcrumbSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'About Arvane Dental Clinic',
  description: `Learn about ${siteConfig.name} and ${siteConfig.doctor.name} in ${siteConfig.address.locality}, ${siteConfig.address.city}.`,
  canonicalPath: '/about',
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: 'About', item: '/about' },
        ]}
      />

      <section className="mx-auto max-w-5xl px-5 py-14 md:px-8 md:py-22">
        <span className="inline-block rounded-full bg-sage px-4 py-1.5 text-xs font-bold text-forest">
          Welcoming Jaipur Families Since 2016
        </span>
        <h1 className="mt-4 font-serif text-3xl font-medium text-ink sm:text-5xl">
          {siteConfig.name} — Led by {siteConfig.doctor.name}
        </h1>
        <p className="mt-4 max-w-[58ch] text-base leading-[1.7] text-muted sm:text-lg">
          {siteConfig.doctor.letter}
        </p>

        <div className="mt-8 grid gap-5 rounded-[32px] border border-warm-border bg-sand p-8 sm:grid-cols-3">
          <div>
            <p className="font-serif text-3xl font-medium text-brand">
              {siteConfig.socials.ratingValue} ★
            </p>
            <p className="mt-1 text-sm text-muted">
              Loved by {siteConfig.socials.reviewCount}+ Jaipur Families
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl font-medium text-forest">
              30-Min Slots
            </p>
            <p className="mt-1 text-sm text-muted">
              Unhurried, Zero-Rush Consultations
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl font-medium text-ink">
              {siteConfig.address.locality}
            </p>
            <p className="mt-1 text-sm text-muted">Ground-Floor Access &amp; Parking</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/#book"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-brand px-7 py-3 text-sm font-bold text-white hover:bg-brand-hover"
          >
            Request a Calm Visit
          </Link>
          <Link
            href="/#first-visit"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-sage px-7 py-3 text-sm font-bold text-forest hover:bg-emerald-100"
          >
            See First Visit Guide
          </Link>
        </div>
      </section>
    </>
  );
}
