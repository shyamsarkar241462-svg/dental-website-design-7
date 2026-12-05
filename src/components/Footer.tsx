import Link from 'next/link';
import { siteConfig } from '@/config/site';

export function Footer() {
  return (
    <footer className="bg-forest px-5 pt-14 pb-24 text-canvas md:px-8 md:pb-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="font-serif text-xl font-medium text-white">
              {siteConfig.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-emerald-50/90">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-100">
              Care Areas
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-emerald-50/90">
              {siteConfig.services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="hover:text-white">
                    {service.humanTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-100">
              Localities Served
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-emerald-50/90">
              {siteConfig.localities.map((loc) => (
                <li key={loc.slug}>
                  <Link href={`/locations/${loc.slug}`} className="hover:text-white">
                    Family Dentist in {loc.name}, {loc.city}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#first-visit" className="hover:text-white">
                  First Visit Guide
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About {siteConfig.doctor.name}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-100">
              Contact &amp; Timings
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-emerald-50/90">
              <li>
                {siteConfig.address.street}, {siteConfig.address.locality},{' '}
                {siteConfig.address.city} {siteConfig.address.postalCode}
              </li>
              <li>
                <a href={`tel:${siteConfig.phone}`} className="font-bold text-white underline">
                  {siteConfig.phone}
                </a>
              </li>
              {siteConfig.openingHours.map((slot) => (
                <li key={slot.label} className="text-xs text-emerald-100/85">
                  {slot.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="pt-6 text-center text-xs text-emerald-100/85 sm:text-left">
          © {siteConfig.name} • {siteConfig.doctor.name} ({siteConfig.doctor.registrationNumber})
        </p>
      </div>
    </footer>
  );
}
