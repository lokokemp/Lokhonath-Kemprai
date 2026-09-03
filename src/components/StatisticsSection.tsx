import React, { useState } from 'react';
import { StarburstIcon } from './StarburstIcon';
import { STATS } from '../data/portfolioData';

export const StatisticsSection: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="stats" className="border-b border-[#111111]/20 bg-[#F3F1ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-2 border-[#111111] divide-y sm:divide-y-0 sm:divide-x divide-[#111111]">
          {STATS.map((stat, index) => {
            const isHovered = hoveredIndex === index;
            return (
              <div
                key={stat.label}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`p-6 md:p-8 flex flex-col justify-between transition-all duration-300 cursor-default relative overflow-hidden group ${
                  isHovered ? 'bg-[#111111] text-white' : 'bg-transparent text-[#111111]'
                }`}
              >
                {/* Top index marker */}
                <div className="flex items-center justify-between text-xs font-mono mb-8">
                  <span className={`font-bold transition-colors ${isHovered ? 'text-[#F04432]' : 'text-[#111111]/40'}`}>
                    METRIC // 0{index + 1}
                  </span>
                  <span className={`transition-transform duration-500 ${isHovered ? 'rotate-90' : 'opacity-0'}`}>
                    <StarburstIcon size={14} color="#F04432" />
                  </span>
                </div>

                {/* Stat number */}
                <div className="mb-4">
                  <span
                    className={`font-display font-black text-5xl md:text-6xl tracking-tighter block transition-colors ${
                      isHovered ? 'text-white' : 'text-[#111111]'
                    }`}
                  >
                    {stat.value}
                  </span>
                </div>

                {/* Label and Sublabel */}
                <div className="border-t pt-4 transition-colors border-[#111111]/20 group-hover:border-white/20">
                  <h3
                    className={`font-display font-bold text-xs md:text-sm tracking-wider uppercase mb-1 transition-colors ${
                      isHovered ? 'text-white' : 'text-[#111111]'
                    }`}
                  >
                    {stat.label}
                  </h3>
                  <p
                    className={`text-xs transition-colors line-clamp-2 ${
                      isHovered ? 'text-white/70' : 'text-[#111111]/60'
                    }`}
                  >
                    {stat.sublabel}
                  </p>
                </div>

                {/* Accent highlight strip at bottom */}
                <div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-[#F04432] transition-transform duration-300 ${
                    isHovered ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
