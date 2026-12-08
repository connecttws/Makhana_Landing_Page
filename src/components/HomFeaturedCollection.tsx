"use client";

import React from 'react';
import { Star } from 'lucide-react';
import { EnquiryContext } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HomFeaturedCollectionProps {
  onEnquiry: (context: EnquiryContext) => void;
}

const RAW_PRODUCTS = [
  {
    id: 'raw-pack-2',
    name: 'Raw Makhana - Pack of 2',
    weight: '500g Total (2 x 250g)',
    salePrice: 749,
    regularPrice: 1198,
    unitPrice: 'Rs. 1,498/kg',
    badge: 'Sale · 37% OFF',
    image: '/images/ag-og/WhatsApp%20Image%202026-12-01%20at%2011.13.36%20AM.jpeg',
    rating: 4.9,
  },
  {
    id: 'raw-pack-5',
    name: 'Raw Makhana - Pack of 5',
    weight: '1250g Total (5 x 250g)',
    salePrice: 1899,
    regularPrice: 2995,
    unitPrice: 'Rs. 1,519/kg',
    badge: 'Best Value · Save ₹1,096',
    image: '/images/ag-og/WhatsApp%20Image%202026-11-30%20at%2011.08.22%20AM.jpeg',
    rating: 5.0,
  },
  {
    id: 'raw-single',
    name: 'Premium Raw Makhana',
    weight: '250g Single Pouch',
    salePrice: 399,
    regularPrice: 599,
    unitPrice: 'Rs. 1,596/kg',
    badge: 'Single Pouch',
    image: '/images/ag-og/WhatsApp%20Image%202026-12-01%20at%2011.13.35%20AM.jpeg',
    rating: 4.8,
  },
  {
    id: 'raw-pack-4',
    name: 'Raw Makhana - Pack of 4',
    weight: '1kg Total (4 x 250g)',
    salePrice: 1499,
    regularPrice: 2396,
    unitPrice: 'Rs. 1,499/kg',
    badge: 'Sale · Save ₹897',
    image: '/images/ag-og/WhatsApp%20Image%202026-12-01%20at%2011.13.36%20AM%20(1).jpeg',
    rating: 4.9,
  },
];

export const HomFeaturedCollection: React.FC<HomFeaturedCollectionProps> = ({
  onEnquiry,
}) => {
  return (
    <section id="premium-raw" className="py-14 sm:py-20 lg:py-24 bg-[#FFF8F1] border-b border-[#F0E5D8]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-2">
          <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#8C5338]">
            THE AZ-OG EDIT
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#111111] tracking-[-1.4px] leading-tight">
            Premium Raw Makhana
          </h2>
          <p className="text-sm sm:text-base text-[#6B635C] font-normal leading-relaxed">
            Everyday essentials, selected for a satisfying crunch.
          </p>
          <div className="w-10 h-0.5 bg-[#C8A24A] mx-auto rounded-full mt-2" />
        </div>

        {/* 4 Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {RAW_PRODUCTS.map((prod) => {
            const savings = prod.regularPrice - prod.salePrice;

            return (
              <div
                key={prod.id}
                className="group relative rounded-[20px] bg-white border border-[#F0E5D8] overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-300"
              >
                {/* Product Image Box */}
                <div className="relative aspect-[4/5] bg-[#FAF4EC] overflow-hidden">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Sale Tag Badge */}
                  <div className="absolute top-3.5 left-3.5">
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#DBE9E0] text-[#1F5C4A]">
                      {prod.badge}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="absolute top-3.5 right-3.5 flex items-center gap-1 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-full text-[11px] font-semibold text-stone-700 shadow-2xs">
                    <Star className="w-3 h-3 fill-[#C8A24A] text-[#C8A24A]" />
                    <span>{prod.rating}</span>
                  </div>
                </div>

                {/* Info Container */}
                <div className="p-5 flex flex-col flex-1 justify-between bg-white border-t border-[#F5ECE0]">
                  <div className="space-y-1.5 mb-4">
                    <span className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">
                      {prod.weight}
                    </span>
                    <h3 className="text-base sm:text-lg font-semibold text-[#111111] group-hover:text-[#15803D] transition-colors leading-snug">
                      {prod.name}
                    </h3>
                    <p className="text-[11px] text-[#6B635C] font-normal">
                      Unit price {prod.unitPrice}
                    </p>
                  </div>

                  {/* Price & Green Enquiry Now Action */}
                  <div className="space-y-3 pt-2 border-t border-[#F5ECE0]">
                    <div className="flex items-baseline justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-bold text-[#111111] tabular-nums">
                          Rs. {prod.salePrice}.00
                        </span>
                        <span className="text-xs text-stone-400 line-through tabular-nums">
                          Rs. {prod.regularPrice}.00
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold text-[#15803D]">
                        Save ₹{savings}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onEnquiry({
                          productName: prod.name,
                          packWeight: prod.weight,
                          price: prod.salePrice,
                          badge: prod.badge,
                          image: prod.image,
                          defaultQuantity: '10 KG (Wholesale Min.)',
                        })
                      }
                      className="w-full py-3 px-4 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#1D9F4E] hover:from-[#166534] hover:to-[#15803D] rounded-full transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_6px_18px_rgba(22,163,74,0.28)] hover:shadow-[0_8px_22px_rgba(22,163,74,0.38)] hover:-translate-y-0.5"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>Enquiry Now</span>
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
