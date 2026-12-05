import { MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function MobileStickyBar() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}, I'd like to book a gentle visit.`,
  )}`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center gap-2.5 border-t border-warm-border bg-canvas/95 px-3 backdrop-blur-md md:hidden">
      <a
        href={`tel:${siteConfig.phone}`}
        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-sage text-sm font-bold text-forest"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call Us
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] flex-[1.3] items-center justify-center gap-2 rounded-full bg-brand text-sm font-bold text-white hover:bg-brand-hover"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        Book on WhatsApp
      </a>
    </div>
  );
}
