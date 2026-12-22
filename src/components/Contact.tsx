import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Github, ArrowUpRight } from 'lucide-react';
import { LocationMapModal } from './LocationMapModal';
import { CinematicContact } from './CinematicContact';
import { InkHeading } from './InkHeading';

export const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      className="py-24 sm:py-32 bg-[#FAF8F4] text-[#11131A] relative border-t border-[#E5E2DA] overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Top Row: Heading + 3D Red Wax Seal Stamp (matching reel) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <InkHeading
              eyebrow="CONTACT"
              title="Let's make something people"
              scriptWord="want to use."
              className="mb-5"
            />
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-base sm:text-[17px] text-[#525866] leading-relaxed"
            >
              Whether you have a project idea, collaboration opportunity, internship opportunity, freelance work, or simply want to connect, drop me a message and I&apos;ll get back to you as soon as possible.
            </motion.p>

            {/* Reel-style Pill CTA */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 flex flex-wrap items-center gap-4"
            >
              <a
                href="mailto:souvikkundu7661@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#11131A] hover:bg-[#1B254B] text-white text-sm font-medium shadow-sm transition-all hover:scale-105"
              >
                <span>say hi to souvik</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/Souvik7661"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold uppercase tracking-wider text-[#525866] hover:text-[#1B254B] transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/souvik-kundu-7661"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold uppercase tracking-wider text-[#525866] hover:text-[#1B254B] transition-colors"
              >
                LinkedIn
              </a>
            </motion.div>
          </div>

          {/* 3D Red Wax Seal Stamp matching reel */}
          <motion.div
            initial={{ scale: 2.1, opacity: 0, rotate: -28 }}
            whileInView={{ scale: 1, opacity: 1, rotate: -8 }}
            whileHover={{ rotate: 4, scale: 1.06 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ type: 'spring', stiffness: 180, damping: 16, delay: 0.45 }}
            className="shrink-0 self-start md:self-center select-none"
            aria-label="Red wax seal stamp"
          >
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center drop-shadow-[0_14px_24px_rgba(127,29,29,0.38)]">
              <svg viewBox="0 0 120 120" className="w-full h-full">
                <defs>
                  <radialGradient id="redWaxGrad" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#EF4444" />
                    <stop offset="50%" stopColor="#B91C1C" />
                    <stop offset="100%" stopColor="#7F1D1D" />
                  </radialGradient>
                </defs>
                <path
                  d="M60 4 C74 3, 86 9, 96 18 C108 28, 116 42, 116 58 C117 75, 108 92, 95 103 C83 113, 68 117, 52 115 C34 114, 18 103, 10 87 C2 71, 4 50, 12 34 C21 17, 40 5, 60 4 Z"
                  fill="url(#redWaxGrad)"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="41"
                  fill="none"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="36"
                  fill="rgba(0,0,0,0.16)"
                  stroke="rgba(0,0,0,0.25)"
                  strokeWidth="1"
                />
              </svg>
              <span className="absolute font-calligraphy text-3xl sm:text-4xl font-bold text-white/95 drop-shadow">
                sk
              </span>
            </div>
          </motion.div>
        </div>

        {/* Contact Quick Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10"
        >
          <a
            href="tel:9831906881"
            className="p-5 rounded-2xl bg-white border border-[#E5E2DA] hover:border-[#1B254B]/45 transition-all flex items-center gap-4 group shadow-2xs"
          >
            <div className="p-3 rounded-xl bg-[#FAF8F4] text-[#1B254B] group-hover:bg-[#1B254B] group-hover:text-white transition-colors shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div className="overflow-hidden">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">PHONE</p>
              <p className="text-sm font-semibold text-[#11131A] mt-0.5 group-hover:text-[#1B254B] transition-colors truncate">
                +91 9831906881
              </p>
            </div>
          </a>

          <LocationMapModal />

          <a
            href="https://github.com/Souvik7661"
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl bg-white border border-[#E5E2DA] hover:border-[#1B254B]/45 transition-all flex items-center gap-4 group shadow-2xs"
          >
            <div className="p-3 rounded-xl bg-[#FAF8F4] text-[#1B254B] group-hover:bg-[#1B254B] group-hover:text-white transition-colors shrink-0">
              <Github className="w-5 h-5" />
            </div>
            <div className="overflow-hidden">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">GITHUB</p>
              <p className="text-sm font-semibold text-[#11131A] mt-0.5 group-hover:text-[#1B254B] transition-colors truncate">
                github.com/Souvik7661
              </p>
            </div>
          </a>
        </motion.div>

        {/* Side-by-side Dual Device Showcase (iPhone Call + MacBook Encrypted Form) */}
        <CinematicContact />
      </div>
    </section>
  );
};
