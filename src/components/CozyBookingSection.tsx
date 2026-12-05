import { Car, Clock, MapPin } from 'lucide-react';
import { CalmBookingForm } from '@/components/CalmBookingForm';
import { MapFacade } from '@/components/MapFacade';
import { siteConfig } from '@/config/site';

export function CozyBookingSection() {
  return (
    <section id="book" className="px-5 py-12 md:px-8 md:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 rounded-[32px] bg-sage p-6 sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <CalmBookingForm />
        </div>

        <div className="flex flex-col gap-5 lg:col-span-5">
          <MapFacade />

          <div className="space-y-4 rounded-3xl border border-warm-border bg-surface p-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-base font-medium text-ink">
                  Clinic Address
                </h3>
                <p className="mt-0.5 text-sm text-muted">
                  {siteConfig.address.street}, {siteConfig.address.locality},{' '}
                  {siteConfig.address.city} {siteConfig.address.postalCode}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-warm-border pt-3">
              <Car className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-base font-medium text-ink">
                  Parking &amp; Access
                </h3>
                <p className="mt-0.5 text-sm text-muted">
                  {siteConfig.address.parkingNote}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-warm-border pt-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-base font-medium text-ink">
                  Clinic Hours
                </h3>
                <ul className="mt-0.5 space-y-1 text-sm text-muted">
                  {siteConfig.openingHours.map((slot) => (
                    <li key={slot.label}>{slot.label}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
