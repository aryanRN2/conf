import { ArrowRight } from 'lucide-react';
import { CALL_FOR_PAPERS, CONFERENCE_META } from '../data/conference';

export function CallForPapersSection() {
  return (
    <section
      id="call-for-papers"
      className="ambient-field-light border-b border-white/60 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(1.75rem,4.5vw,2.6rem)] leading-[1.1] font-light tracking-[-0.03em] text-ink">
              Call for Papers
            </h2>
            <p className="mt-4 max-w-[46ch] text-[1.0625rem] leading-[1.65] text-ink-secondary sm:mt-5 sm:text-[1rem]">
              {CALL_FOR_PAPERS.summary}
            </p>

            <a
              href={CONFERENCE_META.abstractUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-azure group mt-7 inline-flex h-[54px] w-full items-center justify-between gap-6 rounded-full px-6 text-[0.9375rem] font-medium text-ink transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:mt-8 sm:h-14 sm:w-auto sm:min-w-[232px]"
            >
              <span>Submit Abstract</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </a>
            <p className="mt-3 text-[0.9375rem] leading-[1.5] text-ink-secondary">
              Opens a Google Form. You need to sign in to a Google account.
            </p>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:col-span-7">
            {CALL_FOR_PAPERS.cards.map((card) => (
              <article
                key={card.title}
                className="phone-flat phone-divided liquid-glass rounded-3xl p-5 sm:p-7 sm:last:col-span-2"
              >
                <h3 className="text-[1.35rem] leading-[1.2] font-light tracking-[-0.015em] text-ink sm:text-[1.45rem]">
                  {card.title}
                </h3>
                <dl className="mt-3 space-y-4 border-rule sm:mt-4 sm:border-t sm:pt-4">
                  {card.specs.map((spec) => (
                    <div key={spec.label}>
                      <dt className="text-[0.875rem] text-ink-muted">
                        {spec.label}
                      </dt>
                      <dd className="mt-0.5 text-[1rem] leading-[1.5] font-medium text-ink">
                        {spec.value}
                        {spec.note && (
                          <span className="block text-[0.875rem] font-normal text-ink-secondary">
                            {spec.note}
                          </span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
