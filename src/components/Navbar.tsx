import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onBookDemo: (topic?: string) => void;
  onWatchVideo: () => void;
  onNavigateHome: (sectionId?: string, label?: string) => void;
  onOpenSolutions: (industry?: string, label?: string) => void;
  currentView: 'home' | 'solutions';
}

const PRODUCT_LINKS = [
  { label: 'Self-Service Portal', action: 'home' as const, target: 'portals-section' },
  { label: 'Sciqus Employee Portal', action: 'solutions' as const, target: undefined },
  { label: 'Sciqus Vendor Portal', action: 'home' as const, target: 'portals-section' },
  { label: 'Why Self-Service Portals?', action: 'home' as const, target: 'insights-section' },
];

const SOLUTION_LINKS = [
  { label: 'Manufacturing', industry: 'Manufacturing' },
  { label: 'IT / ITES', industry: 'IT / ITES' },
  { label: 'Retail', industry: 'Retail' },
  { label: 'Fashion', industry: 'Fashion' },
  { label: 'Food & Beverages', industry: 'Food & Beverages' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onBookDemo,
  onNavigateHome,
  onOpenSolutions,
  currentView,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'products' | 'solutions' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<'products' | 'solutions' | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleHomeNav = (sectionId?: string, label?: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigateHome(sectionId, label);
  };

  const handleSolutionsNav = (industry?: string, label?: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onOpenSolutions(industry, label);
  };

  return (
    <header
      ref={navRef}
      onMouseLeave={() => setOpenDropdown(null)}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled || currentView === 'solutions'
          ? 'bg-[#090B1A]/92 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20'
          : 'bg-transparent border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleHomeNav();
          }}
          className="flex flex-col leading-none select-none"
        >
          <span className="font-display text-xl sm:text-[24px] font-extrabold tracking-tight text-white">
            SCIQUS
          </span>
          <span className="text-[7px] font-semibold tracking-[0.2em] text-white/65 uppercase mt-0.5">
            INNOVATION AT CORE
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-9">
          <button
            onClick={() => handleHomeNav('ams-overview', 'Sciqus AMS')}
            className="text-[13.5px] font-medium text-white/85 hover:text-white transition-colors cursor-pointer"
          >
            AMS
          </button>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('products')}
          >
            <button
              onClick={() => handleHomeNav('portals-section', 'Other Products')}
              className="inline-flex items-center gap-1 text-[13.5px] font-medium text-white/85 hover:text-white transition-colors cursor-pointer py-4"
            >
              Other Products
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'products' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'products' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full w-64 rounded-xl bg-[#0F1224]/95 backdrop-blur-xl border border-white/15 p-2 shadow-2xl"
                >
                  {PRODUCT_LINKS.map((item) => (
                    <button
                      key={item.label}
                      onClick={() =>
                        item.action === 'solutions'
                          ? handleSolutionsNav(undefined, item.label)
                          : handleHomeNav(item.target, item.label)
                      }
                      className="flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-[13px] font-medium text-white/85 hover:bg-[#0B1CFF] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('solutions')}
          >
            <button
              onClick={() => handleSolutionsNav(undefined, 'Solutions')}
              className={`inline-flex items-center gap-1 text-[13.5px] font-medium transition-colors cursor-pointer py-4 ${
                currentView === 'solutions'
                  ? 'text-[#7AA2FF]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              Solutions
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'solutions' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'solutions' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full w-56 rounded-xl bg-[#0F1224]/95 backdrop-blur-xl border border-white/15 p-2 shadow-2xl"
                >
                  {SOLUTION_LINKS.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => handleSolutionsNav(item.industry, item.label)}
                      className="flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-[13px] font-medium text-white/85 hover:bg-[#0B1CFF] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={() => handleHomeNav('metrics-section', 'Retention Metrics')}
            className="text-[13.5px] font-medium text-white/85 hover:text-white transition-colors cursor-pointer"
          >
            Metrics
          </button>

          <button
            onClick={() => handleHomeNav('contact-section', 'About & Contact')}
            className="text-[13.5px] font-medium text-white/85 hover:text-white transition-colors cursor-pointer"
          >
            About
          </button>
        </nav>

        {/* Right Pill CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onBookDemo()}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-[13px] font-semibold text-[#0E1015] shadow-sm hover:bg-blue-50 transition-colors cursor-pointer"
          >
            Book A Demo
          </motion.button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-white hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-[#0A0D1E]/98 backdrop-blur-xl border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 py-5 space-y-2">
              <button
                onClick={() => handleHomeNav('ams-overview', 'Sciqus AMS')}
                className="block w-full text-left rounded-lg px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10"
              >
                AMS Overview
              </button>

              {/* Mobile Accordion: Other Products */}
              <div>
                <button
                  onClick={() =>
                    setMobileExpanded(
                      mobileExpanded === 'products' ? null : 'products'
                    )
                  }
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10"
                >
                  <span>Other Products</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileExpanded === 'products' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {mobileExpanded === 'products' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-4 space-y-1 overflow-hidden"
                    >
                      {PRODUCT_LINKS.map((p) => (
                        <button
                          key={p.label}
                          onClick={() =>
                            p.action === 'solutions'
                              ? handleSolutionsNav(undefined, p.label)
                              : handleHomeNav(p.target, p.label)
                          }
                          className="block w-full text-left rounded-md px-3 py-2 text-xs text-white/75 hover:text-white"
                        >
                          {p.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Accordion: Solutions */}
              <div>
                <button
                  onClick={() =>
                    setMobileExpanded(
                      mobileExpanded === 'solutions' ? null : 'solutions'
                    )
                  }
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10"
                >
                  <span>Solutions</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileExpanded === 'solutions' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {mobileExpanded === 'solutions' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-4 space-y-1 overflow-hidden"
                    >
                      <button
                        onClick={() => handleSolutionsNav(undefined, 'Solutions')}
                        className="block w-full text-left rounded-md px-3 py-2 text-xs font-semibold text-[#7AA2FF]"
                      >
                        All Employee Portal Solutions
                      </button>
                      {SOLUTION_LINKS.map((s) => (
                        <button
                          key={s.label}
                          onClick={() => handleSolutionsNav(s.industry, s.label)}
                          className="block w-full text-left rounded-md px-3 py-2 text-xs text-white/75 hover:text-white"
                        >
                          {s.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={() => handleHomeNav('metrics-section', 'Retention Metrics')}
                className="block w-full text-left rounded-lg px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10"
              >
                Metrics
              </button>

              <button
                onClick={() => handleHomeNav('contact-section', 'About & Contact')}
                className="block w-full text-left rounded-lg px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10"
              >
                About &amp; Contact
              </button>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onBookDemo();
                  }}
                  className="w-full rounded-full bg-white py-3 text-sm font-semibold text-[#0E1015]"
                >
                  Book A Demo
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
