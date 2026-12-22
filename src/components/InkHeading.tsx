import React from 'react';
import { motion } from 'framer-motion';

interface InkHeadingProps {
  eyebrow: string;
  title: string;
  scriptWord?: string;
  className?: string;
}

/**
 * Editorial paper-and-ink heading matching the @ux_by_ayush reel.
 */
export const InkHeading: React.FC<InkHeadingProps> = ({
  eyebrow,
  title,
  scriptWord,
  className = '',
}) => {
  return (
    <div className={className}>
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-2.5 mb-2.5"
      >
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#1B254B] underline decoration-[#1B254B]/60 underline-offset-4">
          — {eyebrow}
        </span>
      </motion.div>

      <div className="relative inline-block">
        <motion.h2
          initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
          whileInView={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-[#11131A] leading-[1.14] tracking-tight"
        >
          {title}{' '}
          {scriptWord && (
            <span className="font-calligraphy text-[1.22em] text-[#1B254B] font-bold inline-block">
              {scriptWord}
            </span>
          )}
        </motion.h2>

        {/* Self-writing navy ink underline */}
        <svg
          viewBox="0 0 320 18"
          fill="none"
          preserveAspectRatio="none"
          className="w-44 sm:w-56 h-3 mt-1 overflow-visible"
          aria-hidden="true"
        >
          <motion.path
            d="M2 12 C 75 5, 175 14, 316 5"
            stroke="#1B254B"
            strokeWidth="2.2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.85 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      </div>
    </div>
  );
};
