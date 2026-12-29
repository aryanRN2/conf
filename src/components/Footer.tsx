import { ArrowRight } from 'lucide-react';
import { CONFERENCE_META, NAV_ITEMS } from '../data/conference';

export function Footer() {
  return (
    <footer className="ambient-field-light border-t border-white/60 text-ink">
      <div className="mx-auto max-w-[1440px] px-4 pt-12 pb-[calc(6.5rem+env(safe-area-inset-bottom))] sm:px-8 sm:pt-14 sm:pb-28 lg:pb-14 lg:px-12">
        <div className="grid gap-8 border-b border-rule pb-8 sm:gap-10 sm:pb-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-serif text-[1.6rem] font-light text-ink sm:text-[1.75rem]">
              {CONFERENCE_META.shortTitle}
            </p>
            <p className="mt-2 text-[0.9rem] leading-[1.6] text-ink-secondary sm:text-[0.9375rem]">
              {CONFERENCE_META.dates} · {CONFERENCE_META.organizer},{' '}
              {CONFERENCE_META.university}.
            </p>
          </div>

          <div className="lg:col-span-4">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-[40px] items-center text-[0.9375rem] text-ink-secondary transition-colors hover:text-azure pointer-coarse:min-h-11 pointer-fine:min-h-[34px]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 lg:text-right">
            <a
              href={CONFERENCE_META.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-azure group inline-flex h-12 w-full items-center justify-center gap-4 rounded-full px-6 text-[0.9375rem] font-medium text-ink transition-all duration-200 sm:w-auto"
            >
              <span>Register</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </a>
          </div>
        </div>

        <p className="mt-6 text-[0.8125rem] text-ink-muted sm:text-[0.875rem]">
          © 2027 Department of Geography, Institute of Science, Banaras Hindu
          University.
        </p>
      </div>
    </footer>
  );
}
