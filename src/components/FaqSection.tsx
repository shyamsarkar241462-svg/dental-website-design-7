import { FaqAccordion } from '@/components/FaqAccordion';
import { siteConfig } from '@/config/site';

export function FaqSection() {
  return (
    <section id="faqs" className="bg-canvas px-5 py-12 md:px-8 md:py-18">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <p className="text-[13px] font-bold text-brand">
            Honest, reassuring answers
          </p>
          <h2 className="mt-2 font-serif text-[28px] font-medium text-ink md:text-[38px]">
            Common questions before your first visit
          </h2>
        </div>

        <FaqAccordion faqs={siteConfig.faqs} />
      </div>
    </section>
  );
}
