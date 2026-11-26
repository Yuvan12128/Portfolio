import { lazy, Suspense } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HeroSection } from './sections/HeroSection';
import { TrustBarSection } from './sections/TrustBarSection';
import { ProjectSection } from './sections/ProjectSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { SkillsSection } from './sections/SkillsSection';
import { AboutSection } from './sections/AboutSection';
import { GitHubSection } from './sections/GitHubSection';
import { ContactSection } from './sections/ContactSection';
import { projectsData } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';
import { useHashRoute } from './hooks/useHashRoute';

const ProjectCaseStudySection = lazy(() =>
  import('./sections/ProjectCaseStudySection').then((m) => ({
    default: m.ProjectCaseStudySection,
  }))
);

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { activeProjectSlug, goHome } = useHashRoute();

  const activeProject = activeProjectSlug
    ? projectsData.find((p) => p.slug === activeProjectSlug) || null
    : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-white text-[#0f172a] transition-colors duration-300 dark:bg-[#090d16] dark:text-[#f1f5f9]">
        <Navbar
          theme={theme}
          toggleTheme={toggleTheme}
          onNavigate={(href) => goHome(href)}
        />

        <main>
          <AnimatePresence mode="wait">
            {activeProjectSlug ? (
              <Suspense
                key="case-study-suspense"
                fallback={
                  <div className="mx-auto max-w-5xl px-6 py-24 text-center text-sm text-[#64748b] dark:text-slate-400">
                    Loading project case study...
                  </div>
                }
              >
                <ProjectCaseStudySection
                  key={`case-study-${activeProjectSlug}`}
                  project={activeProject}
                  onBack={() => goHome('#project')}
                />
              </Suspense>
            ) : (
              <motion.div
                key="portfolio-home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <HeroSection />
                <TrustBarSection />
                <ProjectSection />
                <ExperienceSection />
                <SkillsSection />
                <AboutSection />
                <GitHubSection />
                <ContactSection />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
