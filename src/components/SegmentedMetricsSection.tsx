import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';

interface SegmentedMetricsSectionProps {
  onLearnMore: () => void;
}

const METRICS = [
  {
    value: '45%',
    percent: 45,
    label: 'faster renewal cycle completion across key enterprise accounts',
  },
  {
    value: '24%',
    percent: 24,
    label: 'higher upsell & cross-sell conversion via AI qualification',
  },
  {
    value: '60%',
    percent: 60,
    label: 'reduction in ticket resolution time with live customer insights',
  },
  {
    value: '36%',
    percent: 36,
    label: 'increase in referral business generated from retained clients',
  },
];

const TOTAL_SEGMENTS = 28;

export const SegmentedMetricsSection: React.FC<SegmentedMetricsSectionProps> = ({
  onLearnMore,
}) => {
  return (
    <section
      id="metrics-section"
      className="relative bg-[#0B1CFF] py-16 sm:py-24 text-white overflow-hidden"
    >
      {/* Subtle radial depth */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.12),transparent_55%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Heading (Matches 00:09 in video) */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl font-display text-2xl sm:text-3xl lg:text-[34px] font-semibold leading-[1.28] tracking-tight text-white"
        >
          We value customer retention and understand its impact on recurring revenue. While supporting our clients in achieving their growth goals, we lead by example.
        </motion.h2>

        {/* 2x2 Segmented Progress Metrics Grid (Matches 00:09-00:10 in video) */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
          {METRICS.map((metric, idx) => {
            const filledCount = Math.round((metric.percent / 100) * TOTAL_SEGMENTS);

            return (
              <motion.div
                key={metric.value}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="space-y-4"
              >
                <div className="flex items-baseline gap-5">
                  <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
                    {metric.value}
                  </span>
                  <p className="text-xs sm:text-[13px] leading-snug text-white/85 max-w-[230px]">
                    {metric.label}
                  </p>
                </div>

                {/* Segmented Vertical-Tick Bar */}
                <div className="flex items-center gap-[3px] sm:gap-1" aria-hidden="true">
                  {Array.from({ length: TOTAL_SEGMENTS }).map((_, segIdx) => {
                    const isFilled = segIdx < filledCount;
                    return (
                      <motion.span
                        key={segIdx}
                        initial={{ scaleY: 0.4, opacity: 0.3 }}
                        whileInView={{ scaleY: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          duration: 0.25,
                          delay: idx * 0.08 + segIdx * 0.015,
                        }}
                        className={`h-6 sm:h-7 flex-1 rounded-[1px] ${
                          isFilled ? 'bg-white' : 'bg-white/25'
                        }`}
                      />
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Centered Statement + White Pill CTA (Matches 00:11-00:12 in video) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mt-16 sm:mt-20 pt-10 border-t border-white/20 max-w-xl mx-auto md:mx-0 md:ml-[28%]"
        >
          <Plus className="w-4 h-4 text-white/75 mb-4" />
          <p className="font-display text-lg sm:text-2xl font-semibold leading-snug text-white">
            Unify account health, upsell qualification, and live ticketing insights in one intelligent workspace.
          </p>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onLearnMore}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs sm:text-[13px] font-semibold text-[#0E1015] shadow-md hover:bg-blue-50 transition-colors cursor-pointer"
          >
            <span>Learn more</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
