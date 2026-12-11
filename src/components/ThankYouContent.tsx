"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ArrowLeft,
  Award,
  MapPin,
  PackageCheck,
  Sparkles,
  Phone,
  Mail,
  Clock,
} from 'lucide-react';
import { PromoBanner } from './PromoBanner';
import { Navbar } from './Navbar';
import { HomFooter } from './HomFooter';
import { WhatsAppIcon } from './WhatsAppIcon';
import { getDirectWhatsAppUrl, WHATSAPP_DISPLAY } from '../utils/whatsapp';
import { smoothScrollTo } from '../utils/scroll';

interface SavedQuoteSummary {
  name?: string;
  city?: string;
  businessType?: string;
  quantityRequired?: string;
  deliveryTimeline?: string;
  selectedProduct?: string;
  whatsappUrl?: string;
  sheetSaved?: boolean;
}

const VALUE_POINTS = [
  {
    title: 'Direct Sourcing from Bihar',
    description:
      'Pure Grade 6+ jumbo makhana sourced directly from Bihar’s farming communities for consistent crunch and freshness.',
    icon: MapPin,
  },
  {
    title: 'Raw & Flavoured Bulk Range',
    description:
      'Wholesale supply from 10 kg to 100+ kg across Jumbo Raw Makhana and ready-to-sell roasted flavours.',
    icon: Award,
  },
  {
    title: 'Private Label & Custom Packs',
    description:
      'Looking to build your own makhana brand? Launch with custom packaging and branding tailored to your business.',
    icon: Sparkles,
  },
  {
    title: 'Pan-India Dispatch Support',
    description:
      'Fast quote turnaround and reliable bulk order coordination for distributors, wholesalers, and retailers across India.',
    icon: PackageCheck,
  },
];

export const ThankYouContent: React.FC = () => {
  const [quote, setQuote] = useState<SavedQuoteSummary | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('azog_last_quote');
      if (raw) {
        setQuote(JSON.parse(raw) as SavedQuoteSummary);
      }
    } catch {
      // Ignore storage access failures
    }
  }, []);

  const whatsappHref = quote?.whatsappUrl || getDirectWhatsAppUrl();

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-[#FFF8F1] text-[#2A2A2A] selection:bg-[#DCFCE7] selection:text-[#15803D]">
      <PromoBanner onGetQuote={() => smoothScrollTo('#get-quote')} />
      <Navbar onGetQuote={() => smoothScrollTo('#get-quote')} />

      <main className="flex-1 py-12 sm:py-20 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto space-y-12 sm:space-y-16">
          {/* Thank You Confirmation Card */}
          <section className="rounded-[28px] sm:rounded-[34px] bg-white border border-[#E8DFD3] shadow-[0_14px_45px_rgba(21,128,61,0.08)] p-6 sm:p-12 text-center space-y-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full bg-[#DCFCE7] border border-[#BBF7D0] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-[#15803D]" />
            </div>

            <div className="space-y-3 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ECFDF3] border border-[#BBF7D0] text-xs font-bold uppercase tracking-[0.18em] text-[#15803D]">
                <span>QUOTE REQUEST RECEIVED</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111111] tracking-[-0.03em] leading-[1.15]">
                Thank You{quote?.name ? `, ${quote.name}` : ''}!{' '}
                <span className="font-serif italic font-normal text-[#15803D]">
                  We&apos;ve Got Your Enquiry.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
                Our wholesale team at AZ-OG Makhana is reviewing your requirement and will reach out shortly with competitive bulk pricing, Grade 6+ availability, and dispatch timelines.
              </p>
            </div>

            {/* Submitted Summary Strip (when arriving from Quote Form) */}
            {quote && (quote.businessType || quote.quantityRequired || quote.deliveryTimeline || quote.city) && (
              <div className="max-w-3xl mx-auto rounded-2xl bg-[#FAF7F2] border border-[#EAE0D3] p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
                {quote.businessType && (
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#965E44]">
                      Business Type
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#111111] mt-1">
                      {quote.businessType}
                    </p>
                  </div>
                )}
                {quote.quantityRequired && (
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#965E44]">
                      Quantity
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#111111] mt-1">
                      {quote.quantityRequired}
                    </p>
                  </div>
                )}
                {quote.deliveryTimeline && (
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#965E44]">
                      Timeline
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#111111] mt-1">
                      {quote.deliveryTimeline}
                    </p>
                  </div>
                )}
                {quote.city && (
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#965E44]">
                      City
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#111111] mt-1">
                      {quote.city}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Primary Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#1D9F4E] hover:from-[#166534] hover:to-[#15803D] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-[0_8px_22px_rgba(22,163,74,0.3)] hover:shadow-[0_10px_26px_rgba(22,163,74,0.4)] transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Send Details on WhatsApp</span>
              </a>

              <Link
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-[#D9CEBF] bg-[#FAF7F2] hover:border-[#15803D] text-[#222222] hover:text-[#15803D] font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span>Back to Home</span>
              </Link>
            </div>

            {/* Direct Contact Strip */}
            <div className="pt-4 border-t border-[#F2ECE3] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#6B635C]">
              <a
                href="tel:+919667148928"
                className="inline-flex items-center gap-1.5 font-semibold text-[#2A2A2A] hover:text-[#15803D] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#15803D]" />
                <span>{WHATSAPP_DISPLAY}</span>
              </a>
              <a
                href="mailto:info@az-og.com"
                className="inline-flex items-center gap-1.5 font-semibold text-[#2A2A2A] hover:text-[#15803D] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#15803D]" />
                <span>info@az-og.com</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#965E44]" />
                <span>Mon–Sat, 10 AM – 7 PM IST</span>
              </span>
            </div>
          </section>

          {/* Short Value Content Section */}
          <section className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#965E44]">
                WHY PARTNER WITH AZ-OG MAKHANA
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-[-0.02em]">
                Premium Bihar Makhana,{' '}
                <span className="font-serif italic font-normal text-[#15803D]">
                  Built for Wholesale Growth
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {VALUE_POINTS.map((item) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-[24px] bg-white border border-[#EAE0D3] p-6 shadow-2xs flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#ECFDF3] border border-[#BBF7D0] flex items-center justify-center shrink-0">
                      <IconComp className="w-5 h-5 text-[#15803D]" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-base font-bold text-[#111111]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <HomFooter />
    </div>
  );
};
