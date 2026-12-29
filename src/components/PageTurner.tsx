import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PAGES, type PageId } from '../pages';

/** Links to the page before and the page after, at the end of each page. */
export function PageTurner({ page }: { page: PageId }) {
  const index = PAGES.findIndex((p) => p.id === page);
  const previous = PAGES[index - 1];
  const next = PAGES[index + 1];

  return (
    <nav
      aria-label="Previous and next page"
      className="no-print border-t border-rule bg-white"
    >
      <div className="mx-auto flex max-w-[1440px] items-stretch justify-between gap-6 px-4 sm:px-8 lg:px-12">
        {previous && (
          <a
            href={previous.id === 'home' ? '#top' : `#${previous.id}`}
            className="group flex min-h-20 items-center gap-3 text-[1rem] text-ink-secondary hover:text-ink focus-visible:outline-2 focus-visible:outline-azure"
          >
            <ArrowLeft
              className="h-5 w-5 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            {previous.label}
          </a>
        )}
        {next && (
          <a
            href={`#${next.id}`}
            className="group ml-auto flex min-h-20 items-center gap-3 text-right text-[1rem] font-medium text-ink focus-visible:outline-2 focus-visible:outline-azure"
          >
            <span>
              <span className="sr-only">Next page: </span>
              {next.label}
            </span>
            <ArrowRight
              className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>
        )}
      </div>
    </nav>
  );
}
