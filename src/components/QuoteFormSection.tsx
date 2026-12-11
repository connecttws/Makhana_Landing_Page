"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  User,
  Phone,
  MapPin,
  Store,
  Package,
  Clock,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { getQuoteWhatsAppUrl, WHATSAPP_DISPLAY } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface QuoteFormSectionProps {
  selectedProduct?: string;
  onClearProduct?: () => void;
}

const BUSINESS_TYPES = [
  'Retail Store / Grocery Shop',
  'Wholesale Business',
  'Distributor',
  'Other',
];

const QUANTITY_RANGES = [
  '10–25 kg',
  '25–50 kg',
  '50–100 kg',
  'More than 100 kg',
];

const DELIVERY_TIMELINES = [
  'Immediate',
  'Within 7 days',
  'Within 15 days',
  'Within 30 days',
];

export const QuoteFormSection: React.FC<QuoteFormSectionProps> = ({
  selectedProduct,
  onClearProduct,
}) => {
  const router = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [businessType, setBusinessType] = useState(BUSINESS_TYPES[0]);
  const [quantityRequired, setQuantityRequired] = useState(QUANTITY_RANGES[0]);
  const [deliveryTimeline, setDeliveryTimeline] = useState(DELIVERY_TIMELINES[0]);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [sheetSaved, setSheetSaved] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSheetSaved(false);

    if (!name.trim() || !phone.trim() || !city.trim()) {
      setErrorMsg('Please fill in your Name, Phone Number, and City.');
      return;
    }

    const cleanedDigits = phone.replace(/\D/g, '');
    if (cleanedDigits.length < 10) {
      setErrorMsg('Please enter a valid 10-digit Phone / WhatsApp number.');
      return;
    }

    const whatsappUrl = getQuoteWhatsAppUrl({
      name,
      phone,
      city,
      businessType,
      quantityRequired,
      deliveryTimeline,
      selectedProduct,
    });

    setIsSubmitting(true);
    let savedToSheet = false;
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          city: city.trim(),
          businessType,
          quantityRequired,
          deliveryTimeline,
          selectedProduct: selectedProduct || 'General Wholesale Enquiry',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not save to Google Sheet right now, you can still send via WhatsApp below.');
      } else {
        savedToSheet = true;
        setSheetSaved(true);
      }
    } catch {
      setErrorMsg('Network issue saving your quote. You can still send directly via WhatsApp below.');
    } finally {
      setIsSubmitting(false);
      setSubmittedUrl(whatsappUrl);
      try {
        sessionStorage.setItem(
          'azog_last_quote',
          JSON.stringify({
            name: name.trim(),
            city: city.trim(),
            businessType,
            quantityRequired,
            deliveryTimeline,
            selectedProduct: selectedProduct || '',
            whatsappUrl,
            sheetSaved: savedToSheet,
          })
        );
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
      router.push('/thank-you');
    }
  };

  return (
    <section
      id="get-quote"
      className="py-16 sm:py-24 bg-[#FFF8F1] border-b border-[#F0E5D8] scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#15803D] bg-[#DCFCE7] border border-[#BBF7D0] px-4 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#15803D]" />
            <span>WHOLESALE &amp; BULK QUOTE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#111111] tracking-[-0.03em] leading-tight">
            Request Your <span className="font-serif italic font-normal text-[#15803D]">Custom Quote.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#555555] font-normal leading-relaxed">
            Share your contact details and requirements below to receive direct farm-to-business wholesale pricing from AZ-OG Makhana.
          </p>
        </div>

        {/* Main Form Card */}
        <div className="rounded-[28px] sm:rounded-[32px] bg-white border border-[#E8DFD3] shadow-[0_18px_50px_rgba(21,128,61,0.07)] overflow-hidden">
          
          {/* Top Accent Bar */}
          <div className="bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#16A34A] px-6 sm:px-10 py-4 text-white flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#DCFCE7] shrink-0" />
              <span>Direct Farmer Supply · Grade 6+ Jumbo Makhana</span>
            </div>
            <span className="text-xs text-emerald-100 font-medium">
              Quick Desk: {WHATSAPP_DISPLAY}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-8">
            
            {/* Optional Selected Product Tag if user clicked Get Quote from a product card */}
            {selectedProduct && (
              <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#ECFDF3] border border-[#BBF7D0] text-xs sm:text-sm text-[#14532D]">
                <div>
                  <span className="font-medium text-[#15803D]">Selected Item: </span>
                  <strong className="font-bold">{selectedProduct}</strong>
                </div>
                {onClearProduct && (
                  <button
                    type="button"
                    onClick={onClearProduct}
                    className="text-xs font-semibold text-[#15803D] hover:underline cursor-pointer shrink-0"
                  >
                    Clear
                  </button>
                )}
              </div>
            )}

            {/* Step 1: Contact Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-[#F2ECE3] pb-2.5">
                <span className="w-6 h-6 rounded-full bg-[#15803D] text-white text-xs font-bold flex items-center justify-center">
                  1
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[#111111]">
                  Contact Details
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
                <div>
                  <label htmlFor="quote-name" className="block text-xs font-semibold text-[#333333] mb-1.5">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#15803D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="quote-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E5DDD2] text-sm text-[#111111] placeholder-stone-400 focus:outline-none focus:bg-white focus:border-[#15803D] focus:ring-2 focus:ring-[#15803D]/15 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="quote-phone" className="block text-xs font-semibold text-[#333333] mb-1.5">
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#15803D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E5DDD2] text-sm text-[#111111] placeholder-stone-400 focus:outline-none focus:bg-white focus:border-[#15803D] focus:ring-2 focus:ring-[#15803D]/15 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="quote-city" className="block text-xs font-semibold text-[#333333] mb-1.5">
                    City <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#15803D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="quote-city"
                      name="city"
                      type="text"
                      required
                      placeholder="e.g., Delhi, Mumbai, Patna"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E5DDD2] text-sm text-[#111111] placeholder-stone-400 focus:outline-none focus:bg-white focus:border-[#15803D] focus:ring-2 focus:ring-[#15803D]/15 transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Business & Order Requirements */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 border-b border-[#F2ECE3] pb-2.5">
                <span className="w-6 h-6 rounded-full bg-[#15803D] text-white text-xs font-bold flex items-center justify-center">
                  2
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[#111111]">
                  Requirement Details
                </h3>
              </div>

              {/* Q1: Business Type */}
              <div className="space-y-2.5">
                <label className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#222222]">
                  <Store className="w-4 h-4 text-[#15803D]" />
                  <span>What type of business do you operate?</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {BUSINESS_TYPES.map((option) => {
                    const isSelected = businessType === option;
                    return (
                      <label
                        key={option}
                        className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-xs sm:text-[13px] font-medium cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#ECFDF3] border-[#15803D] text-[#14532D] font-semibold shadow-2xs ring-1 ring-[#15803D]/30'
                            : 'bg-[#FAF7F2] border-[#E5DDD2] text-[#333333] hover:border-[#16A34A]/60 hover:bg-white'
                        }`}
                      >
                        <input
                          type="radio"
                          name="business_type"
                          value={option}
                          checked={isSelected}
                          onChange={() => setBusinessType(option)}
                          className="accent-[#15803D] w-4 h-4 shrink-0"
                        />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Q2: Quantity Needed */}
              <div className="space-y-2.5">
                <label className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#222222]">
                  <Package className="w-4 h-4 text-[#15803D]" />
                  <span>How much quantity of Makhana do you need?</span>
                </label>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {QUANTITY_RANGES.map((option) => {
                    const isSelected = quantityRequired === option;
                    return (
                      <label
                        key={option}
                        className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-xs sm:text-[13px] font-medium cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#ECFDF3] border-[#15803D] text-[#14532D] font-semibold shadow-2xs ring-1 ring-[#15803D]/30'
                            : 'bg-[#FAF7F2] border-[#E5DDD2] text-[#333333] hover:border-[#16A34A]/60 hover:bg-white'
                        }`}
                      >
                        <input
                          type="radio"
                          name="quantity_required"
                          value={option}
                          checked={isSelected}
                          onChange={() => setQuantityRequired(option)}
                          className="accent-[#15803D] w-4 h-4 shrink-0"
                        />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Q3: Delivery Timeline */}
              <div className="space-y-2.5">
                <label className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#222222]">
                  <Clock className="w-4 h-4 text-[#15803D]" />
                  <span>How soon do you need the delivery?</span>
                </label>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {DELIVERY_TIMELINES.map((option) => {
                    const isSelected = deliveryTimeline === option;
                    return (
                      <label
                        key={option}
                        className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-xs sm:text-[13px] font-medium cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#ECFDF3] border-[#15803D] text-[#14532D] font-semibold shadow-2xs ring-1 ring-[#15803D]/30'
                            : 'bg-[#FAF7F2] border-[#E5DDD2] text-[#333333] hover:border-[#16A34A]/60 hover:bg-white'
                        }`}
                      >
                        <input
                          type="radio"
                          name="delivery_timeline"
                          value={option}
                          checked={isSelected}
                          onChange={() => setDeliveryTimeline(option)}
                          className="accent-[#15803D] w-4 h-4 shrink-0"
                        />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

            </div>

            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                {errorMsg}
              </div>
            )}

            {submittedUrl && (
              <div className="p-4 rounded-2xl bg-[#ECFDF3] border border-[#BBF7D0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#14532D]">
                  <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" />
                  <span>
                    {sheetSaved
                      ? 'Thank you! Your quote details are saved and ready on WhatsApp.'
                      : 'Thank you! Your quote request is ready on WhatsApp.'}
                  </span>
                </div>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#15803D] text-white text-xs font-bold hover:bg-[#166534] transition-colors shrink-0"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>Open WhatsApp Chat</span>
                </a>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#F2ECE3]">
              <p className="text-xs text-[#6B635C]">
                Instant response within 15 minutes during business hours (Mon–Sat, 10am–7pm IST).
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#1D9F4E] hover:from-[#166534] hover:to-[#15803D] disabled:opacity-60 text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-[0_8px_24px_rgba(22,163,74,0.3)] hover:shadow-[0_10px_28px_rgba(22,163,74,0.4)] transition-all flex items-center justify-center gap-2.5 cursor-pointer shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>{isSubmitting ? 'Submitting...' : 'Get My Quote'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
};
