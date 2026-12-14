import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BendingImage, ChoreographedText } from './BendingReveal';
import {
  ArrowLeft,
  ArrowRight,
  Play,
  KeyRound,
  MessagesSquare,
  Sparkles,
  FolderKanban,
  Users,
  Palette,
  GraduationCap,
  Newspaper,
  Network,
  Search,
  Workflow,
  Mail,
  CheckCircle2,
  Plus,
} from 'lucide-react';

interface EmployeePortalSolutionsSectionProps {
  onBackHome: () => void;
  onBookDemo: (topic?: string) => void;
  onWatchVideo: () => void;
  initialIndustry?: string;
}

const THREE_PILLARS = [
  {
    title: 'Centralized Access',
    desc: 'To organizational information and resources',
    icon: KeyRound,
  },
  {
    title: 'Communication & Collaboration',
    desc: 'For a productive workplace with ease of dealings',
    icon: MessagesSquare,
  },
  {
    title: 'Empowerment & Engagement',
    desc: 'For making the workplace best place to work',
    icon: Sparkles,
  },
];

const PORTAL_CAPABILITIES = [
  {
    title: 'Project & Team Sites Ensuring Collaboration Towards A Common Goal',
    desc: 'Unlock unparalleled synergy with Project and Team Sites! Foster seamless collaboration, unify your team, and drive success towards common goals. Transform your workflow, boost creativity, and achieve remarkable results with an integrated, cohesive workspace.',
    icon: FolderKanban,
  },
  {
    title: 'Engage Your Employees In An Internal Social Platform',
    stat: 'Organizations with strong online social networks are 7% more productive than those without. — Deloitte',
    desc: 'Unleash your team’s potential with an internal social platform! Foster collaboration, spark innovation, and build a vibrant company culture. Empower your employees to connect, share ideas, and grow together.',
    icon: Users,
  },
  {
    title: 'Name & Theme Your Employee Portal Aligned With Your Goals',
    desc: 'In the symphony of business, harmony is struck when your employee portal sings the same tune as your goals. A well-named and themed portal resonates with your company’s mission and orchestrates alignment towards collective success.',
    icon: Palette,
  },
  {
    title: 'With No Efforts Build Your Internal Training & Learning Centre',
    desc: 'Transforming your workforce into top performers has never been easier! With our effortless internal training and learning center, empower your team to excel, elevate skills, boost morale, and drive success effortlessly.',
    icon: GraduationCap,
  },
  {
    title: 'Easy Access To Company & Industry News, Policies & Procedures',
    stat: '72% of employees do not fully understand their company’s strategy. — IBM',
    desc: 'Easy access to company and industry news, policies, and procedures acts as the compass guiding every venture. It empowers teams with knowledge, fosters transparency, and fuels agility.',
    icon: Newspaper,
  },
  {
    title: 'Present Your Organization In A Much Simpler Way With Dynamic Org Chart',
    desc: 'Unveil the intricate web of your organization in a glance! With our dynamic Org Chart, showcase hierarchies, roles, and connections effortlessly. Simplify complexities, foster transparency, and empower teams to navigate with clarity.',
    icon: Network,
  },
  {
    title: 'Central Search Across The Published Content',
    desc: 'In the maze of information, our central search beacon illuminates the path to productivity. With a single keystroke, unlock a treasure trove of knowledge across the employee portal as answers emerge swiftly.',
    icon: Search,
  },
  {
    title: 'Seamless Integrations To Ease The Data Flow',
    desc: 'Integrating an employee portal with peripheral applications streamlines workflows, enhances data accuracy, and boosts productivity—ensuring seamless access to essential tools.',
    icon: Workflow,
  },
  {
    title: 'Fetch and highlight your latest emails in the Employee Portal',
    desc: 'Keep critical stakeholder communications front and center directly inside your workspace so teams never miss priority updates or customer escalations.',
    icon: Mail,
  },
];

