import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bell, Check, ChevronDown, ChevronRight, MousePointer } from 'lucide-react';

interface WorkflowShowcaseSectionProps {
  onKnowMore: (topic: string) => void;
}

const ASSIGNEES = [
  { id: 0, name: 'Sarah Jenkins — Tier 2 Support' },
  { id: 1, name: 'Marcus Chen — Account Lead' },
  { id: 2, name: 'Priya Nair — Solutions Eng.' },
  { id: 3, name: 'David Ross — Renewal Desk' },
];

export const WorkflowShowcaseSection: React.FC<WorkflowShowcaseSectionProps> = ({
  onKnowMore,
}) => {
  const [qualification, setQualification] = useState({
    Business: true,
    Technical: false,
    Financial: true,
  });

  const [proposal, setProposal] = useState({
    Generated: true,
    'Business Approval': true,
  });

  const [selectedAssignee, setSelectedAssignee] = useState(1);
  const [activeRef, setActiveRef] = useState<'history' | 'purchase' | null>(null);

  return (
    <section className="bg-[#F8F9FC] py-16 sm:py-24 border-b border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-28">
        {/* Block 1: Re-Imagine The Opportunities In Your Accounts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#0B1CFF]">
              Revenue Expansion
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-[36px] font-bold leading-[1.16] tracking-tight text-[#0E1015]">
              Re-Imagine The <span className="text-[#0B1CFF]">Opportunities</span> In Your Accounts
            </h2>
            <p className="mt-4 text-sm sm:text-[15.5px] leading-relaxed text-slate-600">
              Subtly boost revenue by identifying upselling and cross-selling opportunities tailored to customer preferences. Through personalized recommendations and timely offers, customers discover products that complement their purchases.
            </p>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onKnowMore('Opportunity Qualification')}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#0E1015] px-6 py-2.5 text-xs sm:text-[13px] font-semibold text-white hover:bg-[#0B1CFF] transition-colors cursor-pointer"
            >
              <span>Know More</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </motion.div>

          {/* Interactive Qualification -> Proposal Cycle Diagram */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex justify-center"
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 w-full max-w-[580px] justify-center">
              {/* Card 1 */}
              <div className="w-full max-w-[240px] rounded-sm border border-slate-200 bg-white shadow-lg overflow-hidden sm:mt-6">
                <div className="bg-[#0E1015] px-4 py-2.5 text-center">
                  <span className="text-xs font-semibold text-white tracking-wide">
                    Opportunity Qualification
                  </span>
                </div>
                <div className="p-5 space-y-3.5">
                  {(Object.keys(qualification) as Array<keyof typeof qualification>).map(
                    (key) => {
                      const checked = qualification[key];
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() =>
                            setQualification((p) => ({ ...p, [key]: !p[key] }))
                          }
                          className="flex w-full items-center gap-3 text-left cursor-pointer group"
                        >
                          <span
                            className={`flex h-4.5 w-4.5 items-center justify-center rounded-[3px] border transition-colors ${
                              checked
                                ? 'border-[#0B1CFF] bg-[#0B1CFF] text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3 stroke-[3]" />}
                          </span>
                          <span className="text-[13px] font-semibold text-[#0E1015] group-hover:text-[#0B1CFF]">
                            {key}
                          </span>
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              {/* Connector Arrow */}
              <div className="hidden sm:flex items-center pt-12 text-[#0B1CFF]">
                <ArrowRight className="w-6 h-6" />
              </div>

              {/* Card 2 */}
              <div className="w-full max-w-[255px] rounded-sm border border-slate-200 bg-white shadow-xl overflow-hidden">
                <div className="bg-[#0B1CFF] px-4 py-3 text-center">
                  <span className="text-[13.5px] font-semibold text-white tracking-wide">
                    Proposal Cycle
                  </span>
                </div>
                <div className="p-6 space-y-4 min-h-[170px]">
                  {(Object.keys(proposal) as Array<keyof typeof proposal>).map(
                    (key) => {
                      const checked = proposal[key];
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() =>
                            setProposal((p) => ({ ...p, [key]: !p[key] }))
                          }
                          className="flex w-full items-center gap-3 text-left cursor-pointer group"
                        >
                          <span
                            className={`flex h-4.5 w-4.5 items-center justify-center rounded-[3px] border transition-colors ${
                              checked
                                ? 'border-[#0B1CFF] bg-[#0B1CFF] text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3 stroke-[3]" />}
                          </span>
                          <span className="text-[13px] font-semibold text-[#0E1015] group-hover:text-[#0B1CFF]">
                            {key}
                          </span>
                        </button>
                      );
                    }
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Block 2: Ticketing Insights — Understand Your Customer Well */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Interactive Ticketing UI Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 order-2 lg:order-1 flex justify-center"
          >
            <div className="w-full max-w-[490px] rounded-sm border border-slate-200 bg-white p-5 sm:p-7 shadow-xl">
              <div className="flex items-center gap-3 mb-5">
                <motion.div
                  animate={{ rotate: [0, -10, 10, -5, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1CFF]/10 text-[#0B1CFF]"
                >
                  <Bell className="w-4 h-4" />
                </motion.div>

                <div className="inline-flex items-center gap-2 rounded-full bg-[#0B1CFF] px-4 py-1.5 text-xs font-semibold text-white">
                  <span>New Ticket Received</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                <div className="sm:col-span-7 rounded-sm border border-slate-200 overflow-hidden">
                  <div className="flex items-center justify-between bg-[#0E1015] px-4 py-2.5 text-white">
                    <span className="text-xs font-semibold">Assign Ticket</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-80" />
                  </div>
                  <div className="p-2.5 space-y-2">
                    {ASSIGNEES.map((a) => {
                      const active = selectedAssignee === a.id;
                      return (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => setSelectedAssignee(a.id)}
                          className={`relative flex w-full items-center gap-2.5 rounded-sm px-2.5 py-2 text-left text-[11px] font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0B1CFF] text-white'
                              : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <span className="truncate">{a.name}</span>
                          {active && (
                            <MousePointer className="w-3.5 h-3.5 ml-auto shrink-0 fill-white" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="sm:col-span-5 flex flex-col gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveRef(activeRef === 'history' ? null : 'history')
                    }
                    className={`rounded-full border px-3.5 py-2 text-[11px] font-semibold transition-colors cursor-pointer ${
                      activeRef === 'history'
                        ? 'border-[#0B1CFF] bg-[#0B1CFF] text-white'
                        : 'border-slate-300 bg-slate-100 text-[#0E1015] hover:border-[#0B1CFF]'
                    }`}
                  >
                    Refer Ticket History
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveRef(activeRef === 'purchase' ? null : 'purchase')
                    }
                    className={`rounded-full border px-3.5 py-2 text-[11px] font-semibold transition-colors cursor-pointer ${
                      activeRef === 'purchase'
                        ? 'border-[#0B1CFF] bg-[#0B1CFF] text-white'
                        : 'border-slate-300 bg-slate-100 text-[#0E1015] hover:border-[#0B1CFF]'
                    }`}
                  >
                    Refer Purchase Details
                  </button>

                  {activeRef && (
                    <div className="rounded-sm border border-blue-100 bg-blue-50/70 p-2.5 text-[11px] text-slate-700">
                      {activeRef === 'history'
                        ? '3 prior tickets resolved • Avg CSAT 4.9/5'
                        : 'Enterprise Plan • Renewal in 42 days'}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 order-1 lg:order-2"
          >
            <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#0B1CFF]">
              Live Customer Support
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-[36px] font-bold leading-[1.16] tracking-tight text-[#0E1015]">
              <span className="text-[#0B1CFF]">Ticketing Insights</span> Understand Your Customer Well
            </h2>
            <p className="mt-4 text-sm sm:text-[15.5px] leading-relaxed text-slate-600">
              Enhance support by providing immediate access to live chat with support agents. This feature allows customers to resolve issues quickly and efficiently, ensuring a smooth and satisfying experience.
            </p>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onKnowMore('Ticketing Insights')}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#0E1015] px-6 py-2.5 text-xs sm:text-[13px] font-semibold text-white hover:bg-[#0B1CFF] transition-colors cursor-pointer"
            >
              <span>Know More</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
