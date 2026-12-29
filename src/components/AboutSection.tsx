import { ABOUT_CONTENT, CONFERENCE_META } from '../data/conference';
import { ReadMore } from './ReadMore';

export function AboutSection() {
  return (
    <section
      id="about"
      className="ambient-field-light border-b border-white/60 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid gap-5 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-[clamp(1.75rem,4.5vw,2.6rem)] leading-[1.1] font-light tracking-[-0.03em] text-ink">
              About the Conference
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-[0.9375rem] text-ink-secondary sm:text-[1rem]">
              {CONFERENCE_META.kicker}
            </p>
            <h3 className="mt-1.5 max-w-[30ch] text-[clamp(1.4rem,2.4vw,2.1rem)] leading-[1.2] font-light tracking-[-0.02em] text-ink sm:mt-2">
              {CONFERENCE_META.fullTitle}
            </h3>
            <p className="mt-3 mb-5 max-w-[60ch] text-[1rem] leading-[1.6] font-medium text-ink sm:mt-4 sm:mb-8 sm:text-[1.0625rem]">
              {CONFERENCE_META.tagline}
            </p>
            <ReadMore about="the conference">
              <p className="max-w-[66ch] text-[1.0625rem] leading-[1.65] text-ink-secondary sm:leading-[1.7]">
                {ABOUT_CONTENT.conference}
              </p>
            </ReadMore>
          </div>
        </div>

        <div className="mt-10 grid gap-10 sm:mt-14 sm:gap-6 lg:grid-cols-2">
          <article className="phone-flat liquid-glass rounded-3xl p-5 sm:p-8 lg:p-9">
            <h3 className="text-[1.5rem] leading-[1.18] font-light tracking-[-0.02em] text-ink sm:text-[1.75rem]">
              Banaras Hindu University
            </h3>
            <ReadMore about="Banaras Hindu University">
              <p className="mt-3.5 max-w-[62ch] text-[1.0625rem] leading-[1.65] text-ink-secondary sm:leading-[1.7] sm:mt-4 sm:text-[1rem]">
                {ABOUT_CONTENT.university}
              </p>
            </ReadMore>

            <dl className="phone-rows mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-rule sm:pt-5 sm:mt-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-5 sm:pt-6">
              {ABOUT_CONTENT.universityStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[1rem] text-ink-secondary sm:text-ink-muted sm:text-[0.8125rem]">
                    {stat.label}
                  </dt>
                  <dd className="font-serif text-[1.4rem] leading-tight font-light tabular-nums text-ink sm:mt-1 sm:text-[1.5rem]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </article>

          <article className="phone-flat liquid-glass rounded-3xl p-5 sm:p-8 lg:p-9">
            <h3 className="text-[1.5rem] leading-[1.18] font-light tracking-[-0.02em] text-ink sm:text-[1.75rem]">
              Department of Geography
            </h3>
            <ReadMore about="the Department of Geography">
              <div className="mt-3.5 space-y-3.5 text-[1.0625rem] leading-[1.65] text-ink-secondary sm:leading-[1.7] sm:mt-4 sm:space-y-4 sm:text-[1rem]">
                {ABOUT_CONTENT.department.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="max-w-[62ch]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </ReadMore>

            <dl className="phone-rows mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-rule sm:pt-5 sm:mt-8 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-5 sm:pt-6 lg:grid-cols-2 xl:grid-cols-4">
              {ABOUT_CONTENT.departmentStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[1rem] text-ink-secondary sm:text-ink-muted sm:text-[0.8125rem]">
                    {stat.label}
                  </dt>
                  <dd className="font-serif text-[1.4rem] leading-tight font-light tabular-nums text-ink sm:mt-1 sm:text-[1.5rem]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}
