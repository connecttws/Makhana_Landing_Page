"use client";

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { getDirectWhatsAppUrl } from '../utils/whatsapp';

export const PromoBanner: React.FC = () => {
  return (
    <div className="bg-[#0F0F0F] text-[#C8A24A] text-[12px] sm:text-[13px] py-2 px-4 border-b border-black font-sans tracking-[0.06em]">
      <div className="max-w-7xl mx-auto flex items-center justify-center text-center font-medium">
        <a
          href={getDirectWhatsAppUrl({
            productName: 'Fresh AZ-OG Makhana (Wholesale & Retail)',
            defaultQuantity: '10 KG (Wholesale Min.)',
          })}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 hover:text-white transition-colors cursor-pointer uppercase"
        >
          <span>DIRECT FROM FARMER • WHOLESALE &amp; RETAIL ENQUIRIES • WHATSAPP: +91 9667148928</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#C8A24A]" />
        </a>
      </div>
    </div>
  );
};
