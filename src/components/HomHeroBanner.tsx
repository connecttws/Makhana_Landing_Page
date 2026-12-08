"use client";

import React from 'react';

interface HomHeroBannerProps {
  onGetQuote?: (productName?: string) => void;
}

export const HomHeroBanner: React.FC<HomHeroBannerProps> = ({ onGetQuote }) => {
  return (
    <section className="relative w-full bg-[#F5ECE0] overflow-hidden border-b border-[#F0E5D8]">
      <a
        href="#get-quote"
        onClick={(e) => {
          if (onGetQuote) {
            e.preventDefault();
            onGetQuote('Fresh Makhana — Wholesale Direct Supply');
          }
        }}
        className="block w-full focus:outline-none cursor-pointer"
        aria-label="AZ-OG Makhana - Healthy Bites, Happier You | Fresh Makhana at Wholesale Prices Direct from Farmer - Get Quote"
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
