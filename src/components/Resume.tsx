import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Eye, ExternalLink, ArrowRight, Maximize2 } from 'lucide-react';
import { InkHeading } from './InkHeading';

interface ResumeProps {
  onOpenModal: () => void;
}

const JOURNEY_ROWS = [
  {
    period: 'JUN 2026 TO NOW',
    role: 'College ERP System',
    org: 'Full-Stack Architecture',
    summary:
      'Student ERP portal, role authorization, high-performance database queries and UI workflows.',
  },
  {
    period: 'JAN 2026 TO NOW',
    role: 'VALAK AI Assistant',
    org: 'Desktop & Offline LLM',
    summary:
      'Cross-platform desktop assistant with Electron, Node.js, and Ollama offline LLMs with voice UI.',
  },
  {
    period: '6-MONTH TERM',
    role: 'Software Engineering Intern',
    org: 'Agragami',
    summary:
      'Real-time location tracker integration, WebSocket data streaming, on-time client feature delivery.',
  },
  {
    period: '2024 TO 2028',
    role: 'B.Tech in Computer Science',
    org: 'Sister Nivedita University · CGPA 8.84 / 10',
    summary:
      'Core coursework in DBMS, Operating Systems, Computer Organization, TOC, and Numerical Methods.',
  },
];

export const Resume: React.FC<ResumeProps> = ({ onOpenModal }) => {
  const [activePreviewPage, setActivePreviewPage] = useState<1 | 2>(1);

  return (
    <section
      id="resume"
      className="py-24 sm:py-32 bg-[#FAF8F4] text-[#11131A] relative overflow-hidden border-t border-[#E5E2DA]"
      aria-label="Souvik Kundu Journey & Official Resume"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <InkHeading
            eyebrow="JOURNEY"
            title="Where I've been"
            scriptWord="so far."
          />

          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              onClick={onOpenModal}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#11131A] hover:bg-[#1B254B] text-white text-xs font-semibold tracking-wide transition-all shadow-sm cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>View Resume</span>
            </motion.button>

            <motion.a
              href="/Souvik_Kundu_Resume.pdf"
              download="Souvik_Kundu_Resume.pdf"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#F3F1EC] text-[#11131A] text-xs font-semibold tracking-wide border border-[#D4CFC4] transition-all cursor-pointer shadow-2xs"
            >
              <Download className="w-4 h-4 text-[#1B254B]" />
              <span>PDF (891 KB)</span>
            </motion.a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white hover:bg-[#F3F1EC] text-[#525866] hover:text-[#11131A] border border-[#D4CFC4] transition-colors cursor-pointer"
              title="Open raw PDF in new browser tab"
              aria-label="Open raw PDF in new browser tab"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT: Horizontal-Ruled Journey Timeline matching the reel */}
          <div className="lg:col-span-7 divide-y divide-[#E5E2DA] border-t border-b border-[#E5E2DA]">
            {JOURNEY_ROWS.map((row, idx) => (
              <motion.div
                key={row.role}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-6 items-baseline group hover:bg-white/60 px-2 -mx-2 rounded-lg transition-colors"
              >
                <div className="sm:col-span-4">
                  <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#6B7280]">
                    {row.period}
                  </span>
                </div>

                <div className="sm:col-span-8 space-y-1">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-lg font-semibold text-[#11131A] group-hover:text-[#1B254B] transition-colors">
                      {row.role}
                    </h3>
                    <span className="text-xs font-playfair italic text-[#6B7280]">
                      {row.org}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#525866] leading-relaxed">
                    {row.summary}
                  </p>
                </div>
              </motion.div>
            ))}

            <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-2 -mx-2">
              <p className="text-xs text-[#525866]">
                <strong className="text-[#11131A] font-semibold mr-1.5">Certifications:</strong>
                Java Multi-Threading Mastery, Supermarket App OOPs in Java, Advanced Software Engineering Simulation
              </p>
              <button
                onClick={onOpenModal}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B254B] hover:underline shrink-0 cursor-pointer"
              >
                <span>Read complete CV</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* RIGHT: Taped Document Mockup Card */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 20, rotate: 1 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0.75 }}
              whileHover={{ rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-md bg-white border border-[#E5E2DA] rounded-2xl p-4 shadow-[0_18px_40px_rgba(27,37,75,0.08)] relative group"
            >
              <div
                aria-hidden="true"
                className="masking-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-5 rounded-sm -rotate-1"
              />

              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E5E2DA] text-xs text-[#525866]">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#1B254B]" />
                  <span className="font-semibold text-[#11131A]">Souvik_Kundu_CV.pdf</span>
                </div>

                <div className="flex items-center gap-1 bg-[#FAF8F4] rounded-lg p-0.5 border border-[#E5E2DA]">
                  <button
                    onClick={() => setActivePreviewPage(1)}
                    className={`px-2 py-0.5 rounded text-[10px] transition-colors cursor-pointer ${
                      activePreviewPage === 1 ? 'bg-[#1B254B] text-white font-semibold' : 'text-[#6B7280] hover:text-[#11131A]'
                    }`}
                  >
                    Pg 1
                  </button>
                  <button
                    onClick={() => setActivePreviewPage(2)}
                    className={`px-2 py-0.5 rounded text-[10px] transition-colors cursor-pointer ${
                      activePreviewPage === 2 ? 'bg-[#1B254B] text-white font-semibold' : 'text-[#6B7280] hover:text-[#11131A]'
                    }`}
                  >
                    Pg 2
                  </button>
                </div>
              </div>

              <div
                onClick={onOpenModal}
                className="relative rounded-xl overflow-hidden border border-[#E5E2DA] bg-[#FAF8F4] cursor-pointer transition-all duration-300 group-hover:border-[#1B254B]/40"
              >
                <img
                  src={`/images/resume-page-${activePreviewPage}.png`}
                  alt={`Souvik Kundu Resume Preview Page ${activePreviewPage}`}
                  className="w-full h-auto block select-none transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-[#1B254B]/55 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] transition-opacity duration-300 flex flex-col items-center justify-center gap-3 text-center p-6">
                  <div className="w-12 h-12 rounded-full bg-white text-[#1B254B] flex items-center justify-center shadow-xl">
                    <Maximize2 className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-white">
                    Click to Expand &amp; Read
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E5E2DA] flex items-center justify-between text-[11px] text-[#6B7280]">
                <span>Page {activePreviewPage} of 2</span>
                <button
                  onClick={onOpenModal}
                  className="text-[#1B254B] hover:underline flex items-center gap-1 cursor-pointer font-semibold"
                >
                  <span>Open Full Viewer</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
