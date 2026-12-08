"use client";

import React from 'react';
import {
  ClipboardList,
  FileSpreadsheet,
  CheckCircle2,
  Truck,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface WholesaleProcessSectionProps {
  onDiscussRequirements?: () => void;
}

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Share Your Requirements',
    description:
      'Tell us about your business, product preferences and estimated order quantity.',
    icon: ClipboardList,
    bgTint: 'bg-[#FDFBF7]',
    borderTint: 'border-[#EDE4D8]',
  },
  {
    num: '02',
    title: 'Get Product & Pricing Details',
    description:
      'Our team will share available product options, specifications, packaging details and wholesale pricing.',
    icon: FileSpreadsheet,
    bgTint: 'bg-[#F8FAF7]',
    borderTint: 'border-[#DCECE0]',
  },
  {
    num: '03',
    title: 'Confirm Your Order',
    description:
      'Finalise the product selection, quantity, packaging and delivery requirements.',
    icon: CheckCircle2,
    bgTint: 'bg-[#FAF6F0]',
    borderTint: 'border-[#ECE2D4]',
  },
  {
    num: '04',
    title: 'Bulk Order Processing & Dispatch',
    description:
      'Once the order is confirmed, our team coordinates processing and dispatch as per the agreed schedule.',
    icon: Truck,
    bgTint: 'bg-[#F2F8F4]',
    borderTint: 'border-[#D7ECDD]',
  },
];

export const WholesaleProcessSection: React.FC<WholesaleProcessSectionProps> = ({
  onDiscussRequirements,
}) => {
  return (
    <section
      id="wholesale-process"
      className="py-16 sm:py-24 bg-[#FFF8F1] border-b border-[#F0E5D8]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#965E44]">
            <span className="w-2 h-2 rounded-full bg-[#965E44]" />
            <span>WHOLESALE PROCESS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold text-[#111111] tracking-[-0.03em] leading-tight">
            How Our Wholesale <span className="font-serif italic font-normal text-[#15803D]">Process Works</span>
          </h2>

          <p className="text-sm sm:text-base text-[#555555] font-normal leading-relaxed pt-1">
            Getting started with AZ-OG Makhana is simple.
          </p>
        </div>

        {/* 4-Step Process Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {PROCESS_STEPS.map((step) => {
            const IconComponent = step.icon;
            return (
              <div
                key={step.num}
                className={`relative p-7 sm:p-8 rounded-[26px] ${step.bgTint} border ${step.borderTint} flex flex-col justify-between shadow-xs hover:shadow-xl hover:border-[#15803D]/40 transition-all duration-300 group hover:-translate-y-1`}
              >
                <div>
                  {/* Step Number Pill + Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-xs font-bold tracking-wider tabular-nums">
                      <Sparkles className="w-3 h-3 text-[#15803D]" />
                      <span>STEP {step.num}</span>
                    </span>

                    <div className="w-11 h-11 rounded-2xl bg-white border border-[#EBE4D8] shadow-2xs flex items-center justify-center group-hover:scale-105 group-hover:border-[#15803D]/30 transition-all duration-300">
                      <IconComponent className="w-5 h-5 text-[#15803D]" />
                    </div>
                  </div>

                  {/* Step Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#111111] group-hover:text-[#15803D] transition-colors leading-snug">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-xs sm:text-[13.5px] text-[#555555] leading-relaxed font-normal mt-3">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Button directing smoothly to Quote Form right below */}
        <div className="mt-12 text-center">
          <a
            href="#get-quote"
            onClick={(e) => {
              if (onDiscussRequirements) {
                e.preventDefault();
                onDiscussRequirements();
              }
            }}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#1D9F4E] hover:from-[#166534] hover:to-[#15803D] rounded-full transition-all cursor-pointer shadow-[0_8px_22px_rgba(22,163,74,0.3)] hover:shadow-[0_10px_26px_rgba(22,163,74,0.4)] hover:-translate-y-0.5 group"
          >
            <span>Discuss Your Requirements</span>
            <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
};
