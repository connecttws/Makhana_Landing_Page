"use client";

import React, { useState, useEffect } from 'react';
import { X, Copy, Check, Phone, Send, Sparkles } from 'lucide-react';
import {
  EnquiryContext,
  WHATSAPP_DISPLAY,
  buildWhatsAppEnquiryMessage,
  getWhatsAppEnquiryUrl,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface WhatsAppEnquiryModalProps {
  isOpen: boolean;
  context: EnquiryContext;
  onClose: () => void;
}

const QUANTITY_OPTIONS = [
  'Sample / Single Pack',
  '10 KG (Wholesale Min.)',
  '25 KG Bulk Order',
  '50+ KG Distributor',
  'Buy 2 Get 1 Combo',
];

export const WhatsAppEnquiryModal: React.FC<WhatsAppEnquiryModalProps> = ({
  isOpen,
  context,
  onClose,
}) => {
  const [quantityOption, setQuantityOption] = useState<string>(
    context.defaultQuantity || '10 KG (Wholesale Min.)'
  );
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  // Sync default quantity whenever a new product enquiry triggers the modal
  useEffect(() => {
    if (isOpen) {
      setQuantityOption(context.defaultQuantity || '10 KG (Wholesale Min.)');
      setCopied(false);
    }
  }, [isOpen, context.productName, context.defaultQuantity]);

  if (!isOpen) return null;

  const formattedMessage = buildWhatsAppEnquiryMessage({
    productName: context.productName,
    packWeight: context.packWeight,
    price: context.price,
    quantityOption,
    customerName,
    customerPhone,
    customerCity,
    notes,
  });

  const whatsappUrl = getWhatsAppEnquiryUrl(formattedMessage);

  const handleCopyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-enquiry-title"
    >
      <div className="bg-[#FFF8F1] w-full max-w-2xl rounded-[28px] shadow-2xl border border-[#E7DFD4] overflow-hidden my-auto">
        
        {/* Top Green Header */}
        <div className="bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#16A34A] px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
              <WhatsAppIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 id="whatsapp-enquiry-title" className="text-base sm:text-lg font-bold text-white leading-tight">
                WhatsApp Direct Enquiry
              </h3>
              <p className="text-xs text-emerald-100">
                AZ-OG Makhana Official Desk · {WHATSAPP_DISPLAY}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close Enquiry Modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-7 space-y-5 max-h-[82vh] overflow-y-auto">
          
          {/* Selected Product Summary Card */}
          <div className="flex items-center gap-4 bg-white p-3.5 rounded-2xl border border-[#EBE4D8] shadow-2xs">
            <div className="w-16 h-16 rounded-xl bg-[#FAF4EC] overflow-hidden shrink-0 border border-[#F0E5D8]">
              <img
                src={
                  context.image ||
                  '/images/ag-og/WhatsApp%20Image%202026-12-01%20at%2011.13.36%20AM.jpeg'
                }
                alt={context.productName}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              {context.badge && (
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#DCFCE7] text-[#15803D] mb-1">
                  {context.badge}
                </span>
              )}
              <h4 className="text-sm sm:text-base font-bold text-[#111111] truncate">
                {context.productName}
              </h4>
              <div className="flex items-center gap-3 text-xs text-[#6B635C] mt-0.5">
                {context.packWeight && <span>{context.packWeight}</span>}
                {context.price && (
                  <span className="font-bold text-[#15803D]">₹{context.price}.00</span>
                )}
              </div>
            </div>
          </div>

          {/* Quantity / Requirement Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[#1F5C4A] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#16A34A]" />
              <span>Select Quantity / Requirement</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {QUANTITY_OPTIONS.map((opt) => {
                const isSelected = quantityOption === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setQuantityOption(opt)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-[#15803D] text-white border-[#15803D] shadow-sm'
                        : 'bg-white text-[#2A2A2A] border-[#E0D6C8] hover:border-[#16A34A] hover:text-[#15803D]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Customer Quick Info */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="enquiry-name" className="block text-[11px] font-semibold text-[#555555] mb-1">
                Your Name (Optional)
              </label>
              <input
                id="enquiry-name"
                name="name"
                type="text"
                placeholder="e.g., Rahul Verma"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD5C7] text-xs text-[#111111] placeholder-stone-400 focus:outline-none focus:border-[#16A34A]"
              />
            </div>

            <div>
              <label htmlFor="enquiry-phone" className="block text-[11px] font-semibold text-[#555555] mb-1">
                Phone Number (Optional)
              </label>
              <input
                id="enquiry-phone"
                name="phone"
                type="tel"
                placeholder="e.g., 98XXXXXXXX"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD5C7] text-xs text-[#111111] placeholder-stone-400 focus:outline-none focus:border-[#16A34A]"
              />
            </div>

            <div>
              <label htmlFor="enquiry-city" className="block text-[11px] font-semibold text-[#555555] mb-1">
                City / State (Optional)
              </label>
              <input
                id="enquiry-city"
                name="city"
                type="text"
                placeholder="e.g., Delhi / Mumbai"
                value={customerCity}
                onChange={(e) => setCustomerCity(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD5C7] text-xs text-[#111111] placeholder-stone-400 focus:outline-none focus:border-[#16A34A]"
              />
            </div>
          </div>

          {/* Optional Custom Message */}
          <div>
            <label htmlFor="enquiry-notes" className="block text-[11px] font-semibold text-[#555555] mb-1">
              Additional Note (Optional)
            </label>
            <input
              id="enquiry-notes"
              name="message"
              type="text"
              placeholder="e.g., Need Grade 6+ raw jumbo quotation for monthly supply"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD5C7] text-xs text-[#111111] placeholder-stone-400 focus:outline-none focus:border-[#16A34A]"
            />
          </div>

          {/* Live WhatsApp Enquiry Template Preview */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#15803D]">
                WhatsApp Enquiry Template Preview
              </span>
              <button
                type="button"
                onClick={handleCopyTemplate}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#15803D] hover:text-[#14532D] bg-[#DCFCE7] px-3 py-1 rounded-full transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 stroke-[3]" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy Template</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[#ECFDF3] border border-[#BBF7D0] text-xs text-[#14532D] whitespace-pre-wrap font-sans leading-relaxed shadow-inner">
              {formattedMessage}
            </div>
          </div>

          {/* Primary Action Row */}
          <div className="pt-1 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="submit"
              className="w-full flex-1 py-3.5 px-6 rounded-full bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#1D9F4E] hover:from-[#166534] hover:to-[#15803D] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-[0_8px_24px_rgba(22,163,74,0.32)] transition-all flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <WhatsAppIcon className="w-4.5 h-4.5" />
              <span>Send Enquiry on WhatsApp</span>
              <Send className="w-3.5 h-3.5" />
            </button>

            <a
              href="tel:+919667148928"
              className="w-full sm:w-auto py-3.5 px-5 rounded-full bg-white border border-[#15803D]/30 hover:border-[#15803D] text-[#15803D] font-semibold text-xs flex items-center justify-center gap-2 transition-colors shrink-0"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{WHATSAPP_DISPLAY}</span>
            </a>
          </div>

        </form>
      </div>
    </div>
  );
};
