import Link from 'next/link';
import { Check, Leaf, MessageCircle } from 'lucide-react';
import { OptimizedImage } from '@/components/agency/OptimizedImage';
import { siteConfig } from '@/config/site';

export function HeroSection() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}, I'd love to book a calm, unhurried first visit with ${siteConfig.doctor.name}.`,
  )}`;

  return (
    <section className="bg-canvas px-5 pt-10 pb-14 md:px-8 md:pt-14 md:pb-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left 6 Cols: Warm Welcome */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-sage px-4 py-1.5 text-xs font-bold text-forest">
            <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{siteConfig.hero.pill}</span>
          </div>

          <h1 className="mt-5 font-serif text-[34px] leading-[1.12] font-medium tracking-[-0.015em] text-ink sm:text-[44px] lg:text-[52px]">
            {siteConfig.hero.headline}
          </h1>

          <p className="mt-5 max-w-[54ch] text-base leading-[1.7] text-muted sm:text-[17px]">
            {siteConfig.hero.subheadline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              href="/#book"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-brand px-7 py-3.5 text-[15px] font-bold text-white transition-colors duration-300 hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              Book Your First Visit
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-sage px-6 py-3.5 text-[15px] font-bold text-forest transition-colors duration-300 hover:bg-emerald-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-muted sm:text-sm">
            {siteConfig.hero.microItems.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-forest" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right 6 Cols: Pure CSS Organic Arch Photo + Floating Warm Card */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-[4/4.3] max-w-md overflow-hidden rounded-t-[180px] rounded-b-[28px] border border-warm-border bg-sand shadow-warm">
            <OptimizedImage
              src={siteConfig.hero.image}
              alt={`Warm, sunlit treatment space at ${siteConfig.name} in ${siteConfig.address.locality}, ${siteConfig.address.city}`}
              fill
              isLcp
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>

          <div className="shadow-warm relative mx-auto -mt-8 max-w-xs rounded-3xl border border-warm-border bg-surface px-5 py-3.5 text-center sm:absolute sm:bottom-6 sm:left-4 sm:mt-0 sm:text-left">
            <p className="font-serif text-sm font-semibold text-ink">
              {siteConfig.hero.floatingBadge}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
