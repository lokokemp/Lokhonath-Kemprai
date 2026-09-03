import React, { useState } from 'react';
import { StarburstIcon } from './StarburstIcon';
import { SERVICES } from '../data/portfolioData';
import { ArrowUpRight } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  return (
    <section id="services" className="py-20 md:py-28 border-b border-[#111111]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between pb-6 mb-12 border-b border-[#111111]/15">
          <div className="flex items-center gap-3">
            <StarburstIcon size={20} />
            <h2 className="font-mono text-xs md:text-sm font-bold tracking-widest uppercase text-[#111111]">
              SERVICES & CAPABILITIES
            </h2>
          </div>
          <span className="font-mono text-xs text-[#111111]/50">
            SEC. 05 // EXPERTISE
          </span>
        </div>

        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-xs font-mono tracking-widest text-[#F04432] block mb-2 uppercase">
              HOLISTIC DIGITAL PRACTICE
            </span>
            <h3 className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-[#111111]">
              HOW WE COLLABORATE
            </h3>
          </div>
          <p className="text-base text-[#111111]/70 max-w-md">
            From zero-to-one design architecture to high-fidelity production interactions, engineered for uncompromising brands.
          </p>
        </div>

        {/* 6-box Bordered Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-2 border-[#111111] divide-y md:divide-y-0 md:divide-x divide-[#111111]">
          {SERVICES.map((service, index) => {
            const isHovered = hoveredService === service.number;
            return (
              <div
                key={service.number}
                onMouseEnter={() => setHoveredService(service.number)}
                onMouseLeave={() => setHoveredService(null)}
                className={`p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group cursor-default border-b border-[#111111] ${
                  isHovered ? 'bg-[#111111] text-white' : 'bg-[#F3F1ED] text-[#111111]'
                }`}
              >
                <div>
                  {/* Top Bar: Number & Starburst */}
                  <div className="flex items-center justify-between font-mono text-xs mb-8">
                    <span className={`font-bold transition-colors ${isHovered ? 'text-[#F04432]' : 'text-[#111111]/50'}`}>
                      {service.number} // CAPABILITY
                    </span>
                    <span className={`transition-transform duration-500 ${isHovered ? 'rotate-90' : 'opacity-0'}`}>
                      <StarburstIcon size={14} color="#F04432" />
                    </span>
                  </div>

                  {/* Service Title */}
                  <h4
                    className={`font-display font-bold text-xl md:text-2xl tracking-tight mb-4 transition-colors ${
                      isHovered ? 'text-white' : 'text-[#111111]'
                    }`}
                  >
                    {service.title}
                  </h4>

                  {/* Description */}
                  <p
                    className={`text-sm leading-relaxed mb-8 transition-colors ${
                      isHovered ? 'text-white/80' : 'text-[#111111]/70'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>

                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-6 border-t border-[#111111]/15 group-hover:border-white/20">
                    {service.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className={`text-[11px] font-mono px-2.5 py-1 transition-colors ${
                          isHovered
                            ? 'bg-white/10 text-white/90 border border-white/20'
                            : 'bg-[#111111]/5 text-[#111111]/80 border border-[#111111]/10'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Red Accent Line */}
                <div
                  className={`absolute bottom-0 left-0 right-0 h-1.5 bg-[#F04432] transition-transform duration-300 ${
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
