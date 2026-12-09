"use client";

import React, { useState } from 'react';
import { PromoBanner } from '../components/PromoBanner';
import { Navbar } from '../components/Navbar';
import { HomHeroBanner } from '../components/HomHeroBanner';
import { WholesaleIntroAndRangeSection } from '../components/WholesaleIntroAndRangeSection';
import { HomCategoryCards } from '../components/HomCategoryCards';
import { HomFeaturedCollection } from '../components/HomFeaturedCollection';
import { HomSignatureFlavors } from '../components/HomSignatureFlavors';
import { HomMixAndMatchPromo } from '../components/HomMixAndMatchPromo';
import { HomStandardCare } from '../components/HomStandardCare';
import { HomPokharsStory } from '../components/HomPokharsStory';
import { BulkChallengesSection } from '../components/BulkChallengesSection';
import { TrendingProductsSlider } from '../components/TrendingProductsSlider';
import { AboutUsSection } from '../components/AboutUsSection';
import { CustomerReviews } from '../components/CustomerReviews';
import { WholesaleProcessSection } from '../components/WholesaleProcessSection';
import { PrivateLabelBrandSection } from '../components/PrivateLabelBrandSection';
import { QuoteFormSection } from '../components/QuoteFormSection';
import { FAQSection } from '../components/FAQSection';
import { HomFooter } from '../components/HomFooter';

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<string | undefined>(undefined);

  const handleGetQuote = (productName?: string) => {
    if (productName) {
      setSelectedProduct(productName);
    }
    const formEl = document.getElementById('get-quote');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleExploreCollection = () => {
    const el = document.getElementById('choose-makhana');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-[#FFF8F1] text-[#2A2A2A] selection:bg-[#DCFCE7] selection:text-[#15803D]">
      
      {/* Top Promotional Announcement Bar */}
      <PromoBanner onGetQuote={() => handleGetQuote()} />

      {/* AZ-OG Makhana Navigation Header */}
      <Navbar onGetQuote={() => handleGetQuote()} />

      {/* Main Homepage Flow */}
      <main className="flex-1">
        
        {/* 1. Hero Wholesale Promotional Banner */}
        <HomHeroBanner onGetQuote={handleGetQuote} />

        {/* 2. Wholesale H1 Intro & Explore Our Wholesale Makhana Range */}
        <WholesaleIntroAndRangeSection onGetQuote={handleGetQuote} />

        {/* 3. "Choose Your Makhana" Category Cards (Flavored & Raw) */}
        <HomCategoryCards />

        {/* 3. "Premium Raw Makhana" Featured Collection (4 Pack Grid) */}
        <HomFeaturedCollection onGetQuote={handleGetQuote} />

        {/* 4. "Our Signature Flavors" (Cream & Onion, Achari Mango, Pudina, Peri Peri, Salt & Pepper) */}
        <HomSignatureFlavors onGetQuote={handleGetQuote} />

        {/* 5. "THE AZ-OG MIX & MATCH EDIT: Buy 2, get 1 free." Offer */}
        <HomMixAndMatchPromo onGetQuote={handleGetQuote} />

        {/* 6. "THE AZ-OG STANDARD: A little more care in every crunch." (4-Pillar Craft) */}
        <HomStandardCare />

        {/* 8. "From the Pokhars of Bihar, to Your Home" Direct Mallah Farmers Story + Behind the Crunch */}
        <div id="pokhars-story">
          <HomPokharsStory />
        </div>

        {/* 9. Bulk Sourcing Challenges & Key Highlights (Directly before Trending Products) */}
        <BulkChallengesSection onGetQuote={handleGetQuote} />

        {/* 10. Trending Products Slider (Directly before About Us) */}
        <TrendingProductsSlider onGetQuote={handleGetQuote} />

        {/* 10. About AZ-OG Makhana (Directly before Review Section) */}
        <AboutUsSection onGetQuote={handleGetQuote} />

        {/* 10. Customer Review */}
        <div id="reviews">
          <CustomerReviews />
        </div>

        {/* 9. How Our Wholesale Process Works */}
        <WholesaleProcessSection onDiscussRequirements={() => handleGetQuote()} />

        {/* 10. Start Your Own Makhana Brand (Directly before Quote Form) */}
        <PrivateLabelBrandSection onStartBrand={handleGetQuote} />

        {/* 11. Request Your Custom Quote Form (Directly above FAQ) */}
        <QuoteFormSection
          selectedProduct={selectedProduct}
          onClearProduct={() => setSelectedProduct(undefined)}
        />

        {/* 10. Frequently Asked Questions */}
        <div id="faq">
          <FAQSection />
        </div>

      </main>

      {/* 11. Deep Forest Green AZ-OG Makhana Footer */}
      <HomFooter onExploreCollection={handleExploreCollection} />

    </div>
  );
}
