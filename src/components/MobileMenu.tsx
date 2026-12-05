'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, Phone, X } from 'lucide-react';
import { siteConfig } from '@/config/site';

const navLinks = [
  { href: '/#how-we-help', label: 'How We Help' },
  { href: '/#team', label: 'Meet the Team' },
  { href: '/#first-visit', label: 'First Visit' },
  { href: '/#stories', label: 'Stories' },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        aria-controls="empathy-mobile-menu"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-warm-border bg-surface text-ink hover:bg-sage focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div
          id="empathy-mobile-menu"
          className="shadow-warm absolute top-[76px] right-0 left-0 z-50 border-b border-warm-border bg-surface px-5 py-5"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  setOpen(false);
                }}
                className="flex min-h-[44px] items-center rounded-2xl px-4 text-sm font-semibold text-ink hover:bg-sage"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2.5 border-t border-warm-border pt-3">
              <a
                href={`tel:${siteConfig.phone}`}
                onClick={() => {
                  setOpen(false);
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-sage px-5 py-3 text-sm font-bold text-forest"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {siteConfig.phone}
              </a>
              <Link
                href="/#book"
                onClick={() => {
                  setOpen(false);
                }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-hover"
              >
                Book a Gentle Visit
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
