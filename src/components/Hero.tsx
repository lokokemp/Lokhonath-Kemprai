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
          {/* Left Column: Bold Editorial Typography & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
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
          </div>

          {/* Right Column: Layered Editorial Portrait & Graphic Badges */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              {/* Decorative offset background box */}
              <div className="absolute -top-4 -right-4 w-full h-full border border-[#111111] pointer-events-none hidden sm:block" />

              {/* Corner crosshairs (+) */}
              <div className="absolute -top-2 -left-2 text-xs font-mono font-bold text-[#111111] z-20">+</div>
              <div className="absolute -top-2 -right-2 text-xs font-mono font-bold text-[#111111] z-20">+</div>
              <div className="absolute -bottom-2 -left-2 text-xs font-mono font-bold text-[#111111] z-20">+</div>
              <div className="absolute -bottom-2 -right-2 text-xs font-mono font-bold text-[#111111] z-20">+</div>

              {/* Main Image Frame */}
              <div className="relative border-2 border-[#111111] bg-[#DDDAD4] overflow-hidden group">
                <div className="aspect-4/5 w-full relative overflow-hidden">
                  <img
                    src="/images/portrait.webp"
                    alt="Lokhonath Kemprai — Multidisciplinary Designer"
                    className="w-full h-full object-cover grayscale contrast-125 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    loading="eager"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle editorial gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/40 via-transparent to-transparent opacity-60" />
                </div>

                {/* Bottom Frame Label Bar */}
                <div className="bg-[#111111] text-white px-4 py-2.5 flex items-center justify-between text-[11px] font-mono tracking-wider">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#F04432] rounded-full"></span>
                    <span>LOKHONATH K.</span>
                  </div>
                  <span className="text-white/60">PRODUCT DESIGN</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
