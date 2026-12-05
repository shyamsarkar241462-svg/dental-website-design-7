import { siteConfig } from '@/config/site';

export function FirstVisitTimeline() {
  return (
    <section id="first-visit" className="px-5 py-10 md:px-8 md:py-16">
      <div className="mx-auto max-w-6xl rounded-[32px] bg-sand p-8 md:p-14">
        <div className="mb-10 max-w-2xl">
          <p className="text-[13px] font-bold text-brand">
            Zero-surprise first appointment
          </p>
          <h2 className="mt-2 font-serif text-[28px] font-medium text-ink md:text-[40px]">
            What to expect on your first visit
          </h2>
          <p className="mt-3 text-base leading-[1.7] text-muted">
            Most dental anxiety comes from not knowing what happens next. Here is how your first 30 minutes unfold.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteConfig.firstVisitSteps.map((item) => (
            <div
              key={item.step}
              className="rounded-3xl border border-warm-border bg-surface p-6"
            >
              <span className="inline-block rounded-full bg-sage px-3.5 py-1 text-xs font-bold text-forest">
                {item.step}
              </span>
              <h3 className="mt-4 font-serif text-xl font-medium text-ink">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
