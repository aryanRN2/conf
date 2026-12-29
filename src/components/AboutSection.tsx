import { ABOUT_CONTENT } from '../data/conference';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-rule bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.1] font-light tracking-[-0.03em] text-ink">
              About the Conference
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="max-w-[66ch] text-[1.0625rem] leading-[1.72] text-ink-secondary">
              {ABOUT_CONTENT.conference}
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-12 border-t border-rule pt-14 lg:grid-cols-2 lg:gap-0">
          <article className="lg:border-r lg:border-rule lg:pr-12">
            <h3 className="text-[1.75rem] leading-[1.18] font-light tracking-[-0.02em] text-ink">
              Banaras Hindu University
            </h3>
            <p className="mt-4 max-w-[62ch] text-[1rem] leading-[1.72] text-ink-secondary">
              {ABOUT_CONTENT.university}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-rule pt-6 sm:grid-cols-3">
              {ABOUT_CONTENT.universityStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[0.8125rem] text-ink-muted">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-serif text-[1.5rem] leading-tight font-light tabular-nums text-ink">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </article>

          <article className="lg:pl-12">
            <h3 className="text-[1.75rem] leading-[1.18] font-light tracking-[-0.02em] text-ink">
              Department of Geography
            </h3>
            <div className="mt-4 space-y-4 text-[1rem] leading-[1.72] text-ink-secondary">
              {ABOUT_CONTENT.department.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="max-w-[62ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-rule pt-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {ABOUT_CONTENT.departmentStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[0.8125rem] text-ink-muted">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-serif text-[1.5rem] leading-tight font-light tabular-nums text-ink">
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
