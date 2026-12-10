"use client";

import React from 'react';
import {
  Award,
  MapPin,
  Sparkles,
  PackageCheck,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

interface BulkChallengesSectionProps {
  onGetQuote?: (productName?: string) => void;
}

const KEY_HIGHLIGHTS = [
  {
    label: 'Premium Grade 6+ Makhana',
    icon: Award,
  },
  {
    label: 'Direct Sourcing from Bihar',
    icon: MapPin,
  },
  {
    label: 'Raw & Flavoured Makhana',
    icon: Sparkles,
  },
  {
    label: 'Bulk Supply & Wholesale Orders',
    icon: PackageCheck,
  },
];

export const BulkChallengesSection: React.FC<BulkChallengesSectionProps> = ({
  onGetQuote,
}) => {
  const handleQuoteClick = (e: React.MouseEvent) => {
    if (onGetQuote) {
      e.preventDefault();
      onGetQuote('Bulk Makhana Sourcing & Supply');
    }
  };

  return (
    <section
      id="bulk-solutions"
      className="py-12 sm:py-24 bg-[#FFF8F1] border-b border-[#F0E5D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="sm:rounded-[34px] sm:bg-white sm:border sm:border-[#E8DFD3] sm:shadow-[0_14px_45px_rgba(21,128,61,0.06)] p-0 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: H1 Problem-Solution Copy & Get Quote CTA */}
          <div className="lg:col-span-7 space-y-6 flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#DCFCE7] border border-[#BBF7D0] text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#15803D]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#15803D]" />
              <span>RELIABLE B2B SOURCING PARTNER</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111111] tracking-[-0.03em] leading-[1.12]">
              Facing Quality, Storage &amp; Supply Challenges{' '}
              <span className="font-serif italic font-normal text-[#15803D]">
                When Buying Makhana in Bulk?
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#555555] font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              AZ-OG Makhana makes bulk sourcing easier by offering premium-quality makhana directly from Bihar at competitive wholesale prices. We help businesses overcome sourcing challenges with quality products, bulk supply and private-label options to build their own makhana brand.
            </p>

            <div className="pt-2 flex justify-center lg:justify-start w-full">
              <a
                href="#get-quote"
                onClick={handleQuoteClick}
                className="inline-flex items-center justify-center gap-2.5 px-9 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#1D9F4E] hover:from-[#166534] hover:to-[#15803D] rounded-full transition-all cursor-pointer shadow-[0_8px_22px_rgba(22,163,74,0.3)] hover:shadow-[0_10px_26px_rgba(22,163,74,0.4)] hover:-translate-y-0.5 group"
              >
                <span>Get Quote</span>
                <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column: Key Highlights Panel */}
          <div className="lg:col-span-5">
            <div className="rounded-[20px] sm:rounded-[24px] bg-white sm:bg-[#FAF7F2] border border-[#EAE0D3] p-5 sm:p-7 space-y-5">
              <div className="border-b border-[#E7DDD0] pb-3.5 text-center lg:text-left">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#965E44]">
                  KEY HIGHLIGHTS
                </p>
                <h2 className="text-lg sm:text-xl font-bold text-[#111111] mt-1">
                  Why Businesses Choose AZ-OG
                </h2>
              </div>

              <div className="space-y-3">
                {KEY_HIGHLIGHTS.map((item) => {
                  const IconComp = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-[#EDE4D8] hover:border-[#15803D]/40 transition-all shadow-2xs group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#ECFDF3] border border-[#BBF7D0] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <IconComp className="w-4.5 h-4.5 text-[#15803D]" />
                      </div>
                      <span className="text-sm font-bold text-[#111111] group-hover:text-[#15803D] transition-colors">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
