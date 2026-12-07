import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { NAV_ITEMS } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useGpuCapability } from './hooks/useGpuCapability';
import { CustomCursor } from './components/ui/CustomCursor';
import { WelcomeStage } from './components/sections/WelcomeStage';
import { Navbar } from './components/sections/Navbar';
import { HeroEditorial } from './components/sections/HeroEditorial';

const AboutSection = lazy(() =>
  import('./components/sections/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const SkillsEcosystem = lazy(() =>
  import('./components/sections/SkillsEcosystem').then((m) => ({ default: m.SkillsEcosystem }))
);
const ProjectsSection = lazy(() =>
  import('./components/sections/ProjectsSection').then((m) => ({ default: m.ProjectsSection }))
);
const ExperienceEducation = lazy(() =>
  import('./components/sections/ExperienceEducation').then((m) => ({
    default: m.ExperienceEducation,
  }))
);
const CertificationsSection = lazy(() =>
  import('./components/sections/CertificationsSection').then((m) => ({
    default: m.CertificationsSection,
  }))
);
const ContactSection = lazy(() =>
  import('./components/sections/ContactSection').then((m) => ({ default: m.ContactSection }))
);

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function App() {
  const [hasExplored, setHasExplored] = useState(false);
  const gpu = useGpuCapability();
  const activeSection = useActiveSection(SECTION_IDS, hasExplored);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    document.body.style.overflow = hasExplored ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [hasExplored]);

  const handleExploreComplete = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setHasExplored(true);
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setHasExplored(false);
  };

  return (
    <div className="relative min-h-screen bg-[#111318] text-[#F5F3EE]">
      {!gpu.isMobile && !gpu.prefersReducedMotion && <CustomCursor />}

      <AnimatePresence mode="wait">
        {!hasExplored && (
          <WelcomeStage key="welcome-stage" gpu={gpu} onExploreComplete={handleExploreComplete} />
        )}
      </AnimatePresence>

      {hasExplored && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Precision scroll progress hairline */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-[#527BFF]"
          />

          <Navbar activeSection={activeSection} onReplayIntro={handleReplayIntro} />

          <main>
            <HeroEditorial gpu={gpu} />

            <Suspense
              fallback={
                <div className="flex min-h-[40vh] items-center justify-center bg-[#111318] font-mono-tech text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
                  Loading Experience...
                </div>
              }
            >
              <AboutSection />
              <SkillsEcosystem />
              <ProjectsSection />
              <ExperienceEducation />
              <CertificationsSection />
              <ContactSection />
            </Suspense>
          </main>
        </motion.div>
      )}
    </div>
  );
}

export default App;
