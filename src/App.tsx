import { AboutSection } from './components/AboutSection';
import { CallForPapersSection } from './components/CallForPapersSection';
import { CommitteesSection } from './components/CommitteesSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { RegistrationSection } from './components/RegistrationSection';
import { ThemesExplorer } from './components/ThemesExplorer';
import { VenueSection } from './components/VenueSection';

export default function App() {
  return (
    <div className="min-h-screen bg-studio text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-azure focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <AboutSection />
        <ThemesExplorer />
        <CallForPapersSection />
        <RegistrationSection />
        <CommitteesSection />
        <VenueSection />
      </main>

      <Footer />
    </div>
  );
}
