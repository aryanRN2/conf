import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import bhuLogo from '../assets/bhu-logo.webp';
import { CONFERENCE_META, NAV_ITEMS } from '../data/conference';
import type { PageId } from '../pages';
import { MobileTabBar } from './MobileTabBar';

export function Navbar({
  page,
  homeScreen,
}: {
  page: PageId;
  homeScreen: number;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // On the home page, everything after the first screen is About.
  const activeId = page !== 'home' ? page : homeScreen > 0 ? 'about' : '';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll and close on Escape when mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const activeLabel = NAV_ITEMS.find((item) => item.id === activeId)?.label;

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 mx-auto max-w-[1440px] px-2 pt-[calc(env(safe-area-inset-top)+8px)] sm:px-4 lg:px-7">
        <div
          className={`pointer-events-auto flex h-[60px] items-center justify-between gap-3 rounded-full pr-2 pl-3 sm:h-16 sm:px-4 lg:px-5 ${
            scrolled || menuOpen || activeId
              ? 'liquid-glass liquid-glass-bar'
              : ''
          }`}
        >
          <a
            href="#top"
            onClick={() => setMenuOpen(false)}
            className="flex min-h-11 min-w-0 items-center gap-2.5 whitespace-nowrap font-sans text-[1rem] font-medium tracking-[-0.02em] text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azure sm:gap-3 sm:text-[1.125rem]"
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
            {/* On phones the bar names the section being read. */}
            {activeLabel && (
              <span aria-hidden="true" className="truncate sm:hidden">
                {activeLabel}
              </span>
            )}
            <span className={`truncate ${activeLabel ? 'max-sm:sr-only' : ''}`}>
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
                  className={`relative rounded-full px-2.5 py-1.5 whitespace-nowrap xl:px-3.5 text-[0.9375rem] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure ${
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

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <a
              href={CONFERENCE_META.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`liquid-glass-azure min-h-11 items-center rounded-full px-4 text-[0.9375rem] font-medium text-ink transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:inline-flex sm:px-5 ${
                activeLabel ? 'inline-flex' : 'hidden'
              }`}
            >
              Register
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={
                menuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className="liquid-glass-pill inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-ink lg:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile tap-outside scrim + liquid-glass drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          role="presentation"
          onClick={() => setMenuOpen(false)}
        >
          <div className="absolute inset-0 bg-ink/15 backdrop-blur-sm" />
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass liquid-glass-bar !absolute inset-x-2 top-[calc(env(safe-area-inset-top)+76px)] max-h-[calc(100dvh-env(safe-area-inset-top)-96px)] overflow-y-auto rounded-3xl px-5 pt-2 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:inset-x-4 sm:top-[calc(env(safe-area-inset-top)+80px)]"
          >
            <div className="flex flex-col divide-y divide-rule">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[50px] items-center justify-between text-[1.0625rem] transition-colors ${
                      isActive ? 'font-medium text-azure' : 'text-ink'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
            <a
              href={CONFERENCE_META.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-azure mt-4 flex h-12 w-full items-center justify-center rounded-full px-5 text-[1rem] font-medium text-ink"
            >
              Register
            </a>
            <a
              href={CONFERENCE_META.abstractUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-pill mt-2.5 flex h-12 w-full items-center justify-center rounded-full px-5 text-[1rem] font-medium text-ink"
            >
              Submit abstract
            </a>
          </nav>
        </div>
      )}

      <MobileTabBar page={page} />
    </>
  );
}
