import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { DESIGNER_INFO } from '../data/portfolioData';

interface HeroProps {
  onViewWorkClick: () => void;
  onContactClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onViewWorkClick, onContactClick }) => {
  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 border-b border-[#111111]/20 overflow-hidden"
    >
      {/* Background subtle technical grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#111111_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Primary Column: Bold Editorial Typography & CTAs */}
          <div className="lg:col-span-12 flex flex-col justify-center">
            {/* Supertitle / Meta Tag */}
            <div className="inline-flex items-center gap-2 mb-4 md:mb-6">
              <span className="h-px w-6 bg-[#F04432]"></span>
              <span className="text-xs md:text-sm font-semibold tracking-widest uppercase text-[#111111]/80">
                PORTFOLIO & ARCHIVE // 2026
              </span>
              <span className="text-[#F04432] font-mono text-xs">●</span>
            </div>

            {/* Oversized Headline inspired by reference */}
            <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-[76px] xl:text-[84px] leading-[0.92] tracking-tighter text-[#111111] mb-6">
              HI, I'M LOKHO.
              <br />
              A CREATIVE{' '}
              <span className="relative inline-block">
                DESIGNER
              </span>
              <br />
              <span className="text-[#111111]/90">BASED IN ASSAM</span>
            </h1>

            {/* Sub-headline / Discipline Banner */}
            <div className="py-2.5 px-4 mb-8 bg-[#111111]/5 border border-[#111111]/15 inline-flex flex-wrap items-center gap-3 text-xs md:text-sm font-semibold tracking-wider text-[#111111] max-w-xl">
              <span className="text-[#F04432] font-mono">01</span>
              <span>DESIGN</span>
              <span className="text-[#F04432]">✳</span>
              <span>VISUAL</span>
              <span className="text-[#F04432]">✳</span>
              <span>UI/UX</span>
            </div>

            <p className="text-base sm:text-lg md:text-xl text-[#111111]/80 max-w-xl leading-relaxed mb-10 font-normal">
              {DESIGNER_INFO.bio}
            </p>

            {/* Call to action buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                id="hero-cta-work"
                onClick={onViewWorkClick}
                className="group inline-flex items-center gap-3 px-8 py-4 bg-[#111111] text-white text-xs md:text-sm font-bold tracking-widest uppercase hover:bg-[#F04432] transition-colors duration-300 shadow-sm cursor-pointer"
              >
                <span>VIEW WORK</span>
                <ArrowDown size={16} className="transition-transform group-hover:translate-y-1" />
              </button>

              <button
                id="hero-cta-contact"
                onClick={onContactClick}
                className="group inline-flex items-center gap-3 px-8 py-4 bg-transparent text-[#111111] border border-[#111111] text-xs md:text-sm font-bold tracking-widest uppercase hover:bg-[#111111] hover:text-white transition-all duration-300 cursor-pointer"
              >
                <span>LET'S TALK</span>
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            {/* Micro details bar */}
            <div className="mt-12 pt-6 border-t border-[#111111]/15 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs text-[#111111]/70">
              <div>
                <span className="block font-mono text-[10px] text-[#111111]/40 uppercase tracking-widest">DISCIPLINE</span>
                <span className="font-semibold text-[#111111] mt-0.5 block">Digital & Spatial Design</span>
              </div>
              <div>
                <span className="block font-mono text-[10px] text-[#111111]/40 uppercase tracking-widest">LOCATION</span>
                <span className="font-semibold text-[#111111] mt-0.5 block">Assam</span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block font-mono text-[10px] text-[#111111]/40 uppercase tracking-widest">AVAILABILITY</span>
                <span className="font-semibold text-[#F04432] mt-0.5 block flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F04432]"></span>
                  Open for Q3/Q4
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
