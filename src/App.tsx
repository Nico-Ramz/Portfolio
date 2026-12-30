import { Sidebar } from './components/layout/Sidebar';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { EducationSection } from './components/sections/EducationSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SecuritySection } from './components/sections/SecuritySection';
import { SpotlightOverlay } from './components/ui/SpotlightOverlay';
import { LanguageProvider } from './context/LanguageContext';
import { UI_COPY } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { useLanguage } from './hooks/useLanguage';

function PortfolioShell() {
  const activeSection = useActiveSection();
  const { t } = useLanguage();

  return (
    <div className="relative min-h-screen bg-slate-900 text-slate-400">
      <SpotlightOverlay />

      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-teal-300 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-slate-950"
      >
        {t(UI_COPY.nav.skipToContent)}
      </a>

      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-12">
          <Sidebar activeSection={activeSection} />

          <main id="content" className="pt-16 lg:w-[54%] lg:py-24">
            <AboutSection />
            <ProjectsSection />
            <SecuritySection />
            <EducationSection />
            <ContactSection />
          </main>
        </div>
      </div>
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <PortfolioShell />
    </LanguageProvider>
  );
}

export default App;
