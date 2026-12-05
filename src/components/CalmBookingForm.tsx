'use client';

import { useState } from 'react';
import { HeartHandshake } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function CalmBookingForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [comfortNote, setComfortNote] = useState('');

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = `Hi ${siteConfig.name}, I'd love to request a calm, unhurried visit with ${siteConfig.doctor.name}.\n• Name: ${name.trim() || 'Guest'}\n• Phone/WhatsApp: ${phone.trim() || 'Not provided'}\n• Comfort Note: ${comfortNote.trim() || 'Just a gentle first consultation'}`;
    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-warm-border bg-surface p-6 sm:p-8"
    >
      <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
        Whenever you&apos;re ready, we&apos;re here
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Share your details below and we&apos;ll message you calmly on WhatsApp to find a comfortable time.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="calm-name"
            className="mb-1.5 block text-xs font-bold text-ink"
          >
            Your Name
          </label>
          <input
            id="calm-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            placeholder="e.g. Meera Khandelwal"
            className="min-h-[48px] w-full rounded-2xl border border-warm-border bg-canvas px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-brand focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="calm-phone"
            className="mb-1.5 block text-xs font-bold text-ink"
          >
            Phone / WhatsApp Number
          </label>
          <input
            id="calm-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
            }}
            placeholder="e.g. 98290XXXXX"
            className="min-h-[48px] w-full rounded-2xl border border-warm-border bg-canvas px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-brand focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="calm-note"
            className="mb-1.5 block text-xs font-bold text-ink"
          >
            Anything we should know to make you comfortable? (Optional)
          </label>
          <textarea
            id="calm-note"
            name="comfortNote"
            rows={3}
            value={comfortNote}
            onChange={(e) => {
              setComfortNote(e.target.value);
            }}
            placeholder="e.g. Visiting with my 5-year-old, or feeling nervous about injections..."
            className="w-full rounded-2xl border border-warm-border bg-canvas px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-brand focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-[15px] font-bold text-white transition-colors duration-300 hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
        >
          <HeartHandshake className="h-4 w-4" aria-hidden="true" />
          Request a Calm Visit
        </button>
      </div>
    </form>
  );
}
