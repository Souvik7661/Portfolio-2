import React from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { ProjectCard } from './ProjectCard';
import { projects } from '../data/projects';
import { InkHeading } from './InkHeading';

export const Projects: React.FC = () => (
  <section
    id="projects"
    className="py-24 sm:py-32 bg-[#FAF8F4] text-[#11131A] border-t border-[#E5E2DA] relative overflow-hidden"
    aria-labelledby="projects-heading"
  >
    <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 mb-14">
        <InkHeading
          eyebrow="SELECTED WORK"
          title="Things I've"
          scriptWord="built."
        />

        <a
          href="https://github.com/Souvik7661"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1B254B] hover:opacity-75 transition-opacity border-b border-[#1B254B]/30 pb-1 self-start sm:self-auto"
        >
          <Github className="w-4 h-4" />
          <span>View all on GitHub</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Tilted Chain-Wise Jumping Work Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pt-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </div>
  </section>
);
