import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AmsOverviewSection } from './components/AmsOverviewSection';
import { InteractiveGridSection } from './components/InteractiveGridSection';
import { EmployeePortalSolutionsSection } from './components/EmployeePortalSolutionsSection';
import { WorkflowShowcaseSection } from './components/WorkflowShowcaseSection';
import { ApproachSection } from './components/ApproachSection';
import { SegmentedMetricsSection } from './components/SegmentedMetricsSection';
import { TestimonialsAndStories } from './components/TestimonialsAndStories';
import { MarqueeAndPortals } from './components/MarqueeAndPortals';
import { ContactAndFooter } from './components/ContactAndFooter';
import { BookDemoModal, WatchVideoModal } from './components/Modals';
import { SlideUpCurtain } from './components/BendingReveal';

export function App() {
  const [currentView, setCurrentView] = useState<'home' | 'solutions'>('home');
  const [selectedIndustry, setSelectedIndustry] = useState<string | undefined>(
    undefined
  );
  const [viewKey, setViewKey] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionLabel, setTransitionLabel] = useState('Sciqus AMS');

  const [demoOpen, setDemoOpen] = useState(false);
  const [demoTopic, setDemoTopic] = useState<string | undefined>(undefined);
  const [videoOpen, setVideoOpen] = useState(false);

  const handleOpenDemo = (topic?: string) => {
    setDemoTopic(topic);
    setDemoOpen(true);
  };

  const runSlideTransition = useCallback(
    (label: string, onMidpoint: () => void) => {
      setTransitionLabel(label);
      setIsTransitioning(true);

      setTimeout(() => {
        onMidpoint();
        setViewKey((k) => k + 1);
      }, 320);

      setTimeout(() => {
        setIsTransitioning(false);
      }, 680);
    },
    []
  );

  const handleOpenSolutions = useCallback(
    (industry?: string, label?: string) => {
      if (currentView === 'solutions') {
        setSelectedIndustry(industry);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      runSlideTransition(
        label || industry || 'Employee Portal & Solutions',
        () => {
          setSelectedIndustry(industry);
          setCurrentView('solutions');
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }
      );
    },
    [currentView, runSlideTransition]
  );

  const handleNavigateHome = useCallback(
    (sectionId?: string, label?: string) => {
      if (currentView === 'home') {
        if (sectionId) {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      runSlideTransition(label || 'Sciqus AMS', () => {
        setCurrentView('home');
        if (sectionId) {
          setTimeout(() => {
            const el = document.getElementById(sectionId);
            if (el) {
              el.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
            }
          }, 40);
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }
      });
    },
    [currentView, runSlideTransition]
  );

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#0E1015]">
      <SlideUpCurtain
        isTransitioning={isTransitioning}
        label={transitionLabel}
      />

      <Navbar
        onBookDemo={handleOpenDemo}
        onWatchVideo={() => setVideoOpen(true)}
        onNavigateHome={handleNavigateHome}
        onOpenSolutions={handleOpenSolutions}
        currentView={currentView}
      />

      <AnimatePresence mode="wait">
        <motion.main
          key={`${currentView}-${viewKey}`}
          initial={{ opacity: 0, y: 64, scale: 0.97 }}
          animate={{
            opacity: isTransitioning ? 0.65 : 1,
            y: isTransitioning ? -14 : 0,
            scale: isTransitioning ? 0.95 : 1,
          }}
          exit={{ opacity: 0, y: -24, scale: 0.96 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 bg-white origin-top will-change-transform"
        >
          {currentView === 'solutions' ? (
            <EmployeePortalSolutionsSection
              onBackHome={() => handleNavigateHome(undefined, 'Sciqus AMS')}
              onBookDemo={handleOpenDemo}
              onWatchVideo={() => setVideoOpen(true)}
              initialIndustry={selectedIndustry}
            />
          ) : (
            <>
              <HeroSection
                onWatchVideo={() => setVideoOpen(true)}
                onBookDemo={() => handleOpenDemo()}
              />

              <AmsOverviewSection
                onWatchVideo={() => setVideoOpen(true)}
                onBookDemo={() => handleOpenDemo()}
              />

              <WorkflowShowcaseSection onKnowMore={handleOpenDemo} />

              <InteractiveGridSection
                onSelectTopic={(topic) => {
                  const industries = [
                    'Manufacturing',
                    'IT / ITES',
                    'Retail',
                    'Fashion',
                    'Food & Beverages',
                  ];
                  if (industries.includes(topic)) {
                    handleOpenSolutions(topic, topic);
                  } else {
                    handleOpenDemo(topic);
                  }
                }}
              />

              <ApproachSection />

              <SegmentedMetricsSection
                onLearnMore={() => handleOpenDemo('Account Metrics')}
              />

              <TestimonialsAndStories onExploreCase={handleOpenDemo} />

              <MarqueeAndPortals
                onBookDemo={handleOpenDemo}
                onWatchVideo={() => setVideoOpen(true)}
              />
            </>
          )}
        </motion.main>
      </AnimatePresence>

      <ContactAndFooter
        onBookDemo={() => handleOpenDemo()}
        onWatchVideo={() => setVideoOpen(true)}
        onOpenSolutions={(ind) => handleOpenSolutions(ind, ind || 'Employee Portal')}
      />

      <BookDemoModal
        isOpen={demoOpen}
        onClose={() => setDemoOpen(false)}
        preselectedTopic={demoTopic}
      />

      <WatchVideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        onBookDemo={() => handleOpenDemo()}
      />
    </div>
  );
}

export default App;
