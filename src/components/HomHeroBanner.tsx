"use client";

import React from 'react';
import { EnquiryContext } from '../utils/whatsapp';

interface HomHeroBannerProps {
  onEnquiry?: (context: EnquiryContext) => void;
}

export const HomHeroBanner: React.FC<HomHeroBannerProps> = ({ onEnquiry }) => {
  const handleBannerClick = (e: React.MouseEvent) => {
    if (onEnquiry) {
      e.preventDefault();
      onEnquiry({
        productName: 'Fresh Makhana — Wholesale & Direct Farmer Supply',
        packWeight: 'Minimum Order: 10 KG (Bulk & Retail Available)',
        badge: 'Wholesale Direct Supply',
        image: '/images/ag-og/WhatsApp%20Image%202026-12-01%20at%2011.13.36%20AM.jpeg',
        defaultQuantity: '10 KG (Wholesale Min.)',
      });
    }
  };

  return (
    <section className="relative w-full bg-[#F5ECE0] overflow-hidden border-b border-[#F0E5D8]">
      <a
        href="#choose-makhana"
        onClick={handleBannerClick}
        className="block w-full focus:outline-none cursor-pointer"
        aria-label="AZ-OG Makhana - Healthy Bites, Happier You | Fresh Makhana at Wholesale Prices Direct from Farmer - Click to Enquire Now"
      >
        <img
          src="/images/ag-og/Fresh%20Makhana%20Wholesale%20Banner.png"
          alt="AZ-OG Makhana - Healthy Bites, Happier You | Fresh Makhana at Wholesale Prices Direct from Farmer"
          className="w-full h-auto block mx-auto select-none"
          loading="eager"
        />
      </a>
    </section>
  );
};
