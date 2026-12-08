"use client";

import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HomMixAndMatchPromoProps {
  onGetQuote?: (productName?: string) => void;
}

export const HomMixAndMatchPromo: React.FC<HomMixAndMatchPromoProps> = ({
  onGetQuote,
}) => {
  return (
    <section id="mix-and-match" className="py-16 sm:py-24 bg-[#FFF8F1] border-b border-[#F0E5D8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Column: Spacious Editorial Typography */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Eyebrow */}
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#965E44]">
              <span className="w-2 h-2 rounded-full bg-[#965E44]" />
              <span>THE AZ-OG MIX &amp; MATCH EDIT</span>
            </div>

            {/* Headline with Serif Italic Accent */}
            <h2 className="text-4xl sm:text-6xl lg:text-[68px] font-bold text-[#111111] tracking-[-0.03em] leading-[1.05]">
              Buy 2, <span className="font-serif italic font-normal text-[#965E44]">get 1 free.</span>
            </h2>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#555555] font-normal leading-relaxed max-w-lg">
              Mix premium raw makhana, flavoured jars and combos. Choose three eligible products and pay for two. Good crunch looks better together.
            </p>

            {/* CTA & Trust note */}
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <a
                href="#get-quote"
                onClick={(e) => {
                  if (onGetQuote) {
                    e.preventDefault();
                    onGetQuote('Buy 2 Get 1 Free — Mix & Match Wholesale Offer');
                  }
                }}
                className="px-8 py-3.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#1D9F4E] hover:from-[#166534] hover:to-[#15803D] rounded-full transition-all cursor-pointer shadow-[0_8px_22px_rgba(22,163,74,0.3)] hover:shadow-[0_10px_26px_rgba(22,163,74,0.4)] flex items-center gap-2.5 uppercase tracking-wider group"
              >
                <span>Get Quote</span>
                <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <span className="text-xs sm:text-sm text-[#666666] font-medium flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                Direct Farmer Pricing · +91 9667148928
              </span>
            </div>

            {/* Sub-disclaimer */}
            <p className="text-xs text-stone-400 font-normal pt-1">
              One free eligible item per order. Available across retail combos and wholesale bulk orders.
            </p>

          </div>

          {/* Right Column: High-End Promotional Visual Card with Docked Steps */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[32px] overflow-hidden bg-white border border-[#EBE4D8] shadow-xl hover:shadow-2xl transition-all duration-500 group">
              
              {/* Product Visual */}
              <div className="relative aspect-[4/4] overflow-hidden bg-[#F5DEC2] p-4 sm:p-6 flex items-center justify-center">
                <img
                  src="/images/ag-og/WhatsApp%20Image%202026-11-30%20at%2011.08.22%20AM.jpeg"
                  alt="AZ-OG Makhana Special Offer - Buy 2 Get 1 Free"
                  className="w-full h-full object-contain rounded-2xl group-hover:scale-103 transition-transform duration-700 select-none"
                  draggable={false}
                />
              </div>

              {/* Docked 3-Step Bottom Bar */}
              <div className="grid grid-cols-3 border-t border-[#EBE4D8] bg-[#FAF8F5] divide-x divide-[#EBE4D8]">
                <div className="p-3.5 sm:p-5 flex items-center gap-2.5">
                  <span className="text-xs sm:text-sm font-bold text-[#965E44] tabular-nums">01</span>
                  <span className="text-[11px] sm:text-xs font-medium text-[#2A2A2A] leading-tight">Pick any two</span>
                </div>
                <div className="p-3.5 sm:p-5 flex items-center gap-2.5">
                  <span className="text-xs sm:text-sm font-bold text-[#965E44] tabular-nums">02</span>
                  <span className="text-[11px] sm:text-xs font-medium text-[#2A2A2A] leading-tight">Add a third</span>
                </div>
                <div className="p-3.5 sm:p-5 flex items-center gap-2.5">
                  <span className="text-xs sm:text-sm font-bold text-[#965E44] tabular-nums">03</span>
                  <span className="text-[11px] sm:text-xs font-medium text-[#2A2A2A] leading-tight">Lowest-priced free</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
