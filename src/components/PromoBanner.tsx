"use client";

import React from 'react';
import { Sparkles } from 'lucide-react';

interface PromoBannerProps {
  onGetQuote?: () => void;
}

const ANNOUNCEMENTS = [
  'WHOLESALE PREMIUM MAKHANA • DIRECT FROM BIHAR FARMS',
  'GRADE 6+ JUMBO RAW & FLAVOURED MAKHANA',
  'BULK SUPPLY & PRIVATE LABEL PACKAGING ACROSS INDIA',
  'FOR DISTRIBUTORS, RETAILERS, SUPERMARKETS & FOOD BRANDS',
  'REQUEST YOUR CUSTOM WHOLESALE QUOTE TODAY',
];

export const PromoBanner: React.FC<PromoBannerProps> = ({ onGetQuote }) => {
  const handleClick = (e: React.MouseEvent) => {
    if (onGetQuote) {
      e.preventDefault();
      onGetQuote();
    }
  };

  return (
    <div
      className="w-full max-w-full overflow-hidden bg-gradient-to-r from-[#1FA34F] via-[#25B359] to-[#1FA34F] text-white text-[11.5px] sm:text-[12.5px] py-2 border-b border-[#198E44] font-sans tracking-[0.08em]"
      style={{ contain: 'paint' }}
    >
      <a
        href="#get-quote"
        onClick={handleClick}
        className="block w-full overflow-hidden cursor-pointer focus:outline-none"
        aria-label="Wholesale Premium Makhana — Request Your Custom Quote"
      >
        <div className="animate-announcement-marquee items-center whitespace-nowrap">
          {[0, 1].map((dupIndex) => (
            <div key={dupIndex} className="flex items-center shrink-0">
              {ANNOUNCEMENTS.map((item, idx) => (
                <span
                  key={`${dupIndex}-${idx}`}
                  className="inline-flex items-center gap-3 px-6 font-semibold uppercase text-white"
                >
                  <Sparkles className="w-3.5 h-3.5 text-white/90 shrink-0" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </a>
    </div>
  );
};
