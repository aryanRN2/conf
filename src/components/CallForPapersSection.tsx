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
            <p className="mt-4 max-w-[46ch] text-[0.96875rem] leading-[1.7] text-ink-secondary sm:mt-5 sm:text-[1rem]">
              {CALL_FOR_PAPERS.summary}
            </p>

            <a
              href={CONFERENCE_META.registrationUrl}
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
          </div>

          <div className="lg:col-span-7">
            <div className="liquid-glass rounded-3xl px-5 py-1.5 sm:px-8 sm:py-2">
              <dl className="divide-y divide-rule">
                {CALL_FOR_PAPERS.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid gap-1 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4 sm:py-4"
                  >
                    <dt className="text-[0.8125rem] font-medium text-ink-muted sm:col-span-5 sm:text-[0.875rem]">
                      {spec.label}
                    </dt>
                    <dd className="text-[0.95rem] leading-snug text-ink sm:col-span-7 sm:text-[0.96875rem]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
