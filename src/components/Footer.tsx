import { ArrowRight } from 'lucide-react';
import { CONFERENCE_META, NAV_ITEMS } from '../data/conference';

export function Footer() {
  return (
    <footer className="border-t border-rule bg-studio text-ink">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid gap-10 border-b border-rule pb-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-serif text-[1.75rem] font-light text-ink">
              {CONFERENCE_META.shortTitle}
            </p>
            <p className="mt-2 text-[0.9375rem] leading-[1.6] text-ink-secondary">
              {CONFERENCE_META.dates} · {CONFERENCE_META.organizer},{' '}
              {CONFERENCE_META.university}.
            </p>
          </div>

          <div className="lg:col-span-4">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[0.9375rem] text-ink-secondary transition-colors hover:text-azure"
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
              className="group inline-flex h-12 items-center gap-4 bg-azure px-5 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-azure-hover"
            >
              <span>Register</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </a>
          </div>
        </div>

        <p className="mt-6 text-[0.875rem] text-ink-muted">
          © 2027 Department of Geography, Institute of Science, Banaras Hindu
          University.
        </p>
      </div>
    </footer>
  );
}
