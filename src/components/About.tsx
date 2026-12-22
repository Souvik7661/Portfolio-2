import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, GraduationCap, FolderGit2, Download, Eye } from 'lucide-react';
import { InkHeading } from './InkHeading';

interface AboutProps {
  onOpenResume?: () => void;
}

const SKILL_PILLS = [
  'Full-Stack Web',
  'AI Systems',
  'TypeScript & React',
  'Java & Spring Boot',
  'Real-Time APIs',
  'System Design',
];

export const About: React.FC<AboutProps> = ({ onOpenResume }) => {
  const [activeTab, setActiveTab] = useState<'languages' | 'education' | 'projects'>('languages');

  const tabData = {
    languages: {
      title: 'LANGUAGES',
      icon: Code2,
      content: ['Hindi', 'English', 'Bengali'],
      sub: 'Multilingual Communication',
    },
    education: {
      title: 'EDUCATION',
      icon: GraduationCap,
      content: ['Sister Nivedita University', 'B.Tech CSE (2024–2028)', 'Shyamnagar, West Bengal'],
      sub: 'CGPA: 8.84 / 10',
    },
    projects: {
      title: 'PROJECTS',
      icon: FolderGit2,
      content: ['CARX (AI Vehicle Intelligence)', 'CareFlow (AI Hospital System)', 'XLM Arena (Stellar Web3)'],
      sub: '3 Featured Applications',
    },
  };

  return (
    <section
      id="about"
      className="py-24 sm:py-32 bg-[#FAF8F4] text-[#11131A] relative overflow-hidden border-t border-[#E5E2DA]"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
        <InkHeading
          eyebrow="ABOUT ME"
          title="Part engineer, part builder,"
          scriptWord="fully curious."
          className="mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT: Bio, Pills, Interactive Tabs & Resume Actions */}
          <div className="lg:col-span-7 space-y-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-base sm:text-[17px] text-[#525866] leading-relaxed"
            >
              As a Computer Science student at Sister Nivedita University, my passion lies in crafting high-performance, scalable applications with precision and clean architecture — from AI-powered web platforms to offline desktop assistants and Web3 systems.
            </motion.p>

            {/* Skill Pills matching reel */}
            <div className="flex flex-wrap gap-2">
              {SKILL_PILLS.map((pill, i) => (
                <motion.span
                  key={pill}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.35 }}
                  whileHover={{ y: -2, borderColor: '#1B254B', color: '#1B254B' }}
                  className="px-4 py-1.5 rounded-full bg-white border border-[#E5E2DA] text-xs font-medium text-[#374151] transition-colors cursor-default shadow-2xs"
                >
                  {pill}
                </motion.span>
              ))}
            </div>

            {/* 3 Interactive Quick-Info Tabs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(Object.keys(tabData) as Array<keyof typeof tabData>).map((key) => {
                const item = tabData[key];
                const Icon = item.icon;
                const isActive = activeTab === key;

                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-white border-[#1B254B] shadow-[0_8px_24px_rgba(27,37,75,0.08)] -translate-y-0.5'
                        : 'bg-white/60 border-[#E5E2DA] hover:border-[#1B254B]/40 text-[#525866]'
                    }`}
                  >
                    <Icon className={`w-5 h-5 mb-2 ${isActive ? 'text-[#1B254B]' : 'text-[#9CA3AF]'}`} />
                    <h3 className="text-[11px] font-semibold tracking-widest uppercase text-[#11131A] mb-0.5">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-[#6B7280]">{item.sub}</p>
                  </button>
                );
              })}
            </div>

            {/* Active Tab Detailed View */}
            <div className="p-4 rounded-xl bg-white border border-[#E5E2DA] min-h-[76px] flex items-center shadow-2xs">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-wrap gap-2 w-full"
                >
                  {tabData[activeTab].content.map((val) => (
                    <span
                      key={val}
                      className="px-3.5 py-1.5 rounded-lg bg-[#FAF8F4] border border-[#E5E2DA] text-xs text-[#1B254B] font-medium"
                    >
                      {val}
                    </span>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Resume Action Buttons */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              {onOpenResume && (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#F3F1EC] text-[#11131A] text-xs font-semibold tracking-wide border border-[#D4CFC4] transition-all hover:scale-105 cursor-pointer shadow-2xs"
                >
                  <Eye className="w-4 h-4 text-[#1B254B]" />
                  <span>View Resume</span>
                </button>
              )}

              <a
                href="/Souvik_Kundu_Resume.pdf"
                download="Souvik_Kundu_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#11131A] hover:bg-[#1B254B] text-white text-xs font-semibold tracking-wide shadow-sm transition-all hover:scale-105 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* RIGHT: Two Tilted Masking-Taped Sticky Notes matching reel */}
          <div className="lg:col-span-5 flex flex-col gap-6 items-center lg:items-end">
            {/* Sticky Note 1: "right now..." */}
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: -2 }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-sm p-6 pt-8 rounded-xl bg-[#FFF9DC] border border-[#EDE3B8] shadow-[0_14px_34px_rgba(27,37,75,0.08)]"
            >
              <div
                aria-hidden="true"
                className="masking-tape absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 rounded-sm rotate-1"
              />

              <div className="flex items-center justify-between mb-4">
                <span className="font-script text-2xl text-[#1B254B] font-semibold">right now...</span>
                <img
                  src="/images/profile.png"
                  alt="Souvik Kundu"
                  loading="lazy"
                  className="w-10 h-10 rounded-full object-cover border border-[#1B254B]/25"
                />
              </div>

              <ul className="space-y-2.5 text-sm text-[#374151]">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#1B254B] font-semibold mt-0.5">01</span>
                  <span>building College ERP &amp; VALAK AI Assistant</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#1B254B] font-semibold mt-0.5">02</span>
                  <span>crafting scalable React, TypeScript &amp; Node systems</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#1B254B] font-semibold mt-0.5">03</span>
                  <span>mastering DBMS, OS &amp; system architecture</span>
                </li>
              </ul>

              <p className="mt-4 text-right font-script text-xl text-[#6B7280]">— s.</p>
            </motion.div>

            {/* Sticky Note 2: "so far..." */}
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: 3 }}
              whileInView={{ opacity: 1, y: 0, rotate: 2 }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-sm p-6 pt-8 rounded-xl bg-white border border-[#E5E2DA] shadow-[0_14px_34px_rgba(27,37,75,0.08)] lg:mr-6"
            >
              <div
                aria-hidden="true"
                className="masking-tape absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 rounded-sm -rotate-2"
              />

              <span className="font-script text-2xl text-[#1B254B] font-semibold block mb-4">so far...</span>

              <div className="space-y-2.5 text-sm text-[#374151]">
                <p>
                  <strong className="text-[#11131A] font-semibold">8.84 / 10</strong> CGPA in B.Tech CSE
                </p>
                <p>
                  <strong className="text-[#11131A] font-semibold">3+</strong> production AI &amp; Web3 apps shipped
                </p>
                <p>
                  <strong className="text-[#11131A] font-semibold">6-month</strong> Agragami real-time internship
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
