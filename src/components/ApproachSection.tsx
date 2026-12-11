import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

export const ApproachSection: React.FC = () => {
  return (
    <section id="approach-section" className="bg-white">
      {/* Top Split Editorial Header (Matches 00:04 in video) */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Headline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <h2 className="font-display text-3xl sm:text-[42px] font-bold tracking-[-0.025em] leading-[1.12] text-[#0E1015]">
              Our approach
              <br />
              to account growth
            </h2>
          </motion.div>

          {/* Right Label + Two-Column Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-6">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                <span className="inline-flex items-center gap-1 text-[#0E1015]">
                  <Plus className="w-3 h-3" />
                  <Plus className="w-3 h-3" />
                </span>
                <span>Client Services</span>
              </div>
              <Plus className="w-3.5 h-3.5 text-slate-400" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-[13.5px] sm:text-sm leading-relaxed text-slate-600">
              <p>
                Account retention is what we do best. With Sciqus AMS, teams align around every customer milestone—identifying renewal risks early and turning everyday interactions into long-term growth.
              </p>
              <p>
                Our deep qualification workflows—spanning Business, Technical, and Financial readiness—combined with live ticketing insights ensure your account teams act with clarity and speed.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Bleed Grayscale Team Photo (Matches 00:05-00:06 in video) */}
      <div className="relative h-[260px] sm:h-[380px] lg:h-[440px] w-full overflow-hidden bg-slate-900">
        <motion.img
          initial={{ scale: 1.06 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1800&q=80"
          alt="Account management team collaborating"
          className="h-full w-full object-cover grayscale contrast-110 brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1015] via-transparent to-transparent opacity-60" />
      </div>

      {/* Dark Statement Band (Matches 00:07-00:08 in video) */}
      <div className="relative bg-[#0E1015] py-16 sm:py-24 text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="max-w-3xl font-display text-2xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.22] tracking-[-0.02em] text-white"
          >
            With AI-powered insights and team alignment, we help businesses gain{' '}
            <span className="text-[#2E5BFF]">
              an edge over their competitors
            </span>{' '}
            in customer retention.
          </motion.p>

          <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-6">
            <div className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">
              <span>01 // RETENTION</span>
              <span>02 // EXPANSION</span>
              <span className="hidden sm:inline">03 // REFERRAL</span>
            </div>

            {/* Subtle Geometric Wireframe Cube Icon */}
            <svg
              viewBox="0 0 36 36"
              className="w-8 h-8 text-white/35"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            >
              <path d="M18 4L30 11v14L18 32 6 25V11L18 4Z" />
              <path d="M18 4v14m0 0l12-7m-12 7L6 11" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
