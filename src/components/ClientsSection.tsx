import React, { useState } from 'react';
import { StarburstIcon } from './StarburstIcon';
import { CLIENTS } from '../data/portfolioData';

export const ClientsSection: React.FC = () => {
  const [hoveredClient, setHoveredClient] = useState<string | null>(null);

  return (
    <section id="clients" className="py-20 md:py-28 border-b border-[#111111]/20 bg-[#F3F1ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-6 mb-12 border-b border-[#111111]/15">
          <div className="flex items-center gap-3">
            <StarburstIcon size={20} />
            <h2 className="font-mono text-xs md:text-sm font-bold tracking-widest uppercase text-[#111111]">
              SELECTED CLIENTS & COLLABORATIONS
            </h2>
          </div>
          <span className="font-mono text-xs text-[#111111]/50">
            SEC. 06 // ROSTER
          </span>
        </div>

        {/* Section Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-mono tracking-widest text-[#F04432] block mb-2 uppercase">
              GLOBAL PARTNERSHIPS
            </span>
            <h3 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#111111]">
              TRUSTED BY RADICAL FOUNDERS
            </h3>
          </div>
          <p className="text-sm text-[#111111]/70 max-w-sm">
            Partnered directly with venture-backed teams and world-class design institutions across North America, Europe, and Asia.
          </p>
        </div>

        {/* 8-Box Monochrome Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-2 border-[#111111] divide-y sm:divide-y-0 sm:divide-x divide-[#111111]">
          {CLIENTS.map((client) => {
            const isHovered = hoveredClient === client.name;
            return (
              <div
                key={client.name}
                onMouseEnter={() => setHoveredClient(client.name)}
                onMouseLeave={() => setHoveredClient(null)}
                className={`p-8 md:p-10 flex flex-col items-center justify-center min-h-[160px] text-center border-b border-[#111111] transition-all duration-300 relative cursor-default group ${
                  isHovered ? 'bg-[#111111] text-white' : 'bg-transparent text-[#111111]'
                }`}
              >
                {/* Visual Icon Mark */}
                <div className={`text-xl mb-3 transition-colors ${isHovered ? 'text-[#F04432]' : 'text-[#111111]/40'}`}>
                  {client.symbol}
                </div>

                {/* Brand Name */}
                <span className="font-display font-bold text-base md:text-lg tracking-wider block mb-1 uppercase">
                  {client.name}
                </span>

                {/* Industry Tag */}
                <span
                  className={`font-mono text-[10px] uppercase tracking-widest transition-colors ${
                    isHovered ? 'text-white/60' : 'text-[#111111]/50'
                  }`}
                >
                  {client.industry}
                </span>

                {/* Hover corner indicator */}
                <div
                  className={`absolute top-2 right-2 text-[10px] font-mono transition-opacity ${
                    isHovered ? 'opacity-100 text-[#F04432]' : 'opacity-0'
                  }`}
                >
                  ✳
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
