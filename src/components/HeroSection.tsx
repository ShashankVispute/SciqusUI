import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Play, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onWatchVideo: () => void;
  onBookDemo: () => void;
}

const HERO_SLIDES = [
  {
    id: 'future',
    eyebrow: '01 / INNOVATION AT CORE',
    headline: 'The Future Of Account Management',
    subtitle: 'Customer Relationship Redefined',
    description:
      'Manage, retain, and grow your existing customers with AI-powered team alignment and clear visibility into every account action.',
    photo:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1600&q=85',
    photoAlt: 'Account executive smiling in modern workspace',
    type: 'photo' as const,
  },
  {
    id: 'ai',
    eyebrow: '02 / AI-POWERED SOLUTION',
    headline: 'The AI-Powered Account Management Solution',
    subtitle: 'Strengthen Your Account Management With AI',
    description:
      'Harness predictive account health signals, automated renewal tracking, and intelligent next-best-action insights.',
    photo:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=85',
    photoAlt: 'AI-powered digital circuit visualization',
    type: 'ai' as const,
  },
  {
    id: 'retention',
    eyebrow: '03 / SMART RETENTION',
    headline: 'Empower Your Business With Smart Customer Retention',
    subtitle: 'Account Engagement Redefined',
    description:
      'Keep every stakeholder aligned around customer milestones, proactive risk detection, and effortless team collaboration.',
    photo:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=85',
    photoAlt: 'Collaborative team smiling together',
    type: 'photo' as const,
  },
  {
    id: 'revenue',
    eyebrow: '04 / EASE OF UPSELLING',
    headline: 'Turning Your Key Accounts Into Revenue Streams',
    subtitle: 'Ease Of Upselling',
    description:
      'Identify cross-sell and upsell opportunities early with structured Business, Technical, and Financial qualification.',
    photo:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=85',
    photoAlt: 'Two business leaders reviewing account growth strategy',
    type: 'photo' as const,
  },
];

const HERO_PILLARS = [
  'RETAIN & GROW',
  'OPPORTUNITY SCORING',
  'TICKETING INSIGHTS',
  'REFERRAL ENGINE',
  'SELF-SERVICE PORTALS',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onWatchVideo,
  onBookDemo,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[slideIdx];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative min-h-[88vh] flex flex-col justify-between overflow-hidden bg-[#05096B] pt-20 sm:pt-24 text-white"
    >
      {/* Background: Blended Photo + Electric-Blue Silk Gradient */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id + '-bg'}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.35, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <img
              src={current.photo}
              alt={current.photoAlt}
              className="h-full w-full object-cover object-center grayscale contrast-125 mix-blend-luminosity"
            />
          </motion.div>
        </AnimatePresence>

        <div className="animate-hero-drift absolute -inset-16 bg-[radial-gradient(ellipse_at_72%_40%,rgba(36,59,255,0.68)_0%,rgba(11,28,255,0.86)_44%,rgba(5,9,107,0.96)_80%,rgba(3,5,56,0.99)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#04075C]/95 via-[#070E9E]/75 to-transparent" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 my-auto py-10 sm:py-14">
        {/* Top Micro-labels Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70 mb-8 sm:mb-10">
          <span>{current.eyebrow}</span>
          <span className="hidden sm:inline">{current.subtitle}</span>
          <span>SCIQUS AMS PLATFORM</span>
        </div>

        {/* Cleanly Aligned 12-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left 7 Columns: Headline + Subtitle + Copy + CTAs */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id + '-text'}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.025em] leading-[1.08] text-white">
                  {current.headline}
                </h1>

                <p className="mt-4 font-display text-lg sm:text-xl font-semibold text-[#8FB0FF]">
                  {current.subtitle}
                </p>

                <p className="mt-4 max-w-xl text-sm sm:text-[15.5px] leading-relaxed text-white/85">
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onWatchVideo}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs sm:text-[13.5px] font-semibold text-[#0E1015] shadow-lg hover:bg-blue-50 transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-[#0B1CFF] text-[#0B1CFF]" />
                Watch Video
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, backgroundColor: 'rgba(255,255,255,0.12)' }}
                whileTap={{ scale: 0.97 }}
                onClick={onBookDemo}
                className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-transparent px-6 py-3 text-xs sm:text-[13.5px] font-semibold text-white transition-colors cursor-pointer"
              >
                Book A Demo
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </div>

          {/* Right 5 Columns: Aligned Visual Card */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id + '-card'}
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -8 }}
                transition={{ duration: 0.45 }}
                className="clip-corner-tr relative overflow-hidden border border-white/20 bg-[#0A1070]/60 backdrop-blur-md shadow-2xl"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  {current.type === 'ai' ? (
                    <div className="relative h-full w-full bg-gradient-to-br from-[#160838] via-[#0B104E] to-[#050930] flex items-center justify-center">
                      <img
                        src={current.photo}
                        alt={current.photoAlt}
                        className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-luminosity"
                      />
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                        className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full border border-[#34F5E5]/35 flex items-center justify-center"
                      >
                        <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full border-2 border-dashed border-[#34F5E5]/50" />
                      </motion.div>
                      <div className="absolute flex h-24 w-24 items-center justify-center rounded-full bg-[#0B1CFF]/35 border border-[#34F5E5]/60 shadow-[0_0_50px_rgba(52,245,229,0.4)]">
                        <span className="font-display text-4xl font-extrabold text-[#34F5E5]">
                          AI
                        </span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <img
                        src={current.photo}
                        alt={current.photoAlt}
                        className="h-full w-full object-cover object-top contrast-105 brightness-95"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05096B]/75 via-transparent to-transparent" />
                    </>
                  )}
                </div>

                <div className="flex items-center justify-between px-4 py-3 border-t border-white/10 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/85">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-[#34F5E5]" />
                    {current.subtitle}
                  </span>
                  <span className="text-white/60">
                    0{slideIdx + 1} / 0{HERO_SLIDES.length}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Aligned Slide Controls Row */}
        <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-5">
          <div className="flex items-center gap-2.5">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setSlideIdx(idx)}
                aria-label={`Hero slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  slideIdx === idx ? 'w-10 bg-white' : 'w-3 bg-white/35 hover:bg-white/65'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                setSlideIdx(
                  (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                )
              }
              aria-label="Previous slide"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white hover:border-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Next slide"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white hover:border-white transition-colors cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom 5-Column Pillar Strip */}
      <div className="relative z-10 border-t border-white/15 bg-black/15 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 text-center">
            {HERO_PILLARS.map((pillar, idx) => (
              <div
                key={pillar}
                className={`text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] text-white/80 ${
                  idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                {pillar}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
