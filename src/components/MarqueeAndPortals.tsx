import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { BendingImage } from './BendingReveal';

interface MarqueeAndPortalsProps {
  onBookDemo: (topic?: string) => void;
  onWatchVideo: () => void;
}

const ROW_1 = [
  { title: 'Self-Service Portal', sub: '24/7 Customer Account Access' },
  { title: 'Sciqus Employee Portal', sub: 'Internal Team Alignment' },
  { title: 'Sciqus Vendor Portal', sub: 'Supplier SLA Collaboration' },
  { title: 'Opportunity Qualification', sub: 'Business • Technical • Financial' },
];

const ROW_2 = [
  { title: 'Ticketing Insights', sub: 'Live Agent Chat & History' },
  { title: 'Renewal Automation', sub: 'Proactive Retention Alerts' },
  { title: 'Referral Generation', sub: 'Turn Advocates Into Growth' },
  { title: 'AI Account Scoring', sub: 'Predictive Health Signals' },
];

const PORTALS = [
  {
    title: 'Self-Service Portal',
    posted: 'Customer Experience',
    category: 'B2B Account Portal',
    deployment: 'Cloud / SaaS',
    access: '24/7 Customer Access',
  },
  {
    title: 'Sciqus Employee Portal',
    posted: 'Team Alignment',
    category: 'Internal Workspace',
    deployment: 'Role-Based SSO',
    access: 'Account & Support Teams',
  },
  {
    title: 'Sciqus Vendor Portal',
    posted: 'Partner Network',
    category: 'Supplier Collaboration',
    deployment: 'Cloud / Hybrid',
    access: 'Vendor & Procurement',
  },
  {
    title: 'Why Self-Service Portals?',
    posted: 'Product Walkthrough',
    category: 'Executive Overview',
    deployment: '3-Min Video Tour',
    access: 'Watch Now',
    isVideo: true,
  },
];

export const MarqueeAndPortals: React.FC<MarqueeAndPortalsProps> = ({
  onBookDemo,
  onWatchVideo,
}) => {
  const [portalPage, setPortalPage] = useState(0);
  const visiblePortals = portalPage === 0 ? PORTALS.slice(0, 2) : PORTALS.slice(2, 4);

  return (
    <>
      {/* Dual-Row Marquee Section (Matches 00:18-00:20 in video) */}
      <section className="bg-white py-14 sm:py-20 overflow-hidden border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8">
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            <Plus className="w-3 h-3 text-[#0E1015]" />
            <span>Sciqus Ecosystem</span>
          </div>
        </div>

        <div className="marquee-group space-y-6">
          {/* Row 1 */}
          <div className="overflow-hidden">
            <div className="animate-marquee-left gap-10 sm:gap-16 items-baseline">
              {[...ROW_1, ...ROW_1].map((item, i) => (
                <div key={`r1-${i}`} className="flex items-baseline gap-6 sm:gap-10 shrink-0">
                  <span className="text-slate-300 text-2xl">—</span>
                  <div>
                    <div className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#0E1015]">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {item.sub}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 */}
          <div className="overflow-hidden">
            <div className="animate-marquee-right gap-10 sm:gap-16 items-baseline">
              {[...ROW_2, ...ROW_2].map((item, i) => (
                <div key={`r2-${i}`} className="flex items-baseline gap-6 sm:gap-10 shrink-0">
                  <span className="text-slate-300 text-2xl">—</span>
                  <div>
                    <div className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#0E1015]">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {item.sub}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dark Gradient "Latest Portals" Cards (Matches 00:21-00:23 in video) */}
      <section
        id="portals-section"
        className="relative bg-[#0E1015] py-16 sm:py-24 text-white overflow-hidden"
      >
        {/* Top-Right Electric Blue Glow */}
        <div className="pointer-events-none absolute -top-24 right-0 h-[360px] w-[520px] rounded-full bg-[#0B1CFF]/45 blur-[130px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                Other Products & Portals
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-white/65 max-w-md">
                Extend Sciqus AMS across your customers, employees, and vendors with unified self-service portals.
              </p>
              <button
                onClick={() => onBookDemo('Self-Service Portals')}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#0E1015] hover:bg-blue-50 transition-colors cursor-pointer"
              >
                <span>Explore all portals</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setPortalPage((p) => (p === 0 ? 1 : 0))}
                aria-label="Previous portals"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white hover:border-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPortalPage((p) => (p === 0 ? 1 : 0))}
                aria-label="Next portals"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white hover:border-white transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {visiblePortals.map((portal) => (
              <motion.div
                key={portal.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() =>
                  portal.isVideo ? onWatchVideo() : onBookDemo(portal.title)
                }
                className="group rounded-sm border border-white/10 bg-[#151821]/90 p-6 sm:p-7 hover:border-[#0B1CFF] hover:bg-[#191D2B] transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4 mb-8">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-white group-hover:text-[#7AA2FF] transition-colors">
                    {portal.title}
                  </h3>
                  <span className="text-[11px] text-white/45 shrink-0">
                    {portal.posted}
                  </span>
                </div>

                <div className="border-t border-white/10 divide-y divide-white/10 text-xs">
                  <div className="flex items-center justify-between py-2.5">
                    <span className="text-white/45">Category:</span>
                    <span className="text-white/90 font-medium">{portal.category}</span>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <span className="text-white/45">Deployment:</span>
                    <span className="text-white/90 font-medium">{portal.deployment}</span>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <span className="text-white/45">Access:</span>
                    <span className="text-[#7AA2FF] font-medium inline-flex items-center gap-1">
                      {portal.access} <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Light Editorial "Latest Insights" Section (Matches 00:24-00:26 in video) */}
      <section id="insights-section" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1015]">
                Latest market intel
              </h2>
            </div>
            <button
              onClick={() => onBookDemo('Market Insights')}
              className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full bg-[#0E1015] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0B1CFF] transition-colors cursor-pointer"
            >
              <span>Read more</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Large Featured Article */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              onClick={() => onBookDemo('AI-Powered Account Retention')}
              className="lg:col-span-7 group cursor-pointer"
            >
              <div className="overflow-hidden rounded-sm bg-slate-100 mb-4 aspect-[16/10]">
                <BendingImage
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
                  alt="Modern enterprise architecture"
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover grayscale group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                Account Intelligence
              </span>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0E1015] group-hover:text-[#0B1CFF] transition-colors">
                How AI transforms account retention & upsell qualification
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xl">
                Discover how B2B account teams combine Business, Technical, and Financial qualification with live ticketing insights to drive predictable expansion.
              </p>
            </motion.div>

            {/* Side Editorial Article */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              onClick={onWatchVideo}
              className="lg:col-span-5 group cursor-pointer"
            >
              <div className="overflow-hidden rounded-sm bg-slate-100 mb-4 aspect-[16/10]">
                <BendingImage
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80"
                  alt="Self-service portal workspace"
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover grayscale group-hover:scale-105 transition-transform duration-500"
                  delay={0.18}
                />
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                Self-Service Portals
              </span>
              <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#0E1015] group-hover:text-[#0B1CFF] transition-colors">
                Why your business needs Self-Service Portals
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed">
                Empower customers, employees, and vendors with 24/7 visibility into tickets, purchase history, and renewals.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};
