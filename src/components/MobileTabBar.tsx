import {
  FileText,
  House,
  IndianRupee,
  Layers,
  MapPin,
  Users,
} from 'lucide-react';
import type { PageId } from '../pages';

const TABS = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'themes', label: 'Themes', icon: Layers },
  { id: 'call-for-papers', label: 'Papers', icon: FileText },
  { id: 'registration', label: 'Fees', icon: IndianRupee },
  { id: 'committees', label: 'People', icon: Users },
  { id: 'venue', label: 'Venue', icon: MapPin },
] as const;

/** Always-visible page tabs at the bottom of phones and tablets. */
export function MobileTabBar({
  page,
  dark = false,
}: {
  page: PageId;
  dark?: boolean;
}) {
  return (
    <nav
      aria-label="Pages"
      className={`mobile-tab-bar no-print fixed inset-x-0 bottom-0 z-30 border-t pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] backdrop-blur-lg transition-colors duration-300 lg:hidden ${
        dark
          ? 'border-white/12 bg-[#070b12]/86'
          : 'border-rule-strong bg-white/95'
      }`}
    >
      <ul className="mx-auto grid max-w-[640px] grid-cols-6">
        {TABS.map(({ id, label, icon: Icon }) => {
          const isActive = page === id;
          return (
            <li key={id}>
              <a
                href={id === 'home' ? '#top' : `#${id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`flex h-[60px] flex-col items-center justify-center gap-1 text-[0.75rem] leading-none transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-azure [@media(max-height:500px)_and_(orientation:landscape)]:h-[52px] [@media(max-height:500px)_and_(orientation:landscape)]:gap-0.5 [@media(max-height:500px)_and_(orientation:landscape)]:text-[0.6875rem] ${
                  dark
                    ? isActive
                      ? 'font-semibold text-[#66b8ff]'
                      : 'font-medium text-white/70'
                    : isActive
                      ? 'font-semibold text-[#00508f]'
                      : 'font-medium text-ink-secondary'
                }`}
              >
                <span
                  className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                    isActive
                      ? dark
                        ? 'bg-[#4da8ff]/22'
                        : 'bg-azure/20'
                      : ''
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
