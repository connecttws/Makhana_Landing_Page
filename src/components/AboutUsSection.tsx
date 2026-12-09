"use client";

import React from 'react';
import {
  MapPin,
  Award,
  Package,
  HeartHandshake,
  Layers,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface AboutUsSectionProps {
  onGetQuote?: (productName?: string) => void;
}

const BUSINESS_FOCUS_ITEMS = [
  {
    title: 'Sourcing from Bihar',
    description:
      'Makhana sourced from an established makhana-producing region.',
    icon: MapPin,
  },
  {
    title: 'Product Selection',
    description:
      'Raw and flavoured makhana varieties for different market requirements.',
    icon: Award,
  },
  {
    title: 'Wholesale Supply',
    description:
      'Bulk purchasing options for traders, distributors and retailers.',
    icon: Package,
  },
  {
    title: 'Business Partnerships',
    description:
      'Working with businesses interested in long-term sourcing relationships.',
    icon: HeartHandshake,
  },
  {
    title: 'Private Label Solutions',
    description:
      'Packaging opportunities for businesses looking to develop their own makhana brand.',
    icon: Layers,
  },
];

export const AboutUsSection: React.FC<AboutUsSectionProps> = ({
  onGetQuote,
}) => {
  const handleQuoteClick = (e: React.MouseEvent) => {
    if (onGetQuote) {
      e.preventDefault();
      onGetQuote('Wholesale & Business Partnership Enquiry');
    }
  };

  return (
    <section
      id="about-us"
      className="py-16 sm:py-24 bg-[#FFF8F1] border-b border-[#F0E5D8]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: About Us Narrative & CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#965E44]">
                <span className="w-2 h-2 rounded-full bg-[#965E44]" />
                <span>ABOUT US</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#111111] tracking-[-0.03em] leading-tight">
                About{' '}
                <span className="font-serif italic font-normal text-[#15803D]">
                  AZ-OG Makhana
                </span>
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#4A4A4A] font-normal leading-relaxed">
              <p>
                AZ-OG Makhana is a Bihar-based makhana sourcing and supply business focused on serving wholesale buyers, distributors, retailers and food brands.
              </p>
              <p>
                We work with makhana sourced from Bihar and offer raw as well as flavoured products for different business requirements. Our focus is on product selection, grading, packaging and supplying makhana according to the needs of our business customers.
              </p>
              <p>
                From bulk traders and dry fruit wholesalers to supermarkets and private-label brands, we welcome enquiries from businesses looking to source makhana in commercial quantities.
              </p>
              <p>
                We aim to build long-term business relationships by understanding buyer requirements and offering suitable product and supply options.
              </p>
              <p>
                At AZ-OG Makhana, we understand that every business has different purchasing and packaging requirements. That is why we focus on understanding buyer needs, discussing suitable product options and providing wholesale supply solutions based on individual business requirements.
              </p>
            </div>

            <div className="pt-2">
              <a
                href="#get-quote"
                onClick={handleQuoteClick}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#1D9F4E] hover:from-[#166534] hover:to-[#15803D] rounded-full transition-all cursor-pointer shadow-[0_8px_22px_rgba(22,163,74,0.3)] hover:shadow-[0_10px_26px_rgba(22,163,74,0.4)] hover:-translate-y-0.5 group"
              >
                <span>Get Quote</span>
                <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column: Our Business Focus Card */}
          <div className="lg:col-span-6">
            <div className="rounded-[28px] sm:rounded-[32px] bg-white border border-[#E8DFD3] shadow-[0_14px_45px_rgba(21,128,61,0.06)] p-6 sm:p-8 lg:p-9 space-y-6">
              <div className="flex items-center justify-between border-b border-[#F2ECE3] pb-4">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#15803D]">
                    <Sparkles className="w-3.5 h-3.5 text-[#15803D]" />
                    <span>KEY PILLARS</span>
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#111111]">
                    Our Business Focus
                  </h3>
                </div>
              </div>

              <div className="space-y-3.5">
                {BUSINESS_FOCUS_ITEMS.map((item) => {
                  const IconComp = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 p-4 rounded-2xl bg-[#FAF7F2] border border-[#EDE4D8] hover:border-[#15803D]/35 hover:bg-white transition-all group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#ECFDF3] border border-[#BBF7D0] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <IconComp className="w-4.5 h-4.5 text-[#15803D]" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-sm sm:text-base font-bold text-[#111111] group-hover:text-[#15803D] transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-xs sm:text-[13px] text-[#555555] leading-relaxed font-normal">
                          {item.description}
                        </p>
                      </div>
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
