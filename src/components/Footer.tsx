import React from 'react';
import { StarburstIcon } from './StarburstIcon';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { DESIGNER_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111111] text-white pt-16 pb-12 border-t-2 border-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/15">
          {/* Col 1: Brand & Bio */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-display font-black text-2xl tracking-tight text-white">
                LOKHO.
              </span>
              <StarburstIcon size={18} color="#F04432" />
            </div>
            <p className="text-sm text-white/70 max-w-sm leading-relaxed mb-6 font-normal">
              A studio practice dedicated to computational typography, radical visual tension, and enduring digital product craft.
            </p>
            <div className="font-mono text-xs text-white/50 space-y-1">
              <p>ASSAM // 26.2006° N, 92.9376° E</p>
              <p>ALL INQUIRIES: {DESIGNER_INFO.email}</p>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#F04432] mb-4">
              INDEX / NAVIGATION
            </h4>
            <ul className="space-y-2.5 font-mono text-xs text-white/70">
              <li>
                <a href="#work" className="hover:text-white transition-colors">01 // PORTFOLIO</a>
              </li>
              <li>
                <a href="#education" className="hover:text-white transition-colors">02 // EDUCATION</a>
              </li>
              <li>
                <a href="#experience" className="hover:text-white transition-colors">03 // EXPERIENCE</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">04 // ABOUT</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">05 // CONTACT</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Social Links & Back to Top */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#F04432] mb-4">
                FOUNDRIES & NETWORKS
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono text-white/80">
                {Object.entries(DESIGNER_INFO.social).map(([net, url]) => (
                  <a
                    key={net}
                    href={url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hover:text-[#F04432] transition-colors flex items-center gap-1 uppercase"
                  >
                    <span>{net}</span>
                    <ArrowUpRight size={12} />
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={scrollToTop}
                className="group flex items-center gap-3 px-5 py-3 border border-white/20 hover:border-white text-xs font-mono font-bold tracking-widest uppercase hover:bg-white hover:text-[#111111] transition-all duration-300 cursor-pointer w-full sm:w-auto justify-center"
              >
                <span>BACK TO TOP</span>
                <ArrowUp size={14} className="transition-transform group-hover:-translate-y-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright and technical colophon */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-white/50">
          <p>© {new Date().getFullYear()} SØREN K. BARTHOLD. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F04432]"></span>
            <span>DESIGNED & CODED WITH SWISS EDITORIAL PRECISION</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
