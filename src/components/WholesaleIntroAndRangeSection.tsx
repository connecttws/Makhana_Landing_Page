"use client";

import React from 'react';
import {
  Leaf,
  Award,
  Package,
  Truck,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Briefcase,
  Layers,
} from 'lucide-react';

interface WholesaleIntroAndRangeSectionProps {
  onGetQuote?: (productName?: string) => void;
}

const HIGHLIGHTS = [
  {
    label: 'Direct Farmer Sourcing',
    icon: Leaf,
  },
  {
    label: 'Premium Grade 6+ Makhana',
    icon: Award,
  },
  {
    label: 'Bulk & Custom Packaging Options',
    icon: Package,
  },
  {
    label: 'Wholesale Supply Across India',
    icon: Truck,
  },
];

const FLAVOUR_TAGS = [
  'Peri Peri',
  'Cream & Onion',
  'Achari Mango',
  'Pudina Masala',
  'Himalayan Salt & Pepper',
];

const RANGE_ITEMS = [
  {
    num: '01',
    title: 'Premium Raw Makhana',
    description:
      "Carefully selected, natural and unroasted makhana sourced from Bihar. Available in premium grades and bulk quantities for retailers, distributors and food businesses.",
    icon: Leaf,
    bgTint: 'bg-[#FDFBF7]',
    borderTint: 'border-[#EDE4D8]',
    flavours: null as string[] | null,
  },
  {
    num: '02',
    title: 'Flavoured Makhana',
    description:
      'A range of ready-to-sell flavoured makhana, roasted in olive oil and seasoned with popular flavours.',
    icon: Sparkles,
    bgTint: 'bg-[#F8FAF7]',
    borderTint: 'border-[#DCECE0]',
    flavours: FLAVOUR_TAGS,
  },
  {
    num: '03',
    title: 'Bulk Makhana Supply',
    description:
      'Bulk sourcing solutions for wholesalers, supermarkets, distributors, dry fruit stores and food manufacturers.',
    icon: Briefcase,
    bgTint: 'bg-[#FAF6F0]',
    borderTint: 'border-[#ECE2D4]',
    flavours: null as string[] | null,
  },
  {
    num: '04',
    title: 'Private Label & Custom Packaging',
    description:
      'Looking to launch your own makhana brand? Explore private-label and customised packaging opportunities with AZ-OG Makhana.',
    icon: Layers,
    bgTint: 'bg-[#F2F8F4]',
    borderTint: 'border-[#D7ECDD]',
    flavours: null as string[] | null,
  },
];

export const WholesaleIntroAndRangeSection: React.FC<
  WholesaleIntroAndRangeSectionProps
