import { useEffect, useState } from 'react';
import { About } from './components/About';
import { AmbientBackground } from './components/AmbientBackground';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PlaceholderModal } from './components/PlaceholderModal';
import { Projects } from './components/Projects';
import { Resume } from './components/Resume';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Skills } from './components/Skills';
import { PORTFOLIO_DATA, type PlaceholderLink } from './data/portfolio';

function SectionDivider() {
  return (
    <div aria-hidden="true" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="h-px bg-gradient-to-r from-transparent via-slate-800/75 to-transparent" />
    </div>
  );
}

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [placeholderItem, setPlaceholderItem] =
    useState<PlaceholderLink | null>(null);

  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 140;
      let current: string = sectionIds[0];

      for (const el of elements) {
        if (el.offsetTop <= scrollPosition) {
          current = el.id;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = sectionIds[sectionIds.length - 1];
      }

      setActiveSection(current);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  return (
    <div className="relative min-h-dvh overflow-x-clip text-slate-100">
      <ScrollProgressBar />
      <AmbientBackground />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-violet-600 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content" tabIndex={-1}>
        <Hero onPlaceholderClick={setPlaceholderItem} />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <Certifications />
        <SectionDivider />
        <Projects onPlaceholderClick={setPlaceholderItem} />
        <SectionDivider />
        <Resume />
        <SectionDivider />
        <Contact onPlaceholderClick={setPlaceholderItem} />
      </main>

      <Footer onPlaceholderClick={setPlaceholderItem} />

      <PlaceholderModal
        item={placeholderItem}
        onClose={() => setPlaceholderItem(null)}
      />
    </div>
  );
}

export default App;
