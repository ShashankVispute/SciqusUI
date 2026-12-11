import { useState } from 'react';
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

export function App() {
  const [currentView, setCurrentView] = useState<'home' | 'solutions'>('home');
  const [selectedIndustry, setSelectedIndustry] = useState<string | undefined>(
    undefined
  );
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoTopic, setDemoTopic] = useState<string | undefined>(undefined);
  const [videoOpen, setVideoOpen] = useState(false);

  const handleOpenDemo = (topic?: string) => {
    setDemoTopic(topic);
    setDemoOpen(true);
  };

  const handleOpenSolutions = (industry?: string) => {
    setSelectedIndustry(industry);
    setCurrentView('solutions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = (sectionId?: string) => {
    setCurrentView('home');
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white">
      <Navbar
        onBookDemo={handleOpenDemo}
        onWatchVideo={() => setVideoOpen(true)}
        onNavigateHome={handleNavigateHome}
        onOpenSolutions={handleOpenSolutions}
        currentView={currentView}
      />

      <main className="flex-1">
        {currentView === 'solutions' ? (
          <EmployeePortalSolutionsSection
            onBackHome={() => handleNavigateHome()}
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
                  handleOpenSolutions(topic);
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
      </main>

      <ContactAndFooter
        onBookDemo={() => handleOpenDemo()}
        onWatchVideo={() => setVideoOpen(true)}
        onOpenSolutions={handleOpenSolutions}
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
