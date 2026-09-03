import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 border-b border-[#111111]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Big Statement & Visual Accent */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-[52px] leading-[1.05] tracking-tight text-[#111111] mb-8">
                DESIGNING WITH INTENT.
                <br />
                SHAPING EXPERIENCES
                <br />
                THAT CONNECT.
              </h2>
              <div className="w-16 h-1 bg-[#F04432] mb-8" />
              <p className="text-lg md:text-xl font-medium text-[#111111]/90 leading-relaxed max-w-lg">
                I’m a multidisciplinary designer who blends strategy, visual language, and interaction to craft thoughtful digital experiences.
              </p>
            </div>
          </div>

          {/* Right Column: In-depth Editorial Copy */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="space-y-6 text-base md:text-lg text-[#111111]/80 leading-relaxed font-normal">
              <p>
                I believe good design is more than how it looks—it’s how it works, feels, and communicates. My approach is rooted in clarity, curiosity, and a deep respect for the people behind every product. I design with purpose, detail, and a desire to create work that leaves a lasting impact.
              </p>
              <p>
                From building brand identities and digital systems to designing interfaces that feel intuitive and engaging, I enjoy working across disciplines and scales. Whether I’m designing a single screen or an entire ecosystem, I focus on solving real problems with elegant, human-centered design.
              </p>
            </div>

            {/* Action Link */}
            <div className="mt-10 flex items-center justify-between pt-6 border-t border-[#111111]/20">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 text-xs font-bold font-mono tracking-widest text-[#111111] hover:text-[#F04432] transition-colors"
              >
                <span>INQUIRE ABOUT DESIGN PARTNERSHIP</span>
                <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <span className="text-xs font-mono text-[#111111]/40">EST. 2018</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
