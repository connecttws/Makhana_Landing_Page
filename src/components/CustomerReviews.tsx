"use client";

import React, { useState } from 'react';
import {
  Star,
  CheckCircle,
  ThumbsUp,
  Quote,
} from 'lucide-react';

interface ReviewItem {
  id: string;
  author: string;
  role: string;
  rating: number;
  comment: string;
  verifiedBuyer: boolean;
  orderType: string;
  helpfulCount: number;
}

const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Amit Kumar',
    role: 'Wholesale Buyer',
    rating: 5,
    comment:
      'We purchased raw makhana in bulk from AZ-OG Makhana for our wholesale business. The pricing was reasonable compared to other suppliers we had contacted, and the product quality was good. Overall, it was a good experience for our bulk purchasing requirements.',
    verifiedBuyer: true,
    orderType: 'Bulk Raw Makhana Order',
    helpfulCount: 18,
  },
  {
    id: 'rev-2',
    author: 'Rahul Sharma',
    role: 'Wholesale Buyer',
    rating: 5,
    comment:
      'We were looking for a supplier who could offer good-quality makhana at competitive wholesale rates. AZ-OG Makhana offered suitable pricing for our quantity requirements. We are happy with the product and the overall purchasing experience.',
    verifiedBuyer: true,
    orderType: 'Wholesale Supply Partner',
    helpfulCount: 15,
  },
  {
    id: 'rev-3',
    author: 'Deepak Verma',
    role: 'Bulk Buyer',
    rating: 5,
    comment:
      'I purchased makhana in bulk for my trading business. The rates were affordable, and the quality was as discussed before placing the order. It was helpful to find a supplier who understands wholesale buying requirements.',
    verifiedBuyer: true,
    orderType: 'Trading Business Supply',
    helpfulCount: 21,
  },
];

export const CustomerReviews: React.FC = () => {
  const [reviewsList, setReviewsList] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [likedReviews, setLikedReviews] = useState<Record<string, boolean>>({});

  const toggleHelpful = (id: string) => {
    setLikedReviews((prev) => {
      const isLiked = !prev[id];
      setReviewsList((curr) =>
        curr.map((r) =>
          r.id === id
            ? { ...r, helpfulCount: r.helpfulCount + (isLiked ? 1 : -1) }
            : r
        )
      );
      return { ...prev, [id]: isLiked };
    });
  };

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-[#FFF8F1] border-b border-[#F0E5D8]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
        
        {/* Header Summary */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#F0E5D8]">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#965E44]">
              <span className="w-2 h-2 rounded-full bg-[#965E44]" />
              <span>WHOLESALE &amp; BULK BUYER FEEDBACK</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111111]">
              Customer{' '}
              <span className="font-serif italic font-normal text-[#15803D]">
                Review
              </span>
            </h2>

            {/* Rating Stars Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="flex text-[#C8A24A]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 fill-[#C8A24A] text-[#C8A24A]" />
                ))}
              </div>
              <span className="text-sm font-bold text-[#111111]">
                Trusted by Wholesale &amp; Bulk Buyers Across India
              </span>
            </div>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {reviewsList.map((rev) => {
            const isLiked = likedReviews[rev.id];

            return (
              <div
                key={rev.id}
                className="p-7 sm:p-8 rounded-[26px] bg-white border border-[#EBE4D8] hover:border-[#15803D]/40 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-5">
                  
                  {/* Top: Quote Badge & Stars */}
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-[#ECFDF3] border border-[#BBF7D0] flex items-center justify-center">
                      <Quote className="w-4.5 h-4.5 text-[#15803D]" />
                    </div>

                    <div className="flex text-[#C8A24A]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#C8A24A]" />
                      ))}
                    </div>
                  </div>

                  {/* Order Type Tag */}
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#FAF6F0] border border-[#EBE0D0] text-[11px] font-semibold text-[#7A4B3A]">
                      {rev.orderType}
                    </span>
                  </div>

                  {/* Quote Comment */}
                  <p className="text-sm text-[#3A3A3A] leading-relaxed font-normal">
                    &ldquo;{rev.comment}&rdquo;
                  </p>

                </div>

                {/* Bottom: Author & Helpful */}
                <div className="pt-5 mt-6 border-t border-[#F2ECE3] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-[#15803D] text-white font-bold text-sm flex items-center justify-center shrink-0">
                      {rev.author.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-bold text-[#111111] truncate">
                          {rev.author}
                        </p>
                        {rev.verifiedBuyer && (
                          <CheckCircle className="w-3.5 h-3.5 text-[#15803D] fill-[#DCFCE7] shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-[#6B635C] font-medium truncate">
                        {rev.role}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleHelpful(rev.id)}
                    className={`inline-flex items-center gap-1.5 text-xs transition-colors cursor-pointer shrink-0 ${
                      isLiked ? 'text-[#15803D] font-semibold' : 'text-stone-400 hover:text-[#15803D]'
                    }`}
                  >
                    <ThumbsUp className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                    <span>({rev.helpfulCount})</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
