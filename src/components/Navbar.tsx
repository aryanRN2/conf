import { ArrowUpRight } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import bhuLogo from '../assets/bhu-logo.webp';
import { CONFERENCE_META, NAV_ITEMS } from '../data/conference';
import type { PageId } from '../pages';
import { MobileTabBar } from './MobileTabBar';

/**
 * Large screens: a flat, borderless top bar aligned to the page grid — no
 * floating capsules or pill buttons, just clean typography and a fine sliding
 * underline beneath the active link. Phones and tablets keep only the brand
 * name and Register at the top because MobileTabBar handles navigation.
 */
export function Navbar({
  page,
  homeScreen,
}: {
  page: PageId;
  homeScreen: number;
}) {
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [line, setLine] = useState<{
    left: number;
    width: number;
    visible: boolean;
    snap: boolean;
  }>({ left: 0, width: 0, visible: false, snap: true });

  // On the home page, everything after the first screen belongs to About.
  const activeId = page !== 'home' ? page : homeScreen > 0 ? 'about' : '';
  const isDark = page === 'home' && homeScreen === 0;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useLayoutEffect(() => {
    const measure = () => {
      const nav = navRef.current;
      const activeEl = activeId ? linkRefs.current[activeId] : null;
      if (!nav || !activeEl) {
        setLine((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }
      setLine((prev) => ({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        visible: true,
        snap: !prev.visible,
      }));
    };

    measure();
    const nav = navRef.current;
    if (!nav || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(nav);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [activeId]);

  return (
    <>
      <header
        data-scrolled={scrolled ? 'true' : undefined}
        data-dark={isDark ? 'true' : undefined}
        className="site-header absolute inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)] transition-colors duration-300 lg:fixed"
      >
        <div className="flex h-16 max-w-[1440px] mx-auto items-center justify-between gap-3 px-4 sm:gap-6 sm:px-8 lg:h-[72px] lg:px-12">
          {/* Left: brand aligned flush with the page grid */}
          <a
            href="#top"
            className={`flex min-h-11 min-w-0 shrink-0 items-center gap-2.5 font-sans text-[clamp(0.875rem,4.1vw,1rem)] font-medium tracking-[-0.02em] whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azure sm:gap-3 lg:text-[1rem] ${
              isDark ? 'text-white' : 'text-ink'
            }`}
          >
            <span
              className={`flex shrink-0 items-center justify-center transition-all duration-300 ${
                isDark
                  ? 'h-9 w-9 rounded-full bg-white/95 p-1 shadow-[0_1px_6px_rgba(0,0,0,0.28)] sm:h-10 sm:w-10 lg:h-9 lg:w-9'
                  : ''
              }`}
            >
              <img
                src={bhuLogo}
                alt="Banaras Hindu University"
                width={126}
                height={192}
                className={
                  isDark
                    ? 'h-full w-auto object-contain'
                    : 'h-8 w-auto shrink-0 object-contain sm:h-9 lg:h-8'
                }
              />
            </span>
            <span
              aria-hidden="true"
              className={`h-4 w-px shrink-0 transition-colors duration-300 sm:h-5 ${
                isDark ? 'bg-white/25' : 'bg-ink/20'
              }`}
            />
            <span>
              GeoIntelligence{' '}
              <span className={isDark ? 'text-[#4da8ff]' : 'text-azure'}>
                2027
              </span>
            </span>
          </a>

          {/* Center: plain minimal typography with a sliding 1.5px underline */}
          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className="relative hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-[0.875rem] tracking-[-0.005em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azure pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center ${
                    isDark
                      ? isActive
                        ? 'font-medium text-white'
                        : 'text-white/75 hover:text-white'
                      : isActive
                        ? 'font-medium text-ink'
                        : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <span
              aria-hidden="true"
              data-snap={line.snap ? 'true' : undefined}
              className={`nav-underline pointer-events-none absolute bottom-0.5 left-0 h-[1.5px] ${
                isDark ? 'bg-[#4da8ff]' : 'bg-azure'
              }`}
              style={{
                width: `${line.width}px`,
                transform: `translate3d(${line.left}px, 0, 0)`,
                opacity: line.visible ? 1 : 0,
              }}
            />
          </nav>

          {/* Right: understated editorial text action */}
          <a
            href={CONFERENCE_META.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`group min-h-11 shrink-0 items-center gap-1 text-[0.875rem] font-medium whitespace-nowrap underline underline-offset-[5px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azure sm:inline-flex ${
              isDark
                ? 'text-white decoration-white/35 hover:text-[#66b8ff] hover:decoration-[#66b8ff]'
                : 'text-ink decoration-ink/25 hover:text-[#006EC7] hover:decoration-[#006EC7]'
            } ${activeId ? 'inline-flex' : 'hidden'}`}
          >
            <span>Register</span>
            <ArrowUpRight
              className={`h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                isDark ? 'text-[#4da8ff]' : 'text-azure'
              }`}
              strokeWidth={1.9}
            />
          </a>
        </div>
      </header>

      <MobileTabBar page={page} dark={isDark} />
    </>
  );
}
