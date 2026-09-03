import React, { useState } from 'react';
import { StarburstIcon } from './StarburstIcon';
import { ArrowUpRight } from 'lucide-react';
import { AWARDS } from '../data/portfolioData';

export const AwardsSection: React.FC = () => {
  const [hoveredAward, setHoveredAward] = useState<string | null>(null);

  return (
    <section id="awards" className="py-20 md:py-28 border-b border-[#111111]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between pb-6 mb-12 border-b border-[#111111]/15">
          <div className="flex items-center gap-3">
            <StarburstIcon size={20} />
            <h2 className="font-mono text-xs md:text-sm font-bold tracking-widest uppercase text-[#111111]">
              AWARDS & RECOGNITION
            </h2>
          </div>
          <span className="font-mono text-xs text-[#111111]/50">
            SEC. 04 // HONORS
          </span>
        </div>

        {/* Section Title & Subtitle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-mono tracking-widest text-[#F04432] block mb-2 uppercase">
              PROVEN INDUSTRY EXCELLENCE
            </span>
            <h3 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#111111]">
              ACCOLADES & CITATIONS
            </h3>
          </div>
          <p className="text-sm font-normal text-[#111111]/70 max-w-sm">
            Recognized by premier typography associations, design clubs, and international digital juries.
          </p>
        </div>

        {/* Horizontal Bordered Award Rows */}
        <div className="border-t-2 border-b-2 border-[#111111] divide-y divide-[#111111]">
          {AWARDS.map((award) => {
            const isHovered = hoveredAward === award.number;
            return (
              <div
                key={award.number}
                onMouseEnter={() => setHoveredAward(award.number)}
                onMouseLeave={() => setHoveredAward(null)}
                className={`group py-6 px-4 md:px-6 transition-colors duration-200 cursor-default flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden ${
                  isHovered ? 'bg-[#111111] text-white' : 'bg-transparent text-[#111111]'
                }`}
              >
                {/* Left: Number badge + Award Name & Project */}
                <div className="flex items-start md:items-center gap-5">
                  <span
                    className={`shrink-0 w-9 h-9 flex items-center justify-center font-mono text-xs font-bold transition-colors ${
                      isHovered ? 'bg-[#F04432] text-white' : 'bg-[#111111] text-white'
                    }`}
                  >
                    {award.number}
                  </span>

                  <div>
                    <h4
                      className={`font-display font-bold text-lg md:text-xl tracking-tight transition-colors ${
                        isHovered ? 'text-white' : 'text-[#111111]'
                      }`}
                    >
                      {award.title}
                    </h4>
                    <p
                      className={`text-xs md:text-sm mt-0.5 transition-colors ${
                        isHovered ? 'text-white/70' : 'text-[#111111]/60'
                      }`}
                    >
                      Project: <span className="font-semibold">{award.project}</span>
                    </p>
                  </div>
                </div>

                {/* Right: Category badge + Year + Arrow */}
                <div className="flex items-center justify-between md:justify-end gap-6 self-end md:self-center w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 border-[#111111]/10">
                  <span
                    className={`font-mono text-[11px] px-3 py-1 tracking-wider uppercase border transition-colors ${
                      isHovered
                        ? 'border-white/30 text-white/90 bg-white/10'
                        : 'border-[#111111]/20 text-[#111111]/80 bg-[#111111]/5'
                    }`}
                  >
                    {award.category}
                  </span>

                  <span
                    className={`font-mono text-sm font-semibold tracking-wider transition-colors ${
                      isHovered ? 'text-[#F04432]' : 'text-[#111111]/70'
                    }`}
                  >
                    {award.year}
                  </span>

                  <span
                    className={`transition-all duration-300 transform ${
                      isHovered
                        ? 'translate-x-1 -translate-y-1 text-[#F04432]'
                        : 'text-[#111111]/30'
                    }`}
                  >
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
