import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface BendingImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  delay?: number;
}

/**
 * Image wrapper that enters with a subtle 3D perspective bend/skew
 * and smoothly unbends into place as the section/page reveals.
 */
export const BendingImage: React.FC<BendingImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0.12,
}) => {
  return (
    <div
      className={`overflow-hidden ${className}`}
      style={{ perspective: 1100 }}
    >
      <motion.img
        src={src}
        alt={alt}
        initial={{
          opacity: 0,
          y: 44,
          scale: 1.12,
          rotateX: 11,
          skewY: 2.5,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          skewY: 0,
        }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.85,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`will-change-transform ${imgClassName}`}
      />
    </div>
  );
};

interface ChoreographedTextProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const ChoreographedText: React.FC<ChoreographedTextProps> = ({
  children,
  delay = 0.08,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface SlideUpCurtainProps {
  isTransitioning: boolean;
  label: string;
}

/**
 * Layered "slide up from underneath" sheet transition using the
 * #0E1015 (deep charcoal) + #FFFFFF (white) + #7AA2FF (electric blue) blend.
 * Previous page remains visible and recedes behind while the new sheet rises from below.
 */
export const SlideUpCurtain: React.FC<SlideUpCurtainProps> = ({
  isTransitioning,
  label,
}) => {
  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          key={label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 pointer-events-none flex items-end justify-center bg-[#04073E]/45 backdrop-blur-[2px]"
        >
          <motion.div
            initial={{
              y: '100%',
              scaleX: 0.86,
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
            }}
            animate={{
              y: '0%',
              scaleX: 1,
              borderTopLeftRadius: 0,
              borderTopRightRadius: 0,
            }}
            exit={{
              y: '-12%',
              opacity: 0,
            }}
            transition={{
              duration: 0.48,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative w-full h-full flex flex-col items-center justify-center bg-[#06097A] border-t border-[#7AA2FF]/40 shadow-[0_-24px_80px_rgba(11,28,255,0.35)] text-white overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,230,214,0.18),transparent_60%)]" />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, delay: 0.1 }}
              className="relative z-10 text-center px-6"
            >
              <span className="block text-[11px] font-semibold uppercase tracking-[0.24em] text-[#7AA2FF] mb-2">
                SCIQUS AMS
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                {label}
              </h2>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
