import { ArrowRight } from 'lucide-react';
import { CALL_FOR_PAPERS, CONFERENCE_META } from '../data/conference';

export function CallForPapersSection() {
  return (
    <section
      id="call-for-papers"
      className="border-b border-rule bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.1] font-light tracking-[-0.03em] text-ink">
              Call for Papers
            </h2>
            <p className="mt-5 max-w-[46ch] text-[1rem] leading-[1.7] text-ink-secondary">
              {CALL_FOR_PAPERS.summary}
            </p>

            <a
              href={CONFERENCE_META.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex h-14 min-w-[232px] items-center justify-between gap-6 bg-azure px-5 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-azure-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span>Submit Abstract</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-rule border-t-ink bg-surface px-6 py-2 sm:px-8">
              <dl className="divide-y divide-rule">
                {CALL_FOR_PAPERS.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <dt className="text-[0.875rem] font-medium text-ink-muted sm:col-span-5">
                      {spec.label}
                    </dt>
                    <dd className="text-[0.96875rem] leading-snug text-ink sm:col-span-7">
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