const INDUSTRY_TABS = [
  {
    name: 'IT / ITES',
    cta: 'Solution For Software Industry',
    photo:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80',
    outcomes: [
      'Enhanced Customer Support',
      'Real-Time Access to Product Information',
      'Streamlined Account Management',
      'Facilitated Feedback & Communication',
      'Improved Customer Engagement & Retention',
    ],
  },
  {
    name: 'Manufacturing',
    cta: 'Solution For Manufacturing Industry',
    photo:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80',
    outcomes: [
      'Enhanced Customer Support',
      'Real-Time Access to Product Information',
      'Streamlined Account Management',
      'Facilitated Feedback & Communication',
      'Improved Customer Engagement & Retention',
    ],
  },
  {
    name: 'Retail',
    cta: 'Solution For Retail Industry',
    photo:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80',
    outcomes: [
      'Enhanced Customer Support',
      'Real-Time Access to Product Information',
      'Streamlined Account Management',
      'Facilitated Feedback & Communication',
      'Improved Customer Engagement & Retention',
    ],
  },
  {
    name: 'Fashion',
    cta: 'Solution For Fashion Industry',
    photo:
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=80',
    outcomes: [
      'Enhanced Customer Support',
      'Real-Time Access to Product Information',
      'Streamlined Account Management',
      'Facilitated Feedback & Communication',
      'Improved Customer Engagement & Retention',
    ],
  },
  {
    name: 'Food & Beverages',
    cta: 'Solution For Food & Beverages Industry',
    photo:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80',
    outcomes: [
      'Enhanced Customer Support',
      'Real-Time Access to Product Information',
      'Streamlined Account Management',
      'Facilitated Feedback & Communication',
      'Improved Customer Engagement & Retention',
    ],
  },
];

const INDUSTRY_ARTICLES = [
  {
    tag: 'Food & Beverages',
    title: 'Why Should Food and Beverage Companies Prioritize Employee Portals?',
    photo:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
  },
  {
    tag: 'Fashion',
    title:
      'Maximizing Fashion Industry Success: The Transformative Outcomes of Employee Portals',
    photo:
      'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=800&q=80',
  },
  {
    tag: 'Manufacturing',
    title:
      'Accelerating Manufacturing Growth: The Transformative Outcomes of Employee Portals',
    photo:
      'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=800&q=80',
  },
  {
    tag: 'IT / ITES',
    title: 'How do Employee Portals boost software companies’ performance?',
    photo:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
  },
];

export const EmployeePortalSolutionsSection: React.FC<
  EmployeePortalSolutionsSectionProps
