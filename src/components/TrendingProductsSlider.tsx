"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface TrendingProductsSliderProps {
  onGetQuote?: (productName?: string) => void;
}

const SHARED_CARD_TITLE = 'Discover the Quality of AZ-OG Makhana';
const SHARED_CARD_DESCRIPTION =
  'AZ-OG Makhana brings you premium-quality makhana, carefully sourced from the farms of Bihar. With a focus on freshness, taste and quality, we offer makhana suitable for wholesalers, retailers, distributors and bulk buyers across India.';

const PREMIUM_PRODUCTS = [
  {
    id: 'trend-zyest',
    name: SHARED_CARD_TITLE,
    badge: 'Farm Fresh Bihar',
    description: SHARED_CARD_DESCRIPTION,
    image:
      '/images/ag-og/WhatsApp%20Image%202026-12-01%20at%2011.13.36%20AM.jpeg',
  },
  {
    id: 'trend-phool',
    name: SHARED_CARD_TITLE,
    badge: 'Wholesale Favorite',
    description: SHARED_CARD_DESCRIPTION,
    image:
      '/images/ag-og/WhatsApp%20Image%202026-12-01%20at%2011.13.36%20AM%20(1).jpeg',
  },
  {
    id: 'trend-healthy-bites',
    name: SHARED_CARD_TITLE,
    badge: 'Zero Trans Fat',
    description: SHARED_CARD_DESCRIPTION,
    image:
      '/images/ag-og/WhatsApp%20Image%202026-12-01%20at%2011.13.35%20AM.jpeg',
  },
  {
    id: 'trend-retail-edition',
    name: SHARED_CARD_TITLE,
    badge: 'Private Label Ready',
    description: SHARED_CARD_DESCRIPTION,
    image:
      '/images/ag-og/WhatsApp%20Image%202026-11-30%20at%2011.08.22%20AM.jpeg',
  },
];

export const TrendingProductsSlider: React.FC<TrendingProductsSliderProps> = ({
  onGetQuote,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);

  const total = PREMIUM_PRODUCTS.length;

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setVisibleCount(1);
      } else if (width < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, total - visibleCount);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [maxIndex, currentIndex]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 4200);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  // Touch swipe support preserving vertical page scroll
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const diff = touchStartX.current - touchEndX.current;
      if (Math.abs(diff) > 40) {
        if (diff > 0) nextSlide();
        else prevSlide();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const triggerQuote = (e: React.MouseEvent, itemLabel: string) => {
    if (onGetQuote) {
      e.preventDefault();
      onGetQuote(itemLabel);
    }
  };

  const translatePercent = currentIndex * (100 / visibleCount);

  return (
    <section
      id="trending-products"
      className="py-16 sm:py-24 bg-[#FFF8F1] border-b border-[#F0E5D8] overflow-hidden w-full max-w-full"
      style={{ contain: 'paint' }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#15803D] bg-[#DCFCE7] border border-[#BBF7D0] px-4 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#15803D]" />
            <span>SIGNATURE WHOLESALE LINEUP</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold text-[#111111] tracking-[-0.03em] leading-tight">
            Our{' '}
            <span className="font-serif italic font-normal text-[#15803D]">
              Premium Makhana
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#555555] font-normal leading-relaxed">
            Explore our authentic AZ-OG Makhana packs trusted by wholesalers, retailers, and bulk buyers across India.
          </p>
        </div>

        {/* Stepped Carousel Viewport */}
        <div
          className="relative max-w-6xl mx-auto overflow-hidden touch-pan-y"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex items-stretch transition-transform duration-500 ease-out will-change-transform"
            style={{
              transform: `translate3d(-${translatePercent}%, 0, 0)`,
            }}
          >
            {PREMIUM_PRODUCTS.map((prod) => (
              <div
                key={prod.id}
                className="w-full sm:w-1/2 lg:w-1/3 shrink-0 px-3 sm:px-3.5 flex"
              >
                <div className="w-full rounded-[26px] bg-white border border-[#E8DFD3] hover:border-[#15803D]/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group">
                  
                  {/* Balanced Square Product Photo Frame */}
                  <div className="relative aspect-[4/4] overflow-hidden bg-[#FAF4EC] shrink-0">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 select-none"
                      draggable={false}
                      loading="lazy"
                    />
                    <div className="absolute top-3.5 left-3.5">
                      <span className="px-3 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-wider bg-white/95 text-[#15803D] shadow-xs border border-[#DCFCE7]">
                        {prod.badge}
                      </span>
                    </div>
                  </div>

                  {/* Card Details & Action */}
                  <div className="p-6 flex flex-col flex-1 justify-between gap-5 border-t border-[#F5ECE0]">
                    <div className="space-y-2.5">
                      <h3 className="text-[17px] sm:text-[19px] font-bold text-[#111111] group-hover:text-[#15803D] transition-colors leading-snug tracking-tight">
                        {prod.name}
                      </h3>
                      <p className="text-[13px] text-[#555555] font-normal leading-relaxed">
                        {prod.description}
                      </p>
                    </div>

                    <a
                      href="#get-quote"
                      onClick={(e) => triggerQuote(e, prod.name)}
                      className="w-full py-3 px-4 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#1D9F4E] hover:from-[#166534] hover:to-[#15803D] rounded-full transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_6px_18px_rgba(22,163,74,0.28)] hover:shadow-[0_8px_22px_rgba(22,163,74,0.38)]"
                    >
                      <span>Get Quote</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </a>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slider Controls */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={prevSlide}
            className="w-10 h-10 rounded-full bg-white border border-[#D5CBC0] hover:border-[#15803D] hover:text-[#15803D] text-stone-600 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
            aria-label="Previous Product"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  index === currentIndex
                    ? 'w-6 h-2 bg-[#15803D]'
                    : 'w-2 h-2 bg-stone-300 hover:bg-stone-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="w-10 h-10 rounded-full bg-white border border-[#D5CBC0] hover:border-[#15803D] hover:text-[#15803D] text-stone-600 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
            aria-label="Next Product"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => setIsPaused(!isPaused)}
            className="ml-2 p-2 rounded-full text-stone-400 hover:text-[#15803D] hover:bg-white transition-colors cursor-pointer"
            title={isPaused ? 'Resume slider' : 'Pause slider'}
            aria-label={isPaused ? 'Resume slider' : 'Pause slider'}
          >
            {isPaused ? (
              <Play className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Pause className="w-3.5 h-3.5 fill-current" />
            )}
          </button>
        </div>

        {/* Section Primary CTA */}
        <div className="mt-8 text-center">
          <a
            href="#get-quote"
            onClick={(e) => triggerQuote(e, 'Our Premium Makhana')}
            className="inline-flex items-center justify-center gap-2.5 px-9 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#1D9F4E] hover:from-[#166534] hover:to-[#15803D] rounded-full transition-all cursor-pointer shadow-[0_8px_22px_rgba(22,163,74,0.3)] hover:shadow-[0_10px_26px_rgba(22,163,74,0.4)] hover:-translate-y-0.5 group"
          >
            <span>Get Quote</span>
            <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
};
