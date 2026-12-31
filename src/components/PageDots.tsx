import { navigateToPage, PAGES, type PageId } from '../pages';

/** Right-edge vertical slide rail matching the home page's screen indicator. */
export function PageDots({ page }: { page: PageId }) {
  return (
    <div
      role="group"
      aria-label="Pages"
      className="no-print fixed top-1/2 right-2 z-20 hidden -translate-y-1/2 flex-col items-center rounded-full bg-white/75 py-1.5 backdrop-blur-md lg:flex"
    >
      {PAGES.map((item) => {
        const active = item.id === page;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() =>
              navigateToPage(item.id, { homeLast: item.id === 'home' })
            }
            aria-label={item.label}
            aria-current={active ? 'page' : undefined}
            title={item.label}
            className="group flex h-9 w-8 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-azure pointer-coarse:h-11 pointer-coarse:w-11"
          >
            <span
              className={`block w-[3px] rounded-full transition-all duration-300 ${
                active
                  ? 'h-7 bg-ink'
                  : 'h-3.5 bg-ink/25 group-hover:bg-ink/60'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
