import { Suspense, lazy, useContext, useEffect, useState } from 'react';
import { BrowserRouter as Router, Link, Route, Routes } from 'react-router-dom';
import AboutStackSkills from './components/AboutStackSkills';
import CertificationsSection from './components/CertificationsSection';
import FaqAskBot from './components/FaqAskBot';
import GearSection from './components/GearSection';
import GuestbookSurvey from './components/GuestbookSurvey';
import HeroSection from './components/HeroSection';
import PictureGallery from './components/PictureGallery';
import ProjectsSection from './components/ProjectsSection';
import ResearchSection from './components/ResearchSection';
import ResourcesFooter from './components/ResourcesFooter';
import SidebarNav from './components/SidebarNav';
import { buttonVariants } from './components/ui/buttonVariants';
import { ThemeContext } from './context/themeContextValue';
import { ThemeProvider } from './context/ThemeContext';
import withSectionLogger from './hoc/withSectionLogger';
import './styles/dossier.scss';
import './styles/global.css';

const ContactForm = lazy(() => import('./components/ContactForm'));

const LoggedProjects = withSectionLogger(ProjectsSection, 'GitHubProjects');
const LoggedResearch = withSectionLogger(ResearchSection, 'ResearchPapers');
const LoggedGallery = withSectionLogger(PictureGallery, 'PictureGallery');

const SECTION_IDS = [
  'hero',
  'stack',
  'skills',
  'projects',
  'research',
  'certifications',
  'gear',
  'gallery',
  'guestbook',
  'contact',
  'resources',
];

const NotFound = () => (
  <section className="mx-auto my-12 max-w-lg rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
    <h1 className="fluid-h2 font-bold text-[var(--heading)]">Page Not Found</h1>
    <p className="mt-2 text-sm text-[var(--text-muted)]">
      That portfolio route does not exist. Return to the main view to browse all sections.
    </p>
    <div className="mt-5">
      <Link to="/" className={buttonVariants({ variant: 'primary' })}>
        Return to Portfolio
      </Link>
    </div>
  </section>
);

const PortfolioShell = () => {
  const { state } = useContext(ThemeContext);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    document.title = state.darkMode
      ? 'Bludylan Cyrus Pizarra | Developer Portfolio (Dark)'
      : 'Bludylan Cyrus Pizarra | Developer Portfolio';
  }, [state.darkMode]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: [0.1, 0.35] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const mainContent = (
    <div className="space-y-16">
      <HeroSection onContactClick={() => scrollToSection('contact')} />
      <AboutStackSkills />
      <LoggedProjects />
      <LoggedResearch />
      <CertificationsSection />
      <GearSection />
      <LoggedGallery />
      <GuestbookSurvey />
      <Suspense
        fallback={
          <div
            role="status"
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 text-center text-sm font-semibold text-[var(--heading)]"
          >
            Loading contact form...
          </div>
        }
      >
        <ContactForm />
      </Suspense>
    </div>
  );

  return (
    <div className="min-h-dvh bg-[var(--bg)] text-[var(--text)] transition-colors duration-150">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SidebarNav
        activeSection={activeSection}
        onNavigateSection={scrollToSection}
      />

      <div className="flex min-h-dvh flex-col lg:pl-[16.5rem]">
        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-6 focus:outline-none sm:px-6 lg:px-8 lg:pt-8"
        >
          <Routes>
            <Route path="/" element={mainContent} />
            <Route path="/projects" element={<LoggedProjects />} />
            <Route path="/research" element={<LoggedResearch />} />
            <Route
              path="/contact"
              element={
                <Suspense
                  fallback={
                    <div role="status" className="p-8 text-center text-sm">
                      Loading contact form...
                    </div>
                  }
                >
                  <ContactForm />
                </Suspense>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <ResourcesFooter />
        </div>
      </div>

      <FaqAskBot />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Router basename={import.meta.env.BASE_URL}>
        <PortfolioShell />
      </Router>
    </ThemeProvider>
  );
}