> = ({ onGetQuote }) => {
  const triggerQuote = (e: React.MouseEvent, itemLabel: string) => {
    if (onGetQuote) {
      e.preventDefault();
      onGetQuote(itemLabel);
    }
  };

  return (
    <section
      id="wholesale-overview"
      className="py-14 sm:py-20 lg:py-24 bg-[#FFF8F1] border-b border-[#F0E5D8]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16 sm:space-y-20">
        
        {/* Part 1: Wholesale H1 Value Proposition */}
        <div className="rounded-[28px] sm:rounded-[34px] bg-white border border-[#E8DFD3] shadow-[0_14px_40px_rgba(21,128,61,0.06)] px-6 py-10 sm:px-12 sm:py-14 text-center space-y-8 relative overflow-hidden">
          <div className="space-y-4 max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DCFCE7] border border-[#BBF7D0] text-xs font-bold uppercase tracking-[0.18em] text-[#15803D]">
              <Sparkles className="w-3.5 h-3.5 text-[#15803D]" />
              <span>AZ-OG MAKHANA · B2B &amp; BULK SUPPLY</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-[#111111] tracking-[-0.03em] leading-[1.1]">
              Wholesale Premium Makhana,{' '}
              <span className="font-serif italic font-normal text-[#15803D]">
                Direct from Farms
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#555555] font-normal leading-relaxed max-w-3xl mx-auto">
              Source premium-quality raw and flavoured makhana directly from Bihar&apos;s traditional farming communities. AZ-OG Makhana offers bulk supply solutions for retailers, distributors, wholesalers, food brands and businesses across India.
            </p>
          </div>

          {/* 4 Key Wholesale Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 max-w-5xl mx-auto">
            {HIGHLIGHTS.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-[#FAF7F2] border border-[#EAE0D3] text-left"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#ECFDF3] border border-[#BBF7D0] flex items-center justify-center shrink-0">
                    <IconComp className="w-4.5 h-4.5 text-[#15803D]" />
                  </div>
                  <span className="text-xs sm:text-[13px] font-semibold text-[#1E2923] leading-snug">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Primary CTA: Get Quote */}
          <div>
            <a
              href="#get-quote"
              onClick={(e) =>
                triggerQuote(e, 'Wholesale Premium Makhana — Direct from Farms')
              }
              className="inline-flex items-center justify-center gap-2.5 px-9 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#1D9F4E] hover:from-[#166534] hover:to-[#15803D] rounded-full transition-all cursor-pointer shadow-[0_8px_22px_rgba(22,163,74,0.3)] hover:shadow-[0_10px_26px_rgba(22,163,74,0.4)] hover:-translate-y-0.5 group"
            >
              <span>Get Quote</span>
              <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Part 2: Explore Our Wholesale Makhana Range */}
        <div className="space-y-10 sm:space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#965E44]">
              <span className="w-2 h-2 rounded-full bg-[#965E44]" />
              <span>OUR WHOLESALE PORTFOLIO</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#111111] tracking-[-0.03em] leading-tight">
              Explore Our Wholesale{' '}
              <span className="font-serif italic font-normal text-[#965E44]">
                Makhana Range
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#555555] font-normal leading-relaxed">
              Premium makhana products for businesses seeking consistent quality, reliable sourcing, and flexible bulk purchasing options.
            </p>
          </div>

          {/* 4 Numbered Range Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {RANGE_ITEMS.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.num}
                  className={`p-7 sm:p-8 rounded-[26px] ${item.bgTint} border ${item.borderTint} shadow-xs hover:shadow-xl hover:border-[#15803D]/40 transition-all duration-300 flex flex-col justify-between group`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E5DDD2] text-xs font-bold text-[#15803D] tabular-nums shadow-2xs">
                        {item.num}
                      </span>

                      <div className="w-11 h-11 rounded-2xl bg-white border border-[#E5DDD2] flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
                        <IconComp className="w-5 h-5 text-[#15803D]" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl sm:text-2xl font-bold text-[#111111] group-hover:text-[#15803D] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#555555] leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </div>

                    {/* Available Flavours List for 02. Flavoured Makhana */}
                    {item.flavours && (
                      <div className="pt-2 space-y-2">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#15803D]">
                          Available Flavours:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {item.flavours.map((flavour) => (
                            <span
                              key={flavour}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#DCECE0] text-xs font-medium text-[#1E2923] shadow-2xs"
                            >
                              <CheckCircle2 className="w-3 h-3 text-[#15803D] shrink-0" />
                              <span>{flavour}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#EAE0D3]/80">
                    <a
                      href="#get-quote"
                      onClick={(e) => triggerQuote(e, item.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#15803D] hover:text-[#14532D] transition-colors cursor-pointer group/link"
                    >
                      <span>Enquire for {item.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA: Discuss Your Requirements */}
          <div className="text-center pt-2">
            <a
              href="#get-quote"
              onClick={(e) =>
                triggerQuote(e, 'Wholesale Makhana Range — Custom Requirement')
              }
              className="inline-flex items-center justify-center gap-2.5 px-9 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#1D9F4E] hover:from-[#166534] hover:to-[#15803D] rounded-full transition-all cursor-pointer shadow-[0_8px_22px_rgba(22,163,74,0.3)] hover:shadow-[0_10px_26px_rgba(22,163,74,0.4)] hover:-translate-y-0.5 group"
            >
              <span>Discuss Your Requirements</span>
              <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
