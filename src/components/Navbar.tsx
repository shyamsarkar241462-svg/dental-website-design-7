import Link from 'next/link';
import { Heart, Phone } from 'lucide-react';
import { MobileMenu } from '@/components/MobileMenu';
import { siteConfig } from '@/config/site';

const navLinks = [
  { href: '/#how-we-help', label: 'How We Help' },
  { href: '/#team', label: 'Meet the Team' },
  { href: '/#first-visit', label: 'First Visit' },
  { href: '/#stories', label: 'Stories' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 h-[76px] border-b border-warm-border bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <Link
          href="/"
          className="flex min-h-[44px] items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full bg-sage text-forest"
            aria-hidden="true"
          >
            <Heart className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl font-semibold text-ink">
              {siteConfig.shortName}
            </span>
            <span className="text-[10px] font-bold tracking-[0.12em] text-muted">
              {siteConfig.subtitle}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-2 py-2 text-sm font-semibold text-muted transition-colors duration-300 hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${siteConfig.phone}`}
            className="hidden items-center gap-1.5 text-sm font-bold text-forest hover:text-brand lg:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{siteConfig.phone}</span>
          </a>
          <Link
            href="/#book"
            className="hidden min-h-[44px] items-center justify-center rounded-full bg-brand px-6 py-2.5 text-sm font-bold text-white transition-colors duration-300 hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-forest md:inline-flex"
          >
            Book a Gentle Visit
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
