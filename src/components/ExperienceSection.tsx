import React, { useState } from 'react';
import { StarburstIcon } from './StarburstIcon';
import { EXPERIENCES } from '../data/portfolioData';
import { MapPin, Calendar } from 'lucide-react';
import { ExperienceItem } from '../types';

export const ExperienceSection: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="experience" className="py-20 md:py-28 border-b border-[#111111]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Headline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-xs font-mono tracking-widest text-[#F04432] block mb-2 uppercase">
              PROFESSIONAL TRAJECTORY
            </span>
            <h3 className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-[#111111]">
              WORK EXPERIENCE
            </h3>
          </div>
          <p className="text-base text-[#111111]/70 max-w-md leading-relaxed">
            Hands-on experience across digital product design, campus web platforms, and large-scale mechanical engineering workflows.
          </p>
        </div>

        {/* Experience Rows / Cards */}
        <div className="border-2 border-[#111111] divide-y divide-[#111111]">
          {EXPERIENCES.map((exp: ExperienceItem) => {
            const isHovered = hoveredId === exp.id;

            return (
              <div
                key={exp.id}
                onMouseEnter={() => setHoveredId(exp.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`p-6 sm:p-10 transition-colors duration-300 relative overflow-hidden group cursor-default ${
                  isHovered ? 'bg-[#111111] text-white' : 'bg-transparent text-[#111111]'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                  {/* Left Column: Number, Type, Period, Company */}
                  <div className="lg:col-span-4 flex flex-col justify-between">
                    <div>
                      {/* Top Meta Line */}
                      <div className="flex items-center gap-2 mb-3">
                        <span className={`font-mono text-xs font-bold transition-colors ${
                          isHovered ? 'text-[#F04432]' : 'text-[#111111]/50'
                        }`}>
                          {exp.number} // {exp.type}
                        </span>
                        {exp.current && (
                          <span className={`text-[10px] px-2 py-0.5 font-mono uppercase tracking-wider font-bold ${
                            isHovered
                              ? 'bg-[#F04432] text-white'
                              : 'bg-[#111111] text-white'
                          }`}>
                            CURRENT
                          </span>
                        )}
                      </div>

                      {/* Company Name */}
                      <h4 className={`font-display font-bold text-xl sm:text-2xl mb-2 transition-colors ${
                        isHovered ? 'text-white' : 'text-[#111111]'
                      }`}>
                        {exp.company}
                      </h4>

                      {/* Period & Location */}
                      <div className="space-y-1.5 text-xs font-mono">
                        <div className="flex items-center gap-2">
                          <Calendar size={13} className={isHovered ? 'text-[#F04432]' : 'text-[#F04432]'} />
                          <span className={isHovered ? 'text-white/90' : 'text-[#111111]/80'}>
                            {exp.period}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={13} className={isHovered ? 'text-white/50' : 'text-[#111111]/40'} />
                          <span className={isHovered ? 'text-white/70' : 'text-[#111111]/60'}>
                            {exp.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Middle Column: Role Title, Description & Achievements */}
                  <div className="lg:col-span-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <h5 className={`font-display font-black text-2xl sm:text-3xl tracking-tight transition-colors ${
                          isHovered ? 'text-white' : 'text-[#111111]'
                        }`}>
                          {exp.role}
                        </h5>
                        <span className={`transition-transform duration-500 shrink-0 ${isHovered ? 'rotate-90' : 'opacity-0'}`}>
                          <StarburstIcon size={16} color="#F04432" />
                        </span>
                      </div>

                      <p className={`text-sm sm:text-base leading-relaxed mb-5 transition-colors ${
                        isHovered ? 'text-white/80' : 'text-[#111111]/70'
                      }`}>
                        {exp.description}
                      </p>

                      {/* Key Achievements */}
                      <div className="space-y-2 mb-6">
                        <span className={`block font-mono text-[10px] tracking-widest uppercase ${
                          isHovered ? 'text-white/50' : 'text-[#111111]/50'
                        }`}>
                          KEY IMPACT & CONTRIBUTIONS
                        </span>
                        <ul className="space-y-1.5">
                          {exp.achievements.map((ach, aIdx) => (
                            <li
                              key={aIdx}
                              className={`text-xs sm:text-sm flex items-start gap-2.5 leading-relaxed transition-colors ${
                                isHovered ? 'text-white/90' : 'text-[#111111]/85'
                              }`}
                            >
                              <span className="text-[#F04432] font-mono select-none mt-0.5">✳</span>
                              <span>{ach}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Skill Tags */}
                    <div className="pt-4 border-t border-[#111111]/15 group-hover:border-white/20">
                      <div className="flex flex-wrap gap-1.5">
                        {exp.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className={`text-[11px] font-mono px-2.5 py-1 transition-colors ${
                              isHovered
                                ? 'bg-white/10 text-white/90 border border-white/20'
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

                {/* Bottom Red Accent Line */}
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