> = ({ onBackHome, onBookDemo, onWatchVideo, initialIndustry }) => {
  const [selectedIndustry, setSelectedIndustry] = useState(0);

  useEffect(() => {
    if (initialIndustry) {
      const idx = INDUSTRY_TABS.findIndex(
        (t) => t.name.toLowerCase() === initialIndustry.toLowerCase()
      );
      if (idx !== -1) setSelectedIndustry(idx);
    }
  }, [initialIndustry]);

  const currentIndustry = INDUSTRY_TABS[selectedIndustry];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="bg-white"
    >
      {/* Dedicated Solutions Hero Banner */}
      <section className="relative overflow-hidden bg-[#05096B] pt-24 sm:pt-28 pb-16 sm:pb-20 text-white">
        <div className="pointer-events-none absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=85"
            alt="Workforce collaboration"
            className="h-full w-full object-cover grayscale opacity-25 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#04075C]/95 via-[#09128F]/85 to-[#05096B]/90" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <button
            onClick={onBackHome}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/85 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <ChoreographedText delay={0.1} className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#7AA2FF] mb-3">
                <Plus className="w-3.5 h-3.5" />
                <span>Sciqus Employee Portal &amp; Industry Solutions</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.12] tracking-tight text-white">
                Empower Your Workforce with Centralized Access, Seamless Collaboration and Effective Engagement for Enhanced Productivity
              </h1>
              <div className="mt-7 flex flex-wrap gap-3">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onWatchVideo}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs sm:text-sm font-semibold text-[#0E1015] hover:bg-blue-50 transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-[#0B1CFF] text-[#0B1CFF]" />
                  Watch Video
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onBookDemo('Employee Portal')}
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-transparent px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Book A Demo
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            </ChoreographedText>

            {/* Framed Workspace Photo with Bending Entrance */}
            <div className="lg:col-span-5">
              <div className="clip-corner-tr overflow-hidden border border-white/20 bg-white/5 shadow-2xl">
                <BendingImage
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=85"
                  alt="Modern digital workplace collaboration"
                  imgClassName="aspect-[16/10] w-full object-cover"
                  delay={0.2}
                />
                <div className="px-4 py-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-white/80 bg-[#04075C]/80">
                  <span>Centralized Employee Workspace</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#34F5E5]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* 3 Core Workforce Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-slate-200">
          {THREE_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="border-r border-b border-slate-200 p-6 sm:p-8 bg-slate-50/60"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1CFF]/10 text-[#0B1CFF] mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-display text-lg font-bold text-[#0E1015]">
                  {pillar.title}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                  {pillar.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Visual Editorial Feature Highlight */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-sm border border-slate-200 bg-[#F8F9FC] p-6 sm:p-10">
          <div className="lg:col-span-6 overflow-hidden rounded-sm">
            <BendingImage
              src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=85"
              alt="Team collaboration and training center"
              imgClassName="aspect-[16/10] w-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              delay={0.1}
            />
          </div>
          <ChoreographedText delay={0.18} className="lg:col-span-6">
            <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#0B1CFF]">
              Unified Digital Workplace
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0E1015] leading-snug">
              Built for Synergy, Alignment &amp; Rapid Knowledge Sharing
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              From project team sites and internal social feeds to dynamic org charts, central search, and seamless email highlights—every tool your workforce needs lives in one cohesive portal.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => onBookDemo('Employee Portal Walkthrough')}
                className="inline-flex items-center gap-2 rounded-full bg-[#0B1CFF] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#192BFF] transition-colors cursor-pointer"
              >
                <span>Schedule Portal Walkthrough</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </ChoreographedText>
        </div>

        {/* 9 Employee Portal Capabilities Grid */}
        <div className="mt-16 sm:mt-20">
          <div className="mb-8">
            <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#0B1CFF]">
              Portal Capabilities
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0E1015]">
              Everything Your Teams Need in One Place
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200">
            {PORTAL_CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                  className="group flex flex-col justify-between border-r border-b border-slate-200 p-6 sm:p-7 bg-white hover:bg-[#0B1CFF] hover:text-white transition-colors duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-[#0B1CFF] group-hover:border-white/25 group-hover:bg-white/10 group-hover:text-white transition-colors">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 group-hover:text-white/60">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-base font-bold leading-snug text-[#0E1015] group-hover:text-white transition-colors">
                      {cap.title}
                    </h3>

                    {cap.stat && (
                      <div className="mt-3 rounded-sm border-l-2 border-[#0B1CFF] bg-blue-50/70 px-3 py-2 text-[11px] font-semibold text-[#0E1015] group-hover:border-white group-hover:bg-white/15 group-hover:text-white transition-colors">
                        {cap.stat}
                      </div>
                    )}

                    <p className="mt-3 text-xs leading-relaxed text-slate-600 group-hover:text-white/85 transition-colors">
                      {cap.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Interactive Industry Solutions Tabs with Photo */}
        <div className="mt-16 sm:mt-20 rounded-sm border border-slate-200 bg-[#0E1015] text-white p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7AA2FF]">
                Industry Verticals
              </span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold">
                Tailored Outcomes Across Every Sector
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {INDUSTRY_TABS.map((tab, idx) => (
                <button
                  key={tab.name}
                  onClick={() => setSelectedIndustry(idx)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    selectedIndustry === idx
                      ? 'bg-[#0B1CFF] text-white shadow-md shadow-[#0B1CFF]/30'
                      : 'bg-white/10 text-white/75 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndustry.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left 5 Cols: Industry Photo */}
              <div className="lg:col-span-5 overflow-hidden rounded-sm border border-white/15">
                <img
                  src={currentIndustry.photo}
                  alt={currentIndustry.name}
                  className="aspect-[16/10] w-full object-cover grayscale contrast-110"
                />
              </div>

              {/* Right 7 Cols: Outcomes + CTA */}
              <div className="lg:col-span-7 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentIndustry.outcomes.map((outcome) => (
                    <div
                      key={outcome}
                      className="flex items-center gap-3 rounded-sm border border-white/10 bg-white/[0.03] px-4 py-3 text-xs sm:text-sm font-medium text-white/90"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#34F5E5] shrink-0" />
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
                  <p className="text-xs text-white/65 max-w-sm">
                    Explore tailored workflows for{' '}
                    <span className="text-white font-semibold">
                      {currentIndustry.name}
                    </span>{' '}
                    teams.
                  </p>
                  <button
                    onClick={() => onBookDemo(currentIndustry.name)}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#0E1015] hover:bg-blue-50 transition-colors cursor-pointer"
                  >
                    <span>{currentIndustry.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 4 Illustrated Industry Portal Articles */}
        <div className="mt-16">
          <div className="mb-8">
            <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#0B1CFF]">
              Recommended Reading
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0E1015]">
              Industry Insights &amp; Outcomes
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INDUSTRY_ARTICLES.map((article) => (
              <div
                key={article.title}
                onClick={() => onBookDemo(article.tag)}
                className="group flex flex-col justify-between rounded-sm border border-slate-200 bg-white overflow-hidden hover:border-[#0B1CFF] transition-colors cursor-pointer"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={article.photo}
                      alt={article.tag}
                      className="h-full w-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#0B1CFF]">
                      {article.tag}
                    </span>
                    <h3 className="mt-2 font-display text-sm font-bold leading-snug text-[#0E1015] group-hover:text-[#0B1CFF] transition-colors">
                      {article.title}
                    </h3>
                  </div>
                </div>
                <div className="px-5 pb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E1015] group-hover:text-[#0B1CFF]">
                  <span>Read More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
