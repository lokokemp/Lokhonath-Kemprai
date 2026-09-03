import React, { useState, useEffect } from 'react';
import { StarburstIcon } from './StarburstIcon';
import { Article } from '../types';
import { ARTICLES } from '../data/portfolioData';
import { ArrowUpRight, Clock, Calendar, X, BookOpen } from 'lucide-react';

export const ArticlesSection: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedArticle) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedArticle(null);
    };
    window.addEventListener('keydown', handleKeyDown);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedArticle]);

  return (
    <section id="articles" className="py-20 md:py-28 border-b border-[#111111]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between pb-6 mb-12 border-b border-[#111111]/15">
          <div className="flex items-center gap-3">
            <StarburstIcon size={20} />
            <h2 className="font-mono text-xs md:text-sm font-bold tracking-widest uppercase text-[#111111]">
              JOURNAL & CRITIQUE
            </h2>
          </div>
          <span className="font-mono text-xs text-[#111111]/50">
            SEC. 07 // ESSAYS
          </span>
        </div>

        {/* Section Headline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-xs font-mono tracking-widest text-[#F04432] block mb-2 uppercase">
              DESIGN THOUGHTS & DISPATCHES
            </span>
            <h3 className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-[#111111]">
              NOTES FROM THE STUDIO
            </h3>
          </div>
          <p className="text-base text-[#111111]/70 max-w-md">
            Critical reflections on computational typography, design engineering, and post-digital aesthetic theory.
          </p>
        </div>

        {/* Article Rows */}
        <div className="border-t-2 border-b-2 border-[#111111] divide-y divide-[#111111]">
          {ARTICLES.map((article, idx) => {
            const isHovered = hoveredId === article.id;
            return (
              <div
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                onMouseEnter={() => setHoveredId(article.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`py-8 px-4 md:px-8 transition-colors duration-200 cursor-pointer flex flex-col lg:flex-row lg:items-center justify-between gap-6 group ${
                  isHovered ? 'bg-[#111111] text-white' : 'bg-transparent text-[#111111]'
                }`}
              >
                {/* Left Meta & Title */}
                <div className="lg:max-w-3xl">
                  <div className="flex items-center gap-4 text-xs font-mono mb-3">
                    <span className={`font-bold ${isHovered ? 'text-[#F04432]' : 'text-[#F04432]'}`}>
                      0{idx + 1}
                    </span>
                    <span className={`${isHovered ? 'text-white/60' : 'text-[#111111]/50'}`}>
                      {article.category}
                    </span>
                    <span className={`${isHovered ? 'text-white/40' : 'text-[#111111]/30'}`}>•</span>
                    <span className={`${isHovered ? 'text-white/60' : 'text-[#111111]/50'}`}>
                      {article.date}
                    </span>
                  </div>

                  <h4
                    className={`font-display font-black text-xl sm:text-2xl md:text-3xl tracking-tight mb-2 transition-colors ${
                      isHovered ? 'text-white' : 'text-[#111111]'
                    }`}
                  >
                    {article.title}
                  </h4>

                  <p
                    className={`text-sm leading-relaxed max-w-2xl transition-colors ${
                      isHovered ? 'text-white/70' : 'text-[#111111]/70'
                    }`}
                  >
                    {article.excerpt}
                  </p>
                </div>

                {/* Right: Read Time & Action Arrow */}
                <div className="flex items-center justify-between lg:justify-end gap-6 shrink-0 self-end lg:self-center w-full lg:w-auto pt-4 lg:pt-0 border-t lg:border-t-0 border-[#111111]/10">
                  <span
                    className={`font-mono text-xs px-3 py-1 border transition-colors ${
                      isHovered
                        ? 'border-white/20 text-white/80 bg-white/5'
                        : 'border-[#111111]/20 text-[#111111]/70'
                    }`}
                  >
                    {article.readTime}
                  </span>

                  <span
                    className={`inline-flex items-center gap-2 font-mono text-xs font-bold uppercase transition-all ${
                      isHovered ? 'text-[#F04432] translate-x-1' : 'text-[#111111]'
                    }`}
                  >
                    READ ESSAY
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Article Reading Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-[#111111]/80 backdrop-blur-sm flex justify-center p-3 sm:p-6"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-[#F3F1ED] text-[#111111] w-full max-w-3xl my-auto border-2 border-[#111111] shadow-2xl relative flex flex-col animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#111111] text-white px-6 py-4 flex items-center justify-between border-b border-[#111111]">
              <div className="flex items-center gap-2 font-mono text-xs text-[#F04432] font-bold">
                <BookOpen size={14} />
                <span>STUDIO JOURNAL // ESSAY</span>
              </div>
              <button
                onClick={() => setSelectedArticle(null)}
                className="p-1 text-white hover:text-[#F04432] transition-colors cursor-pointer"
                aria-label="Close article"
              >
                <X size={18} />
              </button>
            </div>

            {/* Article Content */}
            <div className="p-6 sm:p-10 max-h-[75vh] overflow-y-auto">
              <div className="flex items-center gap-4 text-xs font-mono text-[#111111]/60 mb-4">
                <span className="text-[#F04432] font-bold uppercase">{selectedArticle.category}</span>
                <span>•</span>
                <span>{selectedArticle.date}</span>
                <span>•</span>
                <span>{selectedArticle.readTime}</span>
              </div>

              <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[#111111] tracking-tight leading-tight mb-6">
                {selectedArticle.title}
              </h3>

              <div className="w-12 h-1 bg-[#F04432] mb-8" />

              <div className="space-y-6 text-base md:text-lg text-[#111111]/85 leading-relaxed font-normal">
                <p className="font-medium text-xl text-[#111111] leading-relaxed">
                  {selectedArticle.excerpt}
                </p>
                <p>{selectedArticle.content}</p>
                <p>
                  As we look ahead to the next cycle of hardware architectures, spatial headsets, and voice-assisted intelligence, the designer's mandate shifts from drawing static frames to authoring living design systems that express emotion, clarity, and structural poise.
                </p>
              </div>

              <div className="mt-12 pt-8 border-t border-[#111111]/20 flex items-center justify-between">
                <span className="font-mono text-xs text-[#111111]/50">
                  AUTHOR: SØREN K. BARTHOLD
                </span>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-5 py-2 bg-[#111111] text-white font-mono text-xs font-bold uppercase hover:bg-[#F04432] transition-colors cursor-pointer"
                >
                  CLOSE ESSAY
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
