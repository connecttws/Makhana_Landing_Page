"use client";

import React from 'react';
import {
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  Clock,
} from 'lucide-react';
import { smoothScrollTo } from '../utils/scroll';

interface HomFooterProps {
  onExploreCollection?: () => void;
}

const QUICK_LINKS = [
  { label: 'Home', target: '#' },
  { label: 'Products', target: '#trending-products' },
  { label: 'Bulk Supply', target: '#bulk-solutions' },
  { label: 'Own Brand', target: '#start-your-brand' },
  { label: 'About Us', target: '#about-us' },
  { label: 'Reviews', target: '#reviews' },
  { label: 'FAQ', target: '#faq' },
  { label: 'Get Quote', target: '#get-quote' },
];

export const HomFooter: React.FC<HomFooterProps> = () => {
  const scrollToSection = (target: string) => {
    smoothScrollTo(target);
  };

  return (
    <footer
      id="footer"
      className="bg-[#0A1A14] text-[#EDEAE1] font-sans border-t border-[#1E3B30] relative overflow-hidden w-full max-w-full"
    >
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          
          {/* Column 1: Brand Info (Col 1-4) */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#');
              }}
              className="inline-flex items-center gap-3 bg-[#FFFDF9] px-4 py-2 rounded-2xl shadow-md border border-[#C8A24A]/35"
              aria-label="AZ-OG Makhana Home"
            >
              <img
                src="/AZ-OG%20Makhana%20FL-01.jpg"
                alt="AZ-OG Makhana"
                className="h-11 w-auto object-contain"
              />
              <div className="pr-1">
                <p className="text-sm font-bold text-[#14532D] leading-tight">
                  AZ-OG Makhana
                </p>
                <p className="text-[11px] font-medium text-[#7A4B3A] leading-tight">
                  Healthy Bites, Happier You
                </p>
              </div>
            </a>

            <p className="text-sm text-[#D8E2DC] leading-relaxed max-w-sm">
              Bihar-based makhana sourcing and wholesale supply partner serving distributors, retailers, and food brands across India.
            </p>

            <div className="flex items-center gap-2.5 text-sm text-[#C5D2CB]">
              <MapPin className="w-4 h-4 text-[#C8A24A] shrink-0" />
              <span>Bihar, India</span>
            </div>
          </div>

          {/* Column 2: Contact Us (Col 5-7) */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="font-bold text-[#C8A24A] uppercase tracking-[0.16em] text-xs">
              Contact Us
            </h4>

            <div className="space-y-4 text-sm">
              <a
                href="tel:+919667148928"
                className="flex items-center gap-3 text-white hover:text-[#4ADE80] transition-colors font-medium"
              >
                <Phone className="w-4 h-4 text-[#C8A24A] shrink-0" />
                <span>+91 9667148928</span>
              </a>

              <a
                href="mailto:azogmakhana@gmail.com"
                className="flex items-center gap-3 text-white hover:text-[#C8A24A] transition-colors font-medium break-all"
              >
                <Mail className="w-4 h-4 text-[#C8A24A] shrink-0" />
                <span>azogmakhana@gmail.com</span>
              </a>

              <div className="flex items-center gap-3 text-[#C5D2CB]">
                <Clock className="w-4 h-4 text-[#C8A24A] shrink-0" />
                <span>Mon–Sat, 10 AM – 7 PM</span>
              </div>
            </div>
          </div>

          {/* Column 3: Follow Us (Col 8-9) */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-bold text-[#C8A24A] uppercase tracking-[0.16em] text-xs">
              Follow Us
            </h4>

            <div className="flex flex-col gap-3">
              <a
                href="https://www.instagram.com/azogmakhana"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-sm font-medium text-white hover:text-[#C8A24A] transition-colors group"
                aria-label="Instagram"
              >
                <span className="w-9 h-9 rounded-full bg-[#132A21] border border-[#234A3B] group-hover:bg-[#C8A24A] group-hover:text-[#0A1A14] flex items-center justify-center transition-colors shrink-0">
                  <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </span>
                <span>Instagram</span>
              </a>

              <a
                href="https://www.facebook.com/azogmakahana"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-sm font-medium text-white hover:text-[#C8A24A] transition-colors group"
                aria-label="Facebook"
              >
                <span className="w-9 h-9 rounded-full bg-[#132A21] border border-[#234A3B] group-hover:bg-[#C8A24A] group-hover:text-[#0A1A14] flex items-center justify-center transition-colors shrink-0">
                  <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                  </svg>
                </span>
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Column 4: Quick Links (Col 10-12) */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="font-bold text-[#C8A24A] uppercase tracking-[0.16em] text-xs">
              Quick Links
            </h4>

            <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {QUICK_LINKS.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.target)}
                  className="text-[#EDEAE1] hover:text-[#C8A24A] transition-colors cursor-pointer text-left font-normal"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Clean Bottom Copyright Bar */}
        <div className="border-t border-[#1C382D] mt-12 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#C5D2CB]">
          <p>© {new Date().getFullYear()} AZ-OG Makhana. All rights reserved.</p>

          <button
            onClick={() => scrollToSection('#')}
            className="inline-flex items-center gap-1.5 text-[#C8A24A] hover:text-white transition-colors cursor-pointer font-semibold"
            title="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
