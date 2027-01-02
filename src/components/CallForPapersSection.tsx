import { ArrowRight } from 'lucide-react';
import { CALL_FOR_PAPERS, CONFERENCE_META } from '../data/conference';
import { getNextDeadline } from './ImportantDates';

const STEPS = [
  {
    step: '01',
    title: 'Submit Abstract',
    date: '05 Jan 2027',
    note: 'Extended from 31 Dec',
    deadline: '2027-01-05',
  },
  {
    step: '02',
    title: 'Acceptance Notice',
    date: '05 Jan 2027',
    note: 'After expert review',
    deadline: '2027-01-05',
  },
  {
    step: '03',
    title: 'Full Paper',
    date: '10 Jan 2027',
    note: 'Post acceptance',
    deadline: '2027-01-10',
  },
] as const;

export function CallForPapersSection() {
  const next = getNextDeadline();

  // Flatten non-deadline specs from conference.ts so it remains the single source of truth
  const specs = CALL_FOR_PAPERS.cards.flatMap((card) =>
    card.specs
      .filter((spec) => spec.label !== 'Deadline')
      .map((spec) => ({
        group: card.title,
        label: spec.label,
        value: spec.value,
      })),
  );

  return (
    <section
      id="call-for-papers"
      className="border-b border-rule bg-[#f2f3f5] pb-10 sm:pb-12 lg:pt-28! lg:pb-10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16">
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(2rem,4vw,2.75rem)] leading-[1.06] font-light tracking-[-0.032em] text-ink">
              Call for Papers
            </h2>
            <p className="mt-4 max-w-[46ch] text-[0.96875rem] leading-[1.68] text-ink-secondary sm:text-[1rem]">
              {CALL_FOR_PAPERS.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={CONFERENCE_META.abstractUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-azure group inline-flex h-11 w-full items-center justify-between gap-3.5 rounded-full px-6 text-[0.9375rem] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:w-auto"
              >
                <span>Submit Abstract</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>

              <a
                href="#themes"
                className="editorial-link inline-flex min-h-[44px] items-center text-[0.9375rem] font-medium text-ink sm:min-h-0 pointer-coarse:min-h-11"
              >
                View the five tracks
              </a>
            </div>

            <p className="mt-3 text-[0.84375rem] text-ink-muted">
              Opens a Google Form (Google account sign-in required).
            </p>
          </div>

          {/* Right unified white reading sheet */}
          <div className="overflow-hidden rounded-2xl border border-ink/[0.07] bg-white shadow-[0_1px_2px_rgba(17,19,20,0.03),0_12px_32px_rgba(17,19,20,0.035)] lg:col-span-7">
            {/* 3-step submission timeline header */}
            <ol className="grid divide-y divide-ink/[0.08] border-b border-ink/[0.08] bg-[#fafbfc] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {STEPS.map((item) => {
                const isNext = next?.item.isAbstract
                  ? item.step === '01'
                  : next?.item.deadline === item.deadline;
                return (
                  <li
                    key={item.step}
                    className={`relative px-5 py-4 sm:px-6 sm:py-5 ${
                      isNext ? 'bg-[#f4f8fd]' : ''
                    }`}
                  >
                    {isNext && (
                      <span
                        aria-hidden="true"
                        className="absolute top-0 right-0 left-0 h-[2px] bg-[#0071e3]"
                      />
                    )}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[0.72rem] font-medium tabular-nums ${
                          isNext ? 'text-[#0071e3]' : 'text-ink-muted'
                        }`}
                      >
                        {item.step} · {item.title}
                      </span>
                    </div>
                    <p className="mt-1.5 font-serif text-[1.25rem] leading-tight font-light tabular-nums text-ink">
                      {item.date}
                    </p>
                    <p className="mt-1 text-[0.8125rem] text-ink-muted">
                      {isNext && next ? (
                        <span className="font-medium text-[#0071e3]">
                          {next.left}
                        </span>
                      ) : (
                        item.note
                      )}
                    </p>
                  </li>
                );
              })}
            </ol>

            {/* Single crisp specification ledger */}
            <dl className="divide-y divide-ink/[0.08] px-5 py-1 sm:px-7">
              {specs.map((spec) => (
                <div
                  key={`${spec.group}-${spec.label}`}
                  className="grid gap-1 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <dt className="text-[0.84375rem] text-ink-muted sm:col-span-4">
                    {spec.label}
                  </dt>
                  <dd className="text-[0.95rem] leading-[1.5] text-ink sm:col-span-8">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
