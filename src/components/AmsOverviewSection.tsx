import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, ShieldCheck, Lightbulb, Share2 } from 'lucide-react';

interface AmsOverviewSectionProps {
  onWatchVideo: () => void;
  onBookDemo: () => void;
}

const VALUE_PILLARS = [
  {
    title: 'Retain & Ensure Business Continuation',
    desc: 'Monitor renewal health and proactively protect recurring revenue.',
    icon: ShieldCheck,
  },
  {
    title: 'Identify New Opportunities',
    desc: 'Uncover tailored upsell and cross-sell signals inside key accounts.',
    icon: Lightbulb,
  },
  {
    title: 'Generate Referral Business',
    desc: 'Turn satisfied enterprise champions into predictable referral pipelines.',
    icon: Share2,
  },
];

export const AmsOverviewSection: React.FC<AmsOverviewSectionProps> = ({
  onWatchVideo,
  onBookDemo,
}) => {
  return (
    <section id="ams-overview" className="bg-white py-16 sm:py-24 border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cleanly Aligned 12-Column Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 5 Columns */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-baseline gap-1.5 mb-3">
              <span className="font-display text-2xl font-extrabold tracking-tight text-[#0E1015]">
                SCIQUS
              </span>
              <span className="font-display text-2xl font-medium text-[#0B1CFF]">
                ams
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-[30px] font-bold uppercase leading-[1.2] tracking-tight text-[#0E1015]">
              AI-Powered Account Management Solution
            </h2>

            <p className="mt-4 text-sm sm:text-[15.5px] leading-relaxed text-slate-600">
              Manage, Retain and Grow your existing customers with easy team alignment and clear vision, direction of each action to be taken towards customer growth.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onWatchVideo}
                className="inline-flex items-center gap-2 rounded-full bg-[#0E1015] px-5 py-2.5 text-xs sm:text-[13px] font-semibold text-white hover:bg-[#0B1CFF] transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                Watch Video
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onBookDemo}
                className="inline-flex items-center gap-2 rounded-full bg-[#0B1CFF] px-5 py-2.5 text-xs sm:text-[13px] font-semibold text-white shadow-md shadow-[#0B1CFF]/20 hover:bg-[#192BFF] transition-colors cursor-pointer"
              >
                Book A Demo
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </motion.div>

          {/* Right 7 Columns: Clean Modern AMS Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="clip-corner-tr rounded-sm border border-slate-200 bg-white p-4 sm:p-6 shadow-[0_24px_60px_-20px_rgba(11,28,255,0.14)]">
              {/* Top App Chrome */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="font-display text-xs font-extrabold text-[#0E1015]">
                    SCIQUS
                  </span>
                  <span className="font-display text-xs font-medium text-[#0B1CFF]">
                    ams
                  </span>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                  Executive Account Workspace
                </span>
              </div>

              {/* 4 KPI Tiles */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                <div className="rounded-sm bg-[#0B1CFF] p-3 text-white">
                  <div className="text-[10px] uppercase tracking-wider opacity-75">
                    My Accounts
                  </div>
                  <div className="mt-1 font-display text-xl font-bold">80</div>
                  <div className="text-[10px] opacity-80">ARR $4.2M</div>
                </div>
                <div className="rounded-sm bg-[#0E1015] p-3 text-white">
                  <div className="text-[10px] uppercase tracking-wider opacity-70">
                    Renewals
                  </div>
                  <div className="mt-1 font-display text-xl font-bold">15</div>
                  <div className="text-[10px] text-[#7AA2FF]">Due 30 Days</div>
                </div>
                <div className="rounded-sm border border-slate-200 bg-slate-50 p-3 text-[#0E1015]">
                  <div className="text-[10px] uppercase tracking-wider text-slate-500">
                    Opportunities
                  </div>
                  <div className="mt-1 font-display text-xl font-bold">14</div>
                  <div className="text-[10px] text-[#0B1CFF] font-medium">+28% Pipeline</div>
                </div>
                <div className="rounded-sm border border-slate-200 bg-slate-50 p-3 text-[#0E1015]">
                  <div className="text-[10px] uppercase tracking-wider text-slate-500">
                    Activities
                  </div>
                  <div className="mt-1 font-display text-xl font-bold">41</div>
                  <div className="text-[10px] text-emerald-600 font-medium">On Track</div>
                </div>
              </div>

              {/* Bottom Table + Mini Health Bars */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-7 rounded-sm border border-slate-100 bg-slate-50/70 p-3.5">
                  <div className="text-[11px] font-semibold text-[#0E1015] mb-2.5">
                    Upcoming Renewals
                  </div>
                  <div className="space-y-2 text-[11px]">
                    <div className="flex items-center justify-between py-1 border-b border-slate-200/70">
                      <span className="font-medium text-slate-700">Apex Manufacturing</span>
                      <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-[#0B1CFF]">
                        96% Health
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-slate-200/70">
                      <span className="font-medium text-slate-700">Vertex IT Solutions</span>
                      <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                        Upsell Ready
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="font-medium text-slate-700">Nova Retail Group</span>
                      <span className="rounded bg-slate-200/70 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                        Review Due
                      </span>
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-5 rounded-sm border border-slate-100 bg-slate-50/70 p-3.5 flex flex-col justify-between">
                  <div className="text-[11px] font-semibold text-[#0E1015]">
                    Account Growth Velocity
                  </div>
                  <div className="flex items-end justify-between gap-2 h-20 pt-3">
                    {[42, 68, 55, 84, 72, 95].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-xs bg-[#0B1CFF]/85"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3-Column Value Pillars */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 border-t border-l border-slate-200">
          {VALUE_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="border-r border-b border-slate-200 p-6 sm:p-7 hover:bg-slate-50/70 transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1CFF]/10 text-[#0B1CFF] mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold text-[#0E1015] leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs sm:text-[13px] text-slate-500 leading-relaxed">
                  {pillar.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
