import React from 'react';
import { motion } from 'framer-motion';
import { Github, Code, ExternalLink } from 'lucide-react';
import { InkHeading } from './InkHeading';

const ToolSymbol: React.FC<{ name: string }> = ({ name }) => {
  switch (name) {
    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 mx-auto mb-2" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
          <text x="12" y="17" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700" fontFamily="sans-serif">
            TS
          </text>
        </svg>
      );
    case 'React':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 mx-auto mb-2 text-[#087EA4]" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 mx-auto mb-2" fill="none" aria-hidden="true">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#339933" />
          <text x="12" y="15" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="700" fontFamily="sans-serif">
            JS
          </text>
        </svg>
      );
    case 'Java':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 mx-auto mb-2 text-[#EA2D2E]" fill="none" aria-hidden="true">
          <path d="M8 14h8v2.5a3.5 3.5 0 0 1-3.5 3.5h-1A3.5 3.5 0 0 1 8 16.5V14Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M16 14.5h1.5a1.5 1.5 0 0 1 0 3H16" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10 10.5c0-1.5 2-1.5 2-3M14 10.5c0-1.5 2-1.5 2-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 mx-auto mb-2" fill="none" aria-hidden="true">
          <path d="M12 3c-3 0-3 1.3-3 2.5V8h6v1H7.5C5.6 9 4 10.4 4 12.5S5.6 16 7.5 16H9v-2.2C9 12.2 10.3 11 12 11h4c1.4 0 2.5-1.1 2.5-2.5V5.5C18.5 4 17 3 12 3Z" fill="#3776AB" />
          <path d="M12 21c3 0 3-1.3 3-2.5V16H9v-1h7.5c1.9 0 3.5-1.4 3.5-3.5S18.4 8 16.5 8H15v2.2c0 1.6-1.3 2.8-3 2.8H8c-1.4 0-2.5 1.1-2.5 2.5v3C5.5 20 7 21 12 21Z" fill="#FFD43B" />
        </svg>
      );
    case 'Tailwind':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 mx-auto mb-2 text-[#06B6D4]" fill="currentColor" aria-hidden="true">
          <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6Zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.2-4.6-2.2Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 mx-auto mb-2 text-[#F05032]" fill="none" aria-hidden="true">
          <circle cx="7" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="17" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="7" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7 8.2v7.6M9 7.2l6 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
  }
};

const HANGING_TOOLS = [
  { name: 'TypeScript', cadence: 'DAILY', stemHeight: 'h-7' },
  { name: 'React', cadence: 'DAILY', stemHeight: 'h-11' },
  { name: 'Node.js', cadence: 'WEEKLY', stemHeight: 'h-8' },
  { name: 'Java', cadence: 'CORE', stemHeight: 'h-12' },
  { name: 'Python', cadence: 'AI / ML', stemHeight: 'h-7' },
  { name: 'Tailwind', cadence: 'DAILY', stemHeight: 'h-10' },
  { name: 'Git', cadence: 'ALWAYS', stemHeight: 'h-8' },
];

export const GitHubSection: React.FC = () => {
  return (
    <section
      id="github"
      className="py-24 sm:py-32 bg-[#FAF8F4] text-[#11131A] relative border-t border-[#E5E2DA] overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <InkHeading
          eyebrow="ON MY DESK"
          title="The tools I"
          scriptWord="write with."
          className="mb-10"
        />

        {/* Hanging Tool Tags on Continuous Horizontal Ink Line (matching reel) */}
        <div className="relative mb-16">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="h-[1.8px] w-full bg-[#1B254B] origin-left"
          />

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-3 sm:pb-0 sm:grid sm:grid-cols-4 lg:grid-cols-7 sm:gap-4 sm:overflow-visible items-start">
            {HANGING_TOOLS.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: -12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.06, duration: 0.45 }}
                className="flex flex-col items-center min-w-[116px] sm:min-w-0 snap-center shrink-0 sm:shrink"
              >
                {/* Vertical Ink Stem */}
                <div className={`w-[1.5px] ${tool.stemHeight} bg-[#1B254B]/70 relative`}>
                  <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#1B254B]" />
                </div>

                {/* Continuously Jiggling / Swaying Tool Tag */}
                <motion.div
                  animate={{
                    rotate: [
                      index % 2 === 0 ? -1.8 : 1.8,
                      index % 2 === 0 ? 1.8 : -1.8,
                      index % 2 === 0 ? -1.8 : 1.8,
                    ],
                  }}
                  transition={{
                    duration: 2.8 + (index % 3) * 0.45,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: index * 0.18,
                  }}
                  whileHover={{
                    rotate: [0, -7, 6, -3, 0],
                    y: 3,
                    borderColor: '#1B254B',
                    transition: { duration: 0.45 },
                  }}
                  className="origin-top w-full p-3.5 rounded-xl bg-white border border-[#E5E2DA] text-center shadow-[0_10px_24px_rgba(27,37,75,0.06)] cursor-default"
                >
                  <ToolSymbol name={tool.name} />
                  <p className="text-sm font-semibold text-[#11131A]">{tool.name}</p>
                  <span className="text-[10px] font-medium tracking-widest uppercase text-[#6B7280] mt-1 block">
                    {tool.cadence}
                  </span>
                </motion.div>
              </motion.div>
            ))}
          </div>

          <p className="mt-6 font-script text-lg sm:text-xl text-[#6B7280] text-center">
            Hover a tag. They&apos;re hanging on the same ink line you&apos;ve been scrolling along.
          </p>
        </div>

        {/* GitHub Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-7 sm:p-9 rounded-2xl bg-white border border-[#E5E2DA] hover:border-[#1B254B]/40 transition-all space-y-7 shadow-[0_14px_34px_rgba(27,37,75,0.06)]"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3.5 rounded-xl bg-[#FAF8F4] border border-[#E5E2DA] text-[#1B254B] shrink-0">
                <Github className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[#11131A]">Souvik7661</h3>
                <p className="text-xs text-[#6B7280] mt-0.5">github.com/Souvik7661</p>
              </div>
            </div>

            <a
              href="https://github.com/Souvik7661"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#11131A] hover:bg-[#1B254B] text-white text-xs font-semibold tracking-wide transition-all shadow-sm cursor-pointer shrink-0"
            >
              <span>View GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#F0EDE6]">
            <div className="p-4 rounded-xl bg-[#FAF8F4] border border-[#E5E2DA]">
              <p className="text-[10px] text-[#6B7280] uppercase tracking-wider font-semibold">PRIMARY STACK</p>
              <p className="text-sm font-semibold text-[#11131A] mt-1">C, JavaScript, SQL, Web</p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF8F4] border border-[#E5E2DA]">
              <p className="text-[10px] text-[#6B7280] uppercase tracking-wider font-semibold">PROJECT TYPE</p>
              <p className="text-sm font-semibold text-[#11131A] mt-1">Full-Stack &amp; Web Apps</p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF8F4] border border-[#E5E2DA]">
              <p className="text-[10px] text-[#6B7280] uppercase tracking-wider font-semibold">COLLABORATION</p>
              <p className="text-sm font-semibold text-emerald-700 mt-1 flex items-center gap-1.5">
                <Code className="w-4 h-4 text-emerald-700" /> Open to PRs &amp; Work
              </p>
            </div>
          </div>
        </motion.div>

        {/* Featured Open Source Repositories */}
        <div className="mt-8 space-y-4">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B7280]">
            FEATURED OPEN SOURCE REPOSITORIES
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-[#E5E2DA] hover:border-[#1B254B]/40 transition-all space-y-3.5 shadow-2xs">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-base font-semibold text-[#11131A] flex items-center gap-2">
                  <Github className="w-4 h-4 text-[#1B254B]" />
                  Currency Converter
                </h4>
                <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                  PUBLIC REPO
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#525866] leading-relaxed">
                Real-time financial converter application utilizing currency exchange APIs, rate charts, and clean state handling.
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#F0EDE6]">
                <a
                  href="https://github.com/Souvik7661/Currency-Converter/tree/main/Currency_Cal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#1B254B] hover:underline flex items-center gap-1"
                >
                  <span>Source Code</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <span className="text-[11px] text-[#6B7280]">JavaScript &bull; REST API</span>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E5E2DA] hover:border-[#1B254B]/40 transition-all space-y-3.5 shadow-2xs">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-base font-semibold text-[#11131A] flex items-center gap-2">
                  <Github className="w-4 h-4 text-[#1B254B]" />
                  Portfolio &amp; Systems
                </h4>
                <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                  ACTIVE
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#525866] leading-relaxed">
                Full-stack architectures, AI tooling, and interactive web experiences built with React, TypeScript, and Node.js.
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#F0EDE6]">
                <a
                  href="https://github.com/Souvik7661"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#1B254B] hover:underline flex items-center gap-1"
                >
                  <span>Browse Repositories</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <span className="text-[11px] text-[#6B7280]">TypeScript &bull; Full-Stack</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
