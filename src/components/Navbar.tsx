import { useEffect, useState } from 'react';
import bhuLogo from '../assets/bhu-logo.webp';
import { CONFERENCE_META, NAV_ITEMS } from '../data/conference';
import type { PageId } from '../pages';
import { MobileTabBar } from './MobileTabBar';

/**
 * Large screens: a floating bar with every page. Phones and tablets: only the
 * name and Register at the top of the page, because the tabs do the navigating.
 */
export function Navbar({
  page,
  homeScreen,
}: {
  page: PageId;
  homeScreen: number;
}) {
  const [scrolled, setScrolled] = useState(false);
  // On the home page, everything after the first screen is About.
  const activeId = page !== 'home' ? page : homeScreen > 0 ? 'about' : '';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className="pointer-events-none absolute inset-x-0 top-0 z-50 mx-auto max-w-[1440px] px-1 pt-[calc(env(safe-area-inset-top)+8px)] sm:px-4 lg:fixed lg:px-7">
        <div
          className={`nav-capsule pointer-events-auto flex h-[60px] items-center justify-between gap-3 rounded-full px-3 sm:h-16 sm:px-4 lg:px-5 ${
            scrolled || activeId ? 'liquid-glass liquid-glass-bar' : ''
          }`}
        >
          <a
            href="#top"
            className="flex min-h-11 min-w-0 items-center gap-2.5 font-sans text-[clamp(0.875rem,4.3vw,1rem)] font-medium tracking-[-0.02em] whitespace-nowrap text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azure sm:gap-3 sm:text-[1.125rem]"
          >
            <img
              src={bhuLogo}
              alt="Banaras Hindu University"
              width={126}
              height={192}
              className="h-9 w-auto shrink-0 object-contain sm:h-11"
            />
            <span
              aria-hidden="true"
              className="h-5 w-px shrink-0 bg-rule-strong sm:h-6"
            />
            <span>
              GeoIntelligence <span className="text-azure">2027</span>
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-2.5 py-1.5 text-[0.9375rem] whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure xl:px-3.5 ${
                    isActive
                      ? 'liquid-glass-pill font-medium text-ink'
                      : 'text-ink-secondary hover:bg-white/40 hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* The first home screen on phones already has a large Register button. */}
          <a
            href={CONFERENCE_META.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`liquid-glass-azure min-h-11 shrink-0 items-center rounded-full px-4 text-[0.9375rem] font-medium text-ink transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:inline-flex sm:px-5 ${
              activeId ? 'inline-flex' : 'hidden'
            }`}
          >
            Register
          </a>
        </div>
      </header>

      <MobileTabBar page={page} />
    </>
  );
}
