"use client";

import React, { useState } from 'react';
import { ChevronDown, Menu, X, FileText } from 'lucide-react';
import { smoothScrollTo } from '../utils/scroll';

interface NavbarProps {
  onGetQuote?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onGetQuote }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    smoothScrollTo(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFF8F1] border-b border-[#F0E5D8]/80 transition-all font-sans">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-2.5">
        
        {/* Brand Logo - AZ-OG Makhana */}
        <a
          href="#"
          onClick={(e) => handleNavClick(e, '#')}
          className="flex items-center gap-2 shrink-0 whitespace-nowrap"
          aria-label="AZ-OG Makhana Home"
        >
          <img
            src="/AZ-OG%20Makhana%20FL-01.jpg"
            alt="AZ-OG Makhana"
            className="h-10 sm:h-11 w-auto object-contain mix-blend-multiply shrink-0"
          />
          <span className="hidden sm:inline-block text-[13.5px] font-bold tracking-tight text-[#15803D] leading-none whitespace-nowrap pt-0.5">
            AZ-OG Makhana
          </span>
        </a>

        {/* Center Desktop Navigation Links - Strict Single Line */}
        <nav className="hidden lg:flex items-center justify-center gap-4 xl:gap-6 text-[13px] font-medium text-[#2A2A2A] whitespace-nowrap">
          <a
            href="#"
            onClick={(e) => handleNavClick(e, '#')}
            className="px-3.5 py-1.5 rounded-full bg-[#F5ECE0] text-[#7A4B3A] font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            Home
          </a>
          <a
            href="#trending-products"
            onClick={(e) => handleNavClick(e, '#trending-products')}
            className="hover:text-[#15803D] transition-colors whitespace-nowrap shrink-0"
          >
            Products
          </a>
          <a
            href="#bulk-solutions"
            onClick={(e) => handleNavClick(e, '#bulk-solutions')}
            className="inline-flex items-center gap-1 hover:text-[#15803D] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Bulk Supply</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-60 shrink-0" />
          </a>
          <a
            href="#start-your-brand"
            onClick={(e) => handleNavClick(e, '#start-your-brand')}
            className="inline-flex items-center gap-1 hover:text-[#15803D] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Own Brand</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-60 shrink-0" />
          </a>
          <a
            href="#about-us"
            onClick={(e) => handleNavClick(e, '#about-us')}
            className="hover:text-[#15803D] transition-colors whitespace-nowrap shrink-0"
          >
            About Us
          </a>
          <a
            href="#reviews"
            onClick={(e) => handleNavClick(e, '#reviews')}
            className="hover:text-[#15803D] transition-colors whitespace-nowrap shrink-0"
          >
            Reviews
          </a>
          <a
            href="#faq"
            onClick={(e) => handleNavClick(e, '#faq')}
            className="hover:text-[#15803D] transition-colors whitespace-nowrap shrink-0"
          >
            FAQ
          </a>
        </nav>

        {/* Right Corner Compact Green Get Quote CTA */}
        <div className="flex items-center gap-2.5 shrink-0 lg:pl-4">
          <a
            href="#get-quote"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              if (onGetQuote) {
                onGetQuote();
              } else {
                smoothScrollTo('#get-quote');
              }
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#15803D] to-[#16A34A] hover:from-[#166534] hover:to-[#15803D] text-white text-[11px] font-bold uppercase tracking-wider shadow-sm hover:shadow transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span>Get Quote</span>
          </a>

          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 text-[#2A2A2A] hover:text-[#15803D] cursor-pointer"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#F0E5D8] bg-[#FFF8F1] px-6 py-4 space-y-3 animate-in slide-in-from-top-2 duration-200">
          <a
            href="#"
            onClick={(e) => handleNavClick(e, '#')}
            className="block py-2 text-sm font-semibold text-[#7A4B3A]"
          >
            Home
          </a>
          <a
            href="#trending-products"
            onClick={(e) => handleNavClick(e, '#trending-products')}
            className="block py-2 text-sm text-[#2A2A2A] hover:text-[#15803D]"
          >
            Products
          </a>
          <a
            href="#bulk-solutions"
            onClick={(e) => handleNavClick(e, '#bulk-solutions')}
            className="block py-2 text-sm text-[#2A2A2A] hover:text-[#15803D]"
          >
            Bulk Supply
          </a>
          <a
            href="#start-your-brand"
            onClick={(e) => handleNavClick(e, '#start-your-brand')}
            className="block py-2 text-sm text-[#2A2A2A] hover:text-[#15803D]"
          >
            Own Brand
          </a>
          <a
            href="#about-us"
            onClick={(e) => handleNavClick(e, '#about-us')}
            className="block py-2 text-sm text-[#2A2A2A] hover:text-[#15803D]"
          >
            About Us
          </a>
          <a
            href="#reviews"
            onClick={(e) => handleNavClick(e, '#reviews')}
            className="block py-2 text-sm text-[#2A2A2A] hover:text-[#15803D]"
          >
            Reviews
          </a>
          <a
            href="#faq"
            onClick={(e) => handleNavClick(e, '#faq')}
            className="block py-2 text-sm text-[#2A2A2A] hover:text-[#15803D]"
          >
            FAQ
          </a>
        </div>
      )}
    </header>
  );
};
