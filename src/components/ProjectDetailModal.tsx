import React, { useEffect } from 'react';
import { Project } from '../types';
import { StarburstIcon } from './StarburstIcon';
import { X, ArrowRight, ArrowLeft, ArrowUpRight, CheckCircle2, Layers, Cpu, Award } from 'lucide-react';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onNext,
  onPrev,
  hasPrev,
  hasNext,
}) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && hasNext) onNext();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);

    // Save previous overflow and lock body scroll only while modal is active
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [project, onClose, onNext, onPrev, hasNext, hasPrev]);

  if (!project) return null;

  return (
    <div
      id="case-study-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#111111]/80 backdrop-blur-sm flex justify-center p-2 sm:p-4 md:p-6"
      onClick={onClose}
    >
      <div
        className="bg-[#F3F1ED] text-[#111111] w-full max-w-5xl my-auto border-2 border-[#111111] shadow-2xl relative flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Navigation Bar */}
        <div className="bg-[#111111] text-white px-6 py-4 flex items-center justify-between border-b border-[#111111]">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#F04432] font-bold">
              CASE STUDY // {project.number}
            </span>
            <span className="text-white/40 font-mono text-xs">|</span>
            <span className="font-mono text-xs text-white/80 uppercase tracking-widest hidden sm:inline">
              {project.category}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onPrev}
              disabled={!hasPrev}
              aria-label="Previous project"
              className={`p-2 border border-white/20 transition-colors ${
                hasPrev ? 'hover:bg-white hover:text-[#111111] text-white cursor-pointer' : 'opacity-30 cursor-not-allowed text-white/40'
              }`}
            >
              <ArrowLeft size={16} />
            </button>
            <button
              onClick={onNext}
              disabled={!hasNext}
              aria-label="Next project"
              className={`p-2 border border-white/20 transition-colors ${
                hasNext ? 'hover:bg-white hover:text-[#111111] text-white cursor-pointer' : 'opacity-30 cursor-not-allowed text-white/40'
              }`}
            >
              <ArrowRight size={16} />
            </button>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 border border-[#F04432] bg-[#F04432] text-white hover:bg-white hover:text-[#111111] hover:border-white transition-colors cursor-pointer ml-2"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 md:p-10 max-h-[80vh] overflow-y-auto">
          {/* Supertitle & Title */}
          <div className="mb-8 pb-8 border-b border-[#111111]/20">
            <div className="inline-block px-3 py-1 bg-[#F04432] text-white font-mono text-xs font-bold uppercase tracking-wider mb-4">
              {project.category}
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl text-[#111111] tracking-tight leading-[1.02] mb-4">
              {project.title}
            </h2>
            <p className="text-lg md:text-xl text-[#111111]/80 font-medium max-w-3xl">
              {project.subtitle}
            </p>
          </div>

          {/* Project Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-[#111111]/5 border border-[#111111]/15 mb-10 text-xs font-mono">
            <div>
              <span className="text-[#111111]/50 block uppercase tracking-wider">CLIENT</span>
              <span className="font-bold text-[#111111] text-sm mt-1 block">{project.client}</span>
            </div>
            <div>
              <span className="text-[#111111]/50 block uppercase tracking-wider">ROLE</span>
              <span className="font-bold text-[#111111] text-sm mt-1 block">{project.role}</span>
            </div>
            <div>
              <span className="text-[#111111]/50 block uppercase tracking-wider">YEAR</span>
              <span className="font-bold text-[#111111] text-sm mt-1 block">{project.year}</span>
            </div>
            <div>
              <span className="text-[#111111]/50 block uppercase tracking-wider">TIMELINE</span>
              <span className="font-bold text-[#F04432] text-sm mt-1 block">Completed</span>
            </div>
          </div>

          {/* Hero Project Image */}
          <div className="border-2 border-[#111111] overflow-hidden mb-10 group">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-auto max-h-[500px] object-cover"
            />
          </div>

          {/* Editorial Content: Overview, Problem, Process, Outcome */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
            <div className="md:col-span-7 space-y-8">
              <div>
                <h3 className="font-display font-bold text-xl uppercase tracking-tight text-[#111111] mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#F04432]"></span>
                  OVERVIEW & OBJECTIVE
                </h3>
                <p className="text-base text-[#111111]/80 leading-relaxed">
                  {project.overview}
                </p>
              </div>

              <div>
                <h3 className="font-display font-bold text-xl uppercase tracking-tight text-[#111111] mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#111111]"></span>
                  THE DESIGN CHALLENGE
                </h3>
                <p className="text-base text-[#111111]/80 leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div>
                <h3 className="font-display font-bold text-xl uppercase tracking-tight text-[#111111] mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#F04432]"></span>
                  EXECUTION & PROCESS
                </h3>
                <p className="text-base text-[#111111]/80 leading-relaxed">
                  {project.process}
                </p>
              </div>

              <div>
                <h3 className="font-display font-bold text-xl uppercase tracking-tight text-[#111111] mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#111111]"></span>
                  OUTCOME & IMPACT
                </h3>
                <p className="text-base text-[#111111]/80 leading-relaxed">
                  {project.outcome}
                </p>
              </div>
            </div>

            {/* Sidebar: Key Metrics & Tools Used */}
            <div className="md:col-span-5 space-y-6">
              {/* Measurable Results */}
              <div className="p-6 border-2 border-[#111111] bg-white">
                <h4 className="font-mono text-xs font-bold tracking-widest uppercase text-[#111111] mb-4 flex items-center gap-2">
                  <Award size={16} className="text-[#F04432]" />
                  KEY METRICS & IMPACT
                </h4>
                <ul className="space-y-3">
                  {project.metrics.map((metric, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-semibold text-[#111111]">
                      <CheckCircle2 size={16} className="text-[#F04432] shrink-0 mt-0.5" />
                      <span>{metric}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies & Tools */}
              <div className="p-6 border border-[#111111]/20 bg-[#111111]/5">
                <h4 className="font-mono text-xs font-bold tracking-widest uppercase text-[#111111] mb-4 flex items-center gap-2">
                  <Cpu size={16} className="text-[#111111]" />
                  TOOLING & TECH STACK
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-white border border-[#111111]/20 font-mono text-xs text-[#111111]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Gallery Images */}
          {project.secondaryImage && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#111111]/20">
              <div className="border border-[#111111] overflow-hidden">
                <img
                  src={project.secondaryImage}
                  alt={`${project.title} detail`}
                  className="w-full h-64 object-cover"
                />
                <div className="p-3 bg-[#111111] text-white font-mono text-[11px]">
                  FIG. 2A // PROCESS & COMPONENT ARCHITECTURE
                </div>
              </div>

              {project.tertiaryImage && (
                <div className="border border-[#111111] overflow-hidden">
                  <img
                    src={project.tertiaryImage}
                    alt={`${project.title} detail`}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-3 bg-[#111111] text-white font-mono text-[11px]">
                    FIG. 2B // SPATIAL DETAIL & FINISH
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div className="bg-[#111111] text-white px-6 py-4 flex items-center justify-between border-t border-[#111111]">
          <span className="font-mono text-xs text-white/60">
            PRESS <kbd className="px-1.5 py-0.5 bg-white/20 rounded-xs text-white text-[10px]">ESC</kbd> TO CLOSE
          </span>

          <div className="flex items-center gap-4">
            <button
              onClick={onPrev}
              disabled={!hasPrev}
              className={`flex items-center gap-2 font-mono text-xs font-bold uppercase transition-colors ${
                hasPrev ? 'hover:text-[#F04432] text-white cursor-pointer' : 'opacity-40 cursor-not-allowed'
              }`}
            >
              <ArrowLeft size={14} /> PREV
            </button>
            <span className="text-white/30 font-mono">/</span>
            <button
              onClick={onNext}
              disabled={!hasNext}
              className={`flex items-center gap-2 font-mono text-xs font-bold uppercase transition-colors ${
                hasNext ? 'hover:text-[#F04432] text-white cursor-pointer' : 'opacity-40 cursor-not-allowed'
              }`}
            >
              NEXT <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
