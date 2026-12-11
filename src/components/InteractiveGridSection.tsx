import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Factory,
  Cpu,
  ShoppingBag,
  Scissors,
  Utensils,
  TrendingUp,
  MessageSquareText,
  Layers,
  ArrowRight,
  Plus,
} from 'lucide-react';

interface InteractiveGridSectionProps {
  onSelectTopic: (topic: string) => void;
}

const GRID_ITEMS = [
  {
    title: 'Manufacturing',
    subtitle: 'Plant accounts & OEM renewals',
    icon: Factory,
    photo:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=75',
  },
  {
    title: 'IT / ITES',
    subtitle: 'Enterprise SLAs & seat expansion',
    icon: Cpu,
    photo:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=75',
  },
  {
    title: 'Retail',
    subtitle: 'Omnichannel partner retention',
    icon: ShoppingBag,
    photo:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=75',
  },
  {
    title: 'Fashion',
    subtitle: 'Seasonal B2B buyer accounts',
    icon: Scissors,
    photo:
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=75',
  },
  {
    title: 'Food & Beverages',
    subtitle: 'Distributor reorders & cold-chain',
    icon: Utensils,
    photo:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=75',
  },
  {
    title: 'Opportunity Qualification',
    subtitle: 'Business, Technical & Financial',
    icon: TrendingUp,
    photo:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=75',
  },
  {
    title: 'Ticketing Insights',
    subtitle: 'Live agent chat & ticket history',
    icon: MessageSquareText,
    photo:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=75',
  },
  {
    title: 'Self-Service Portals',
    subtitle: 'Customer, Employee & Vendor',
    icon: Layers,
    photo:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=75',
  },
];

export const InteractiveGridSection: React.FC<InteractiveGridSectionProps> = ({
  onSelectTopic,
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(5);

  return (
    <section id="grid-section" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 4x2 Desktop / 2x4 Tablet / 1-Col Mobile Bordered Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200">
          {GRID_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeIndex === idx;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  setActiveIndex(idx);
                  onSelectTopic(item.title);
                }}
                className={`group relative flex min-h-[190px] sm:min-h-[215px] flex-col justify-between border-r border-b border-slate-200 p-6 cursor-pointer overflow-hidden transition-colors duration-300 ${
                  isActive ? 'text-white' : 'bg-white text-[#0E1015]'
                }`}
              >
                {/* Animated Electric Blue Hover/Active Fill + Subtle Industry Photo Blend */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0E20FF] via-[#0B1CFF] to-[#04086E] transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.photo}
                    alt={item.title}
                    className="h-full w-full object-cover grayscale opacity-20 mix-blend-luminosity"
                  />
                </div>

                {/* Clipped Top-Right Corner Notch Indicator */}
                <div
                  className={`pointer-events-none absolute top-0 right-0 h-4 w-4 bg-white transition-transform duration-300 origin-top-right ${
                    isActive ? 'scale-100' : 'scale-0 group-hover:scale-100'
                  }`}
                  style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
                />

                {/* Top Icon */}
                <div className="relative z-10 flex items-start justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-colors duration-300 ${
                      isActive
                        ? 'border-white/25 bg-white/10 text-white'
                        : 'border-slate-200 bg-slate-50 text-[#0B1CFF] group-hover:border-white/25 group-hover:bg-white/10 group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5 stroke-[1.75]" />
                  </div>
                </div>

                {/* Bottom Title + Arrow */}
                <div className="relative z-10 mt-8">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-[17px] font-semibold tracking-tight leading-snug">
                      {item.title}
                    </h3>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'opacity-100 translate-x-0'
                          : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                      }`}
                    />
                  </div>
                  <p
                    className={`mt-1 text-xs transition-colors duration-300 ${
                      isActive
                        ? 'text-white/80'
                        : 'text-slate-500 group-hover:text-white/80'
                    }`}
                  >
                    {item.subtitle}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Full-Width Action Bar */}
        <button
          onClick={() => onSelectTopic('All Solutions & Capabilities')}
          className="mt-4 flex w-full items-center justify-center gap-2 border border-slate-200 bg-white py-3.5 text-xs sm:text-[13px] font-medium text-slate-600 hover:border-[#0B1CFF] hover:text-[#0B1CFF] transition-colors cursor-pointer"
        >
          <span>Explore all Sciqus AMS solutions</span>
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>
    </section>
  );
};
