import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Check, Lock } from 'lucide-react';
import { Project } from '../data/projects';

interface Props {
  project: Project;
  index: number;
}

const CARD_TILTS = [-1.6, 1.4, -1.2];

export const ProjectCard: React.FC<Props> = ({ project, index }) => {
  const baseRotate = CARD_TILTS[index % CARD_TILTS.length];

  return (
    <motion.article
      initial={{ opacity: 0, x: 56, y: 36, scale: 0.92, rotate: baseRotate * 2.2 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: baseRotate }}
      whileHover={{ y: -12, scale: 1.03, rotate: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        type: 'spring',
        stiffness: 150,
        damping: 18,
        delay: index * 0.24,
      }}
      className="group relative flex flex-col rounded-2xl bg-white border border-[#E5E2DA] hover:border-[#1B254B]/45 transition-colors duration-300 shadow-[0_18px_40px_rgba(27,37,75,0.08)] mt-3"
    >
      {/* Masking Tape at Top */}
      <div
        aria-hidden="true"
        className="masking-tape absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 rounded-sm z-20 pointer-events-none"
      />

      {/* Corner Checkmark Badge matching reel */}
      <div
        aria-hidden="true"
        className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full bg-white/95 border border-[#1B254B]/25 flex items-center justify-center text-[#1B254B] shadow-sm"
      >
        <Check className="w-3.5 h-3.5" />
      </div>

      {/* Preview Image */}
      <div className="relative overflow-hidden bg-[#F3F1EC] rounded-t-2xl" style={{ height: 210 }}>
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        {/* Category Pill */}
        <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-widest text-[#1B254B] px-2.5 py-1 rounded-full bg-white/92 backdrop-blur border border-[#E5E2DA]">
          {project.category}
        </span>

        {project.upcoming && (
          <span className="absolute bottom-3 right-3 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            <Lock className="w-3 h-3" />
            Upcoming
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5 sm:p-6 gap-3">
        <div>
          <h3 className="text-lg font-semibold text-[#11131A] group-hover:text-[#1B254B] transition-colors">
            {project.title}
          </h3>
          <p className="mt-1.5 text-xs sm:text-[13px] text-[#525866] leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
          {project.technologies.map((t) => (
            <span
              key={t}
              className="px-2.5 py-0.5 text-[10px] font-medium rounded-full bg-[#FAF8F4] text-[#525866] border border-[#E5E2DA]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Links */}
      {(project.github || project.live) && (
        <div className="px-5 sm:px-6 pb-4 flex items-center gap-4 border-t border-[#F0EDE6] pt-3.5">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub — ${project.title}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#374151] hover:text-[#1B254B] transition-colors"
            >
              <Github className="w-4 h-4 text-[#1B254B]" />
              <span>GitHub</span>
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo — ${project.title}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B254B] hover:underline ml-auto"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      )}
    </motion.article>
  );
};
