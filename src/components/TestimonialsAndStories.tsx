import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';

interface TestimonialsAndStoriesProps {
  onExploreCase: (topic: string) => void;
}

const TESTIMONIALS = [
  {
    quote:
      'Sciqus AMS is one of the most impactful platforms we have adopted for enterprise account management. Our teams spot renewal risks weeks earlier and turn support interactions into expansion opportunities.',
    author: 'VP of Customer Success',
    company: 'Global Manufacturing Enterprise',
    badge: 'MANUFACTURING',
  },
  {
    quote:
      'Having Opportunity Qualification and Ticketing Insights in one unified workspace eliminated spreadsheets across our account managers. Our upsell conversion jumped 24% in the first two quarters.',
    author: 'Director of Key Accounts',
    company: 'Enterprise IT / ITES Solutions',
    badge: 'IT / ITES',
  },
  {
    quote:
      'The Self-Service and Vendor Portals transformed how our retail partners collaborate with us. Ticket resolution times dropped by 60% while customer satisfaction reached an all-time high.',
    author: 'Head of Partner Operations',
    company: 'Omnichannel Retail Group',
    badge: 'RETAIL',
  },
];

const STORIES = [
  {
    title: 'Re-Imagine Opportunities & Proposal Cycle',
    summary:
      'Subtly boost revenue by identifying upselling and cross-selling opportunities tailored to customer preferences with Business, Technical, and Financial qualification.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    meta: [
      { label: 'Qualification', value: 'Business • Technical • Financial' },
      { label: 'Proposal Cycle', value: 'Generated → Business Approval' },
      { label: 'Measured Impact', value: '+24% Incremental Expansion Revenue' },
    ],
  },
  {
    title: 'Ticketing Insights & Live Support',
    summary:
      'Enhance support by providing immediate access to live chat with support agents, complete with ticket history and purchase details for faster resolution.',
    image:
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80',
    meta: [
      { label: 'Workflow', value: 'New Ticket → Smart Assignment' },
      { label: 'Context', value: 'Ticket History & Purchase Details' },
      { label: 'Measured Impact', value: '60% Faster Issue Resolution' },
    ],
  },
];

export const TestimonialsAndStories: React.FC<TestimonialsAndStoriesProps> = ({
  onExploreCase,
}) => {
  const [tIdx, setTIdx] = useState(0);
  const [sIdx, setSIdx] = useState(0);

  const testimonial = TESTIMONIALS[tIdx];
  const story = STORIES[sIdx];

  return (
    <>
      {/* Testimonials Section (Matches 00:13-00:15 in video) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Intro + Dots */}
            <div className="lg:col-span-4 flex flex-col justify-between h-full">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1015]">
                  Testimonials
                </h2>
                <p className="mt-4 text-xs sm:text-[13.5px] leading-relaxed text-slate-500 max-w-xs">
                  In a landscape dominated by disconnected tools, Sciqus AMS keeps account teams aligned around real customer relationships.
                </p>
              </div>

              <div className="mt-8 lg:mt-16 flex items-center gap-2">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.badge}
                    onClick={() => setTIdx(idx)}
                    aria-label={`Testimonial ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      tIdx === idx ? 'w-6 bg-[#0E1015]' : 'w-1.5 bg-slate-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right Quote Card */}
            <div className="lg:col-span-8">
              <div className="flex items-start gap-4 sm:gap-6">
                <span className="font-display text-5xl sm:text-6xl font-bold leading-none text-[#0E1015] select-none">
                  “
                </span>

                <div className="flex-1 min-h-[180px] sm:min-h-[160px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={tIdx}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.35 }}
                    >
                      <p className="font-display text-xl sm:text-2xl lg:text-[26px] font-medium leading-[1.38] text-[#0E1015]">
                        {testimonial.quote}
                      </p>

                      <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <span className="rounded bg-slate-100 px-2.5 py-1 text-[11px] font-bold tracking-wider text-[#0E1015]">
                            {testimonial.badge}
                          </span>
                          <div>
                            <div className="text-xs font-bold text-[#0E1015]">
                              {testimonial.author}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {testimonial.company}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              setTIdx(
                                (prev) =>
                                  (prev - 1 + TESTIMONIALS.length) %
                                  TESTIMONIALS.length
                              )
                            }
                            aria-label="Previous testimonial"
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-700 hover:border-[#0B1CFF] hover:text-[#0B1CFF] transition-colors cursor-pointer"
                          >
                            <ArrowLeft className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              setTIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                            }
                            aria-label="Next testimonial"
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-700 hover:border-[#0B1CFF] hover:text-[#0B1CFF] transition-colors cursor-pointer"
                          >
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Success Stories / Core Capabilities Carousel (Matches 00:16-00:17 in video) */}
      <section className="bg-[#0B0D12] py-16 sm:py-24 text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Crosshair Bar */}
          <div className="flex items-center justify-between mb-10 sm:mb-14 text-white/40">
            <div className="flex items-center gap-2">
              <Plus className="w-3.5 h-3.5" />
              <Plus className="w-3.5 h-3.5" />
            </div>
            <Plus className="w-3.5 h-3.5" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column */}
            <div className="lg:col-span-4 flex flex-col justify-between h-full">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  Core Workflows
                </h2>
                <p className="mt-4 text-xs sm:text-[13.5px] leading-relaxed text-white/65 max-w-xs">
                  At Sciqus AMS, we specialize in aligning account teams around qualification, proposals, and real-time support insights.
                </p>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onExploreCase(story.title)}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#0E1015] hover:bg-blue-50 transition-colors cursor-pointer"
                >
                  <span>Book workflow demo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
              </div>

              <div className="mt-10 flex items-center gap-2">
                {STORIES.map((s, idx) => (
                  <button
                    key={s.title}
                    onClick={() => setSIdx(idx)}
                    aria-label={`Workflow slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      sIdx === idx ? 'w-6 bg-white' : 'w-2 bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right Interactive Case Slide */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={sIdx}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  {/* Visual Banner */}
                  <div className="relative h-48 sm:h-64 w-full overflow-hidden rounded-sm bg-slate-900 mb-6">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="h-full w-full object-cover grayscale contrast-125 brightness-75"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-transparent to-transparent opacity-70" />
                  </div>

                  {/* Title + Copy */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start mb-6">
                    <h3 className="md:col-span-5 font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                      {story.title}
                    </h3>
                    <p className="md:col-span-7 text-xs sm:text-[13.5px] leading-relaxed text-white/70">
                      {story.summary}
                    </p>
                  </div>

                  {/* Metadata Rows */}
                  <div className="border-t border-white/15 divide-y divide-white/10">
                    {story.meta.map((row) => (
                      <div
                        key={row.label}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3 text-xs"
                      >
                        <span className="text-white/50 font-medium">
                          {row.label}
                        </span>
                        <span className="text-white font-medium">{row.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Controls */}
                  <div className="mt-6 flex items-center justify-between">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onExploreCase(story.title)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0B1CFF] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#192BFF] transition-colors cursor-pointer"
                    >
                      <span>Explore workflow</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </motion.button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          setSIdx(
                            (prev) => (prev - 1 + STORIES.length) % STORIES.length
                          )
                        }
                        aria-label="Previous workflow"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white hover:border-white transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setSIdx((prev) => (prev + 1) % STORIES.length)}
                        aria-label="Next workflow"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white hover:border-white transition-colors cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
