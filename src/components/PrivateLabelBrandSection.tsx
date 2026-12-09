"use client";

import React from 'react';
import {
  ShoppingBag,
  Award,
  Tag,
  Store,
  ArrowRight,
  Sparkles,
  Layers,
} from 'lucide-react';

interface PrivateLabelBrandSectionProps {
  onStartBrand?: (productName?: string) => void;
}

const BRAND_STEPS = [
  {
    num: '01',
    title: 'Buy at Wholesale Prices',
    description:
      'Source premium-quality raw and flavoured makhana in bulk at competitive prices.',
    icon: ShoppingBag,
    bgTint: 'bg-[#FDFBF7]',
    borderTint: 'border-[#EDE4D8]',
  },
  {
    num: '02',
    title: 'Create Your Own Brand',
    description:
      'Choose your business name and develop your own identity in the makhana market.',
    icon: Award,
    bgTint: 'bg-[#F8FAF7]',
    borderTint: 'border-[#DCECE0]',
  },
  {
    num: '03',
    title: 'Custom Branding & Labelling',
    description:
      'Get your own brand name and labels on product packaging to build your unique identity.',
    icon: Tag,
    bgTint: 'bg-[#FAF6F0]',
    borderTint: 'border-[#ECE2D4]',
  },
  {
    num: '04',
    title: 'Pack & Sell Your Products',
    description:
      'Sell your branded makhana through grocery stores, supermarkets, dry fruit shops, local retailers and online platforms.',
    icon: Store,
    bgTint: 'bg-[#F2F8F4]',
    borderTint: 'border-[#D7ECDD]',
  },
];

export const PrivateLabelBrandSection: React.FC<
  PrivateLabelBrandSectionProps
> = ({ onStartBrand }) => {
  const handleCtaClick = (e: React.MouseEvent) => {
    if (onStartBrand) {
      e.preventDefault();
      onStartBrand('Private Label & Own Brand Makhana');
    }
  };

  return (
    <section
      id="start-your-brand"
      className="py-16 sm:py-24 bg-[#FFF8F1] border-b border-[#F0E5D8]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Main Framed Container */}
        <div className="rounded-[28px] sm:rounded-[34px] bg-white border border-[#E8DFD3] shadow-[0_14px_45px_rgba(21,128,61,0.06)] p-7 sm:p-12 lg:p-14 space-y-12">
          
          {/* Editorial Intro Header */}
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DCFCE7] border border-[#BBF7D0] text-xs font-bold uppercase tracking-[0.18em] text-[#15803D]">
              <Layers className="w-3.5 h-3.5 text-[#15803D]" />
              <span>PRIVATE LABEL &amp; OWN BRAND</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#111111] tracking-[-0.03em] leading-tight">
              Start Your Own Makhana Brand{' '}
              <span className="font-serif italic font-normal text-[#15803D]">
                with AZ-OG Makhana
              </span>
            </h2>

            <div className="space-y-3 text-sm sm:text-base text-[#555555] font-normal leading-relaxed max-w-3xl mx-auto pt-1">
              <p>
                Starting a makhana business is now easier with AZ-OG Makhana. Get premium-quality makhana sourced directly from Bihar at competitive wholesale prices. Purchase in bulk, create your own brand and sell makhana under your business name.
              </p>
              <p>
                Whether you want to start a new business or expand your existing product range, we help you source makhana for your business requirements. You can choose your products, customise your packaging, add your own brand name and label, and sell them in the market as your own brand.
              </p>
            </div>
          </div>

          {/* Sub-heading & 4 Steps Grid */}
          <div className="space-y-8 pt-4 border-t border-[#F2ECE3]">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#965E44]">
                <Sparkles className="w-3.5 h-3.5 text-[#965E44]" />
                <span>4 SIMPLE STEPS</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
                How Can You Start Your Own Makhana Business?
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
              {BRAND_STEPS.map((step) => {
                const IconComp = step.icon;
                return (
                  <div
                    key={step.num}
                    className={`p-6 sm:p-7 rounded-[24px] ${step.bgTint} border ${step.borderTint} flex flex-col justify-between shadow-2xs hover:shadow-lg hover:border-[#15803D]/40 transition-all duration-300 group hover:-translate-y-1`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-white border border-[#E5DDD2] text-xs font-bold text-[#15803D] tabular-nums">
                          {step.num}
                        </span>
                        <div className="w-10 h-10 rounded-xl bg-white border border-[#EBE4D8] flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
                          <IconComp className="w-5 h-5 text-[#15803D]" />
                        </div>
                      </div>

                      <h4 className="text-base sm:text-lg font-bold text-[#111111] group-hover:text-[#15803D] transition-colors leading-snug">
                        {step.title}
                      </h4>

                      <p className="text-xs sm:text-[13.5px] text-[#555555] leading-relaxed font-normal mt-2.5">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Primary Green CTA */}
          <div className="text-center pt-2">
            <a
              href="#get-quote"
              onClick={handleCtaClick}
              className="inline-flex items-center justify-center gap-2.5 px-9 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#1D9F4E] hover:from-[#166534] hover:to-[#15803D] rounded-full transition-all cursor-pointer shadow-[0_8px_22px_rgba(22,163,74,0.3)] hover:shadow-[0_10px_26px_rgba(22,163,74,0.4)] hover:-translate-y-0.5 group"
            >
              <span>Start Your Own Brand</span>
              <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
