import { Heart } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function FamilyStoriesSection() {
  return (
    <section id="stories" className="bg-canvas px-5 py-14 md:px-8 md:py-22">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="text-[13px] font-bold text-brand">
            Real family experiences
          </p>
          <h2 className="mt-2 font-serif text-[28px] font-medium text-ink md:text-[40px]">
            Words from families who felt at ease
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteConfig.reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-3xl border border-warm-border bg-surface p-6"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sage px-3 py-1 text-xs font-bold text-forest">
                  <Heart className="h-3.5 w-3.5" aria-hidden="true" />
                  {review.treatment}
                </span>
                <p className="mt-4 text-[15px] leading-[1.7] text-ink">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div className="mt-5 border-t border-warm-border pt-4">
                <p className="font-serif text-base font-medium text-ink">
                  {review.name}
                </p>
                <p className="text-xs text-muted">{review.context}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
