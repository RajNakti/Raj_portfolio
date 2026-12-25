import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { SkipLink } from '@/components/layout/SkipLink';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Projects } from '@/components/sections/Projects';
import { ArchitectureExplorer } from '@/components/sections/ArchitectureExplorer';
import { AILab } from '@/components/sections/AILab';
import { SkillsMap } from '@/components/sections/SkillsMap';
import { Experience } from '@/components/sections/Experience';
import { Education } from '@/components/sections/Education';
import { Contact } from '@/components/sections/Contact';
import { LiveGitHub } from '@/components/sections/LiveGitHub';
import { FreelancingPage } from '@/pages/FreelancingPage';
import { useTheme } from '@/hooks/useTheme';

// Lazy-load the AI Digital Twin so chat SDK bytes stay out of the initial bundle
const DigitalTwinDrawer = lazy(() =>
  import('@/components/ai/DigitalTwinDrawer').then((m) => ({
    default: m.DigitalTwinDrawer,
  }))
);

function HomePage({ onOpenAgent }: { onOpenAgent: () => void }) {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  return (
    <>
      <Hero onOpenAgent={onOpenAgent} />
      <About />
      <Projects
        selectedSkillFilter={selectedSkill}
        onClearSkillFilter={() => setSelectedSkill(null)}
      />
      <ArchitectureExplorer />
      <AILab />
      <LiveGitHub />
      <SkillsMap selectedSkill={selectedSkill} onSelectSkill={setSelectedSkill} />
      <Experience />
      <Education />
      <Contact />
    </>
  );
}

export default function App() {
  const { darkMode, toggleDarkMode } = useTheme();
  const [agentOpen, setAgentOpen] = useState(false);
  const [hasLoadedAgent, setHasLoadedAgent] = useState(false);

  const openAgent = () => {
    setHasLoadedAgent(true);
    setAgentOpen(true);
  };

  // Support Cmd/Ctrl + K shortcut to open the AI Digital Twin
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setHasLoadedAgent(true);
        setAgentOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <BrowserRouter>
          <div className="min-h-[100dvh] bg-canvas text-ink">
            <SkipLink />
            <Header
              darkMode={darkMode}
              onToggleTheme={toggleDarkMode}
              onOpenAgent={openAgent}
            />

            <main id="main-content">
              <Routes>
                <Route path="/" element={<HomePage onOpenAgent={openAgent} />} />
                <Route path="/freelancing" element={<FreelancingPage />} />
              </Routes>
            </main>

            <Footer />

            {hasLoadedAgent ? (
              <Suspense fallback={null}>
                <DigitalTwinDrawer open={agentOpen} onOpenChange={setAgentOpen} />
              </Suspense>
            ) : null}
          </div>
        </BrowserRouter>
      </LazyMotion>
    </MotionConfig>
  );
}
