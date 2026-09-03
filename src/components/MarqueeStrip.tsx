import React from 'react';
import { StarburstIcon } from './StarburstIcon';
import { MARQUEE_ITEMS } from '../data/portfolioData';

export const MarqueeStrip: React.FC = () => {
  // Duplicate array 4 times to ensure seamless infinite looping
  const repeatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="bg-[#111111] text-white py-4 md:py-5 border-y-2 border-[#111111] overflow-hidden select-none"
      aria-hidden="true"
    >
      <div className="animate-marquee-smooth flex items-center">
        {repeatedItems.map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center shrink-0">
            <span className="font-display font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl tracking-wider text-white px-4 md:px-6">
              {item}
            </span>
            <span className="inline-flex items-center justify-center shrink-0 px-2 text-[#F04432]">
              <StarburstIcon size={18} color="#F04432" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
