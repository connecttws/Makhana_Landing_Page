"use client";

import React from 'react';
import { PromoBanner } from '../components/PromoBanner';
import { Navbar } from '../components/Navbar';
import { HomHeroBanner } from '../components/HomHeroBanner';
import { HomCategoryCards } from '../components/HomCategoryCards';
import { HomFeaturedCollection } from '../components/HomFeaturedCollection';
import { HomSignatureFlavors } from '../components/HomSignatureFlavors';
import { HomMixAndMatchPromo } from '../components/HomMixAndMatchPromo';
import { HomStandardCare } from '../components/HomStandardCare';
import { HomPokharsStory } from '../components/HomPokharsStory';
import { CustomerReviews } from '../components/CustomerReviews';
import { FAQSection } from '../components/FAQSection';
import { HomFooter } from '../components/HomFooter';

export default function Home() {
  const handleExploreCollection = () => {
    const el = document.getElementById('choose-makhana');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-[#FFF8F1] text-[#2A2A2A] selection:bg-[#DCFCE7] selection:text-[#15803D]">
      
      {/* Top Promotional Announcement Bar */}
      <PromoBanner />

      {/* AZ-OG Makhana Navigation Header */}
      <Navbar />

      {/* Main Homepage Flow */}
      <main className="flex-1">
        
        {/* 1. Hero Wholesale Promotional Banner */}
        <HomHeroBanner />

        {/* 2. "Choose Your Makhana" Category Cards (Flavored & Raw) */}
        <HomCategoryCards />

        {/* 3. "Premium Raw Makhana" Featured Collection (4 Pack Grid) */}
        <HomFeaturedCollection />

        {/* 4. "Our Signature Flavors" (Cream & Onion, Achari Mango, Pudina, Peri Peri, Salt & Pepper) */}
        <HomSignatureFlavors />

        {/* 5. "THE AZ-OG MIX & MATCH EDIT: Buy 2, get 1 free." Offer */}
        <HomMixAndMatchPromo />

        {/* 6. "THE AZ-OG STANDARD: A little more care in every crunch." (4-Pillar Craft) */}
        <HomStandardCare />

        {/* 7. "From the Pokhars of Bihar, to Your Home" Direct Mallah Farmers Story + Behind the Crunch */}
        <div id="pokhars-story">
          <HomPokharsStory />
        </div>

        {/* 8. "Let customers speak for us" Authentic Reviews */}
        <div id="reviews">
          <CustomerReviews />
        </div>

        {/* 9. Frequently Asked Questions */}
        <div id="faq">
          <FAQSection />
        </div>

      </main>

      {/* 10. Deep Forest Green AZ-OG Makhana Footer */}
      <HomFooter onExploreCollection={handleExploreCollection} />

    </div>
  );
}
