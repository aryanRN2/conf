import { FileText, IndianRupee, Layers, MapPin, Users } from 'lucide-react';

/** The sections people look for most. The menu lists every section. */
const TABS = [
  { id: 'themes', label: 'Themes', icon: Layers },
  { id: 'call-for-papers', label: 'Papers', icon: FileText },
  { id: 'registration', label: 'Fees', icon: IndianRupee },
  { id: 'committees', label: 'People', icon: Users },
  { id: 'venue', label: 'Venue', icon: MapPin },
] as const;

/** Always-visible section tabs at the bottom of phones and tablets. */
export function MobileTabBar({ activeId }: { activeId: string }) {
  return (
    <nav
      aria-label="Sections"
      className="mobile-tab-bar no-print fixed inset-x-0 bottom-0 z-30 border-t border-rule-strong bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg lg:hidden"
    >
      <ul className="mx-auto grid max-w-[560px] grid-cols-5">
        {TABS.map(({ id, label, icon: Icon }) => {
          const isActive = activeId === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`flex h-[60px] flex-col items-center justify-center gap-1 text-[0.75rem] leading-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-azure ${
                  isActive
                    ? 'font-semibold text-[#00508f]'
                    : 'font-medium text-ink-secondary'
                }`}
              >
                <span
                  className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                    isActive ? 'bg-azure/20' : ''
                  }`}
                >
                  <Icon
                    className="h-5 w-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
