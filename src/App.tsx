import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CallForPapersSection } from './components/CallForPapersSection';
import { CommitteesSection } from './components/CommitteesSection';
import { Footer } from './components/Footer';
import { ImportantDates } from './components/ImportantDates';
import { Navbar } from './components/Navbar';
import { RegistrationSection } from './components/RegistrationSection';
import { Story } from './components/Story';
import { ThemesExplorer } from './components/ThemesExplorer';
import { VenueSection } from './components/VenueSection';
import { PAGES, usePage } from './pages';

const SITE_TITLE = document.title;

export default function App() {
  const page = usePage();
  const mainRef = useRef<HTMLElement>(null);
  const firstPage = useRef(true);
  const [screen, setScreen] = useState(0);

  // A new page starts at its top.
  useLayoutEffect(() => {
    const about =
      window.location.hash === '#about' && document.getElementById('about');
    if (about) about.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [page]);

  useEffect(() => {
    const label = PAGES.find((p) => p.id === page)?.label;
    document.title =
      page === 'home' ? SITE_TITLE : `${label} | GeoIntelligence 2027`;
    if (firstPage.current) firstPage.current = false;
    else mainRef.current?.focus({ preventScroll: true });
  }, [page]);

  return (
    <div
      className={`flex min-h-dvh flex-col text-ink ${
        page === 'home' ? 'bg-studio' : 'bg-[#f2f3f5]'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-azure focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        Skip to main content
      </a>

      <Navbar page={page} homeScreen={screen} />

      <div
        className={
          page === 'home'
            ? 'flex flex-1 flex-col'
            : 'flex flex-1 flex-col overflow-clip'
        }
      >
        <main
          id="main-content"
          ref={mainRef}
          tabIndex={-1}
          key={page}
          className={
            page === 'home'
              ? 'flex-1 outline-none'
              : 'page flex flex-1 flex-col outline-none'
          }
        >
          {page === 'home' && <Story onScreen={setScreen} />}
          {page === 'themes' && <ThemesExplorer />}
          {page === 'call-for-papers' && (
            <>
              <CallForPapersSection />
              <ImportantDates />
            </>
          )}
          {page === 'registration' && <RegistrationSection />}
          {page === 'committees' && <CommitteesSection />}
          {page === 'venue' && <VenueSection />}
        </main>

        {page !== 'home' && <Footer />}
      </div>
    </div>
  );
}
