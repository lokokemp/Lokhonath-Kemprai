import React, { useState } from 'react';
import { StarburstIcon } from './StarburstIcon';
import { EDUCATION } from '../data/portfolioData';
import { GraduationCap, MapPin, Calendar, CheckCircle2, ChevronDown } from 'lucide-react';
import { EducationItem } from '../types';

export const EducationSection: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [openMobileItems, setOpenMobileItems] = useState<Record<string, boolean>>({
    [EDUCATION[0]?.id || '']: true,
  });

  const toggleItem = (id: string) => {
    setOpenMobileItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="education" className="py-16 md:py-24 border-b border-[#111111]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Subtitle */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-mono tracking-widest text-[#F04432] block mb-1 uppercase">
              ACADEMIC BACKGROUND
            </span>
            <h3 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#111111]">
              EDUCATION
            </h3>
          </div>
          <p className="text-sm text-[#111111]/70 max-w-sm font-mono">
            Formal training in interaction design, visual communication systems, and cognitive ergonomics.
          </p>
        </div>

        {/* 2-Card Compact Grid - Full grid on Desktop, Dropdown toggle on Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-2 border-[#111111]">
          {EDUCATION.map((item: EducationItem, idx: number) => {
            const isHovered = hoveredId === item.id;
            const isFirst = idx === 0;
            const isOpenOnMobile = !!openMobileItems[item.id];

            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`p-5 sm:p-7 md:p-9 flex flex-col justify-between transition-colors duration-300 relative cursor-default ${
                  !isFirst ? 'border-t md:border-t-0 md:border-l border-[#111111]' : ''
                } ${
                  isHovered ? 'md:bg-[#111111] md:text-white' : 'bg-[#F3F1ED] text-[#111111]'
                }`}
              >
                <div>
                  {/* Tappable Header on Phone (Dropdown toggle trigger), Static on Desktop */}
                  <div
                    onClick={() => toggleItem(item.id)}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpenOnMobile}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleItem(item.id);
                      }
                    }}
                    className="cursor-pointer md:cursor-default select-none focus:outline-none"
                  >
                    {/* Meta Bar */}
                    <div className="flex items-center justify-between font-mono text-xs mb-3 md:mb-5">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold transition-colors ${isHovered ? 'md:text-[#F04432]' : 'text-[#111111]/60'}`}>
                          {item.number} // {item.id === 'edu-master' ? 'POSTGRADUATE' : 'UNDERGRADUATE'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-[#F04432] flex items-center gap-1 font-bold">
                          <Calendar size={13} className="shrink-0" />
                          {item.period}
                        </span>
                        {/* Mobile-only toggle indicator badge */}
                        <span className="md:hidden w-6 h-6 bg-[#111111] text-white flex items-center justify-center transition-transform duration-300">
                          <ChevronDown
                            size={14}
                            className={`transition-transform duration-300 ${isOpenOnMobile ? 'rotate-180 text-[#F04432]' : 'text-white'}`}
                          />
                        </span>
                      </div>
                    </div>

                    {/* Degree Title */}
                    <div className="flex items-start justify-between gap-3">
                      <h4
                        className={`font-display font-black text-xl sm:text-2xl md:text-3xl tracking-tight mb-1.5 transition-colors ${
                          isHovered ? 'md:text-white' : 'text-[#111111]'
                        }`}
                      >
                        {item.degree}
                      </h4>
                    </div>

                    {/* Phone-only preview line with Institution */}
                    <div className="text-xs font-mono text-[#111111]/70 mb-2 md:hidden pt-1 border-t border-[#111111]/10">
                      <span className="font-semibold text-[#111111]">{item.institution}</span>
                    </div>
                  </div>

                  {/* Collapsible Details Body on Phone, Always Visible on Desktop (md:block) */}
                  <div
                    className={`${
                      isOpenOnMobile ? 'block' : 'hidden'
                    } md:block pt-3 md:pt-0 mt-2 md:mt-0 transition-all`}
                  >
                    {/* Field of study */}
                    <p
                      className={`font-medium text-base sm:text-lg mb-4 transition-colors ${
                        isHovered ? 'md:text-[#F04432]' : 'text-[#111111]/90'
                      }`}
                    >
                      {item.field}
                    </p>

                    {/* Institution & Location */}
                    <div className="space-y-1.5 mb-5 text-xs font-mono">
                      <div className="hidden md:flex items-center gap-2">
                        <GraduationCap size={15} className={isHovered ? 'md:text-white/60' : 'text-[#111111]/50'} />
                        <span className={`font-semibold ${isHovered ? 'md:text-white' : 'text-[#111111]'}`}>
                          {item.institution}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px]">
                        <MapPin size={13} className={isHovered ? 'md:text-white/50' : 'text-[#111111]/40'} />
                        <span className={isHovered ? 'md:text-white/70' : 'text-[#111111]/60'}>{item.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p
                      className={`text-sm leading-relaxed mb-5 transition-colors ${
                        isHovered ? 'md:text-white/80' : 'text-[#111111]/70'
                      }`}
                    >
                      {item.description}
                    </p>

                    {/* Key highlight bullet */}
                    {item.highlights && item.highlights.length > 0 && (
                      <div className="mb-6">
                        <div
                          className={`text-xs flex items-start gap-2 leading-relaxed transition-colors ${
                            isHovered ? 'md:text-white/90' : 'text-[#111111]/85'
                          }`}
                        >
                          <CheckCircle2 size={14} className="text-[#F04432] shrink-0 mt-0.5" />
                          <span>{item.highlights[0]}</span>
                        </div>
                      </div>
                    )}

                    {/* Skills tags */}
                    <div className="pt-4 border-t border-[#111111]/15 group-hover:border-white/20">
                      <div className="flex flex-wrap gap-1.5">
                        {item.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className={`text-[11px] font-mono px-2.5 py-1 transition-colors ${
                              isHovered
                                ? 'md:bg-white/10 md:text-white/90 md:border-white/20 bg-[#111111]/5 text-[#111111]/80 border border-[#111111]/10'
                                : 'bg-[#111111]/5 text-[#111111]/80 border border-[#111111]/10'
                            }`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom red line indicator on hover (desktop only) */}
                <div
                  className={`hidden md:block absolute bottom-0 left-0 right-0 h-1 bg-[#F04432] transition-transform duration-300 ${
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
