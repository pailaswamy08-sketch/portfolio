import { useEffect, useState } from 'react';
import { About } from './components/About';
import { AmbientBackground } from './components/AmbientBackground';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { EmailModal } from './components/EmailModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PlaceholderModal } from './components/PlaceholderModal';
import { Projects } from './components/Projects';
import { Resume } from './components/Resume';
import { ResumeModal } from './components/ResumeModal';
import { Skills } from './components/Skills';
import { PORTFOLIO_DATA, type PlaceholderLink } from './data/portfolio';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [placeholderItem, setPlaceholderItem] =
    useState<PlaceholderLink | null>(null);
  const [activeEmail, setActiveEmail] = useState<string | null>(null);
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);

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
    <div className="relative min-h-screen overflow-x-clip text-slate-100">
      <AmbientBackground />

      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar activeSection={activeSection} />

      <main>
        <Hero
          onPlaceholderClick={setPlaceholderItem}
          onEmailClick={setActiveEmail}
        />
        <About />
        <Skills />
        <Projects onPlaceholderClick={setPlaceholderItem} />
        <Education />
        <Resume onOpenPreview={() => setResumePreviewOpen(true)} />
        <Contact
          onPlaceholderClick={setPlaceholderItem}
          onEmailClick={setActiveEmail}
        />
      </main>

      <Footer
        onPlaceholderClick={setPlaceholderItem}
        onEmailClick={setActiveEmail}
      />

      <PlaceholderModal
        item={placeholderItem}
        onClose={() => setPlaceholderItem(null)}
      />

      <EmailModal
        email={activeEmail}
        onClose={() => setActiveEmail(null)}
      />

      <ResumeModal
        open={resumePreviewOpen}
        onClose={() => setResumePreviewOpen(false)}
      />
    </div>
  );
}

export default App;
