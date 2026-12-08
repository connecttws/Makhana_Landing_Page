"use client";

import React from 'react';
import { getDirectWhatsAppUrl } from '../utils/whatsapp';

export const HomHeroBanner: React.FC = () => {
  const whatsappUrl = getDirectWhatsAppUrl({
    productName: 'Fresh Makhana — Wholesale Supply',
    packWeight: 'Minimum Order: 10 KG',
    defaultQuantity: '10 KG Wholesale Enquiry',
  });

  return (
    <section className="relative w-full bg-[#F5ECE0] overflow-hidden border-b border-[#F0E5D8]">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full focus:outline-none cursor-pointer"
        aria-label="AZ-OG Makhana - Healthy Bites, Happier You | Fresh Makhana at Wholesale Prices Direct from Farmer - Enquiry on WhatsApp"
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
