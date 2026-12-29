import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import bhuLogo from '../assets/bhu-logo.webp';
import { CONFERENCE_META, NAV_ITEMS } from '../data/conference';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 240) {
        setActiveId('');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 240) {
          setActiveId('');
          return;
        }
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -60% 0px', threshold: [0.05, 0.25, 0.5] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/55 backdrop-blur-2xl backdrop-saturate-[1.8]'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="flex items-center gap-3 font-sans text-[1.125rem] font-medium tracking-[-0.02em] text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azure"
        >
          <img
            src={bhuLogo}
            alt="Banaras Hindu University"
            width={126}
            height={192}
            className="h-11 w-auto shrink-0 object-contain"
          />
          <span aria-hidden="true" className="h-6 w-px bg-rule-strong" />
          <span>
            GeoIntelligence <span className="text-azure">2027</span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-2 text-[0.9375rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azure ${
                  isActive
                    ? 'font-medium text-ink'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-azure"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={CONFERENCE_META.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center bg-azure px-5 py-2.5 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-azure-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:inline-flex"
          >
            Register
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-rule-strong text-ink transition-colors hover:border-azure hover:text-azure lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-rule bg-paper px-5 py-4 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-rule">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-[1rem] text-ink-secondary transition-colors hover:text-azure"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href={CONFERENCE_META.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-full items-center justify-center bg-azure px-5 py-3 text-[1rem] font-medium text-ink transition-colors hover:bg-azure-hover"
          >
            Register
          </a>
        </nav>
      )}
    </header>
  );
}
