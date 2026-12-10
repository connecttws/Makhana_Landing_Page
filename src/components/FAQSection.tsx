"use client";

import React, { useState } from 'react';
import { ChevronDown, Mail, Sparkles } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FAQItem {
  id: string;
  category: 'wholesale' | 'sourcing' | 'products';
  question: string;
  answer: string;
  highlight?: string;
}

const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'wholesale',
    question: 'Does AZ-OG Makhana offer wholesale supply?',
    answer:
      'Yes, AZ-OG Makhana offers wholesale and bulk supply of premium-quality raw and flavoured makhana. We cater to wholesalers, distributors, retailers, supermarkets and food businesses across India.',
    highlight: 'Pan-India Wholesale & Bulk Supply',
  },
  {
    id: 'faq-2',
    category: 'wholesale',
    question: 'What is the minimum order quantity (MOQ)?',
    answer:
      'Our minimum order quantity starts from 10 KG. Buyers can contact our team to discuss their product selection and bulk purchasing requirements.',
    highlight: 'MOQ Starts from 10 KG',
  },
  {
    id: 'faq-3',
    category: 'sourcing',
    question: 'Where is your makhana sourced from?',
    answer:
      "Our makhana is sourced from Bihar, one of India's major makhana-producing regions. We focus on product selection and grading to meet different business requirements.",
    highlight: 'Direct Sourcing from Bihar',
  },
  {
    id: 'faq-4',
    category: 'products',
    question: 'What types of makhana are available for wholesale?',
    answer:
      'We offer two main product categories: premium raw makhana and flavoured makhana. Buyers can enquire about available varieties and suitable bulk purchasing options.',
    highlight: 'Raw & Flavoured Varieties',
  },
  {
    id: 'faq-5',
    category: 'sourcing',
    question: 'Which grades of raw makhana do you supply?',
    answer:
      'We offer premium Grade 6+ jumbo raw makhana. For product specifications and availability, you can contact our wholesale team.',
    highlight: 'Premium Grade 6+ Jumbo Size',
  },
  {
    id: 'faq-6',
    category: 'products',
    question: 'Can I purchase raw makhana for my own brand?',
    answer:
      'Yes, businesses can enquire about raw makhana sourcing for their own brand, repackaging or further processing requirements.',
    highlight: 'Own Brand & Repackaging Sourcing',
  },
  {
    id: 'faq-7',
    category: 'wholesale',
    question: 'Do you supply makhana to distributors and wholesalers?',
    answer:
      'Yes, we welcome enquiries from wholesalers, distributors, stockists and bulk traders interested in sourcing makhana for their business.',
    highlight: 'Distributors, Stockists & Bulk Traders',
  },
];

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredFaqs =
    activeCategory === 'all'
      ? FAQS
      : FAQS.filter((f) => f.category === activeCategory);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-[#FFF8F1] border-b border-[#F0E5D8]">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#965E44]">
            <span className="w-2 h-2 rounded-full bg-[#965E44]" />
            <span>GOT QUESTIONS?</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111111]">
            Frequently Asked <span className="font-serif italic font-normal text-[#965E44]">Questions.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#6B635C] font-normal leading-relaxed pt-1">
            Everything you need to know about wholesale supply, bulk orders, private-label packaging, and distribution.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {[
            { id: 'all', label: 'All Questions' },
            { id: 'wholesale', label: 'Wholesale & MOQ' },
            { id: 'sourcing', label: 'Origin & Grades' },
            { id: 'products', label: 'Products & Brand' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#1F5C4A] text-white shadow-xs'
                  : 'bg-white text-[#555555] hover:text-[#1F5C4A] border border-[#EBE4D8]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordion Questions List */}
        <div className="space-y-3.5">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`rounded-[22px] transition-all duration-300 overflow-hidden border ${
                  isOpen
                    ? 'bg-[#FAF7F2] border-[#1F5C4A]/40 shadow-md ring-1 ring-[#1F5C4A]/10'
                    : 'bg-white border-[#EBE4D8] hover:border-stone-300 shadow-2xs'
                }`}
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full py-5 px-6 sm:px-7 text-left flex items-center justify-between gap-4 cursor-pointer group"
                  aria-expanded={isOpen}
                >
                  <span
                    className={`text-sm sm:text-base font-bold transition-colors ${
                      isOpen ? 'text-[#1F5C4A]' : 'text-[#111111] group-hover:text-[#1F5C4A]'
                    }`}
                  >
                    {faq.question}
                  </span>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'bg-[#1F5C4A] text-white rotate-180'
                        : 'bg-[#FAF6F0] text-stone-600 group-hover:bg-[#1F5C4A] group-hover:text-white'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-7 pb-6 pt-1 text-xs sm:text-[13.5px] text-[#555555] leading-relaxed border-t border-[#F0E5D8] space-y-3 animate-in fade-in duration-200">
                    <p>{faq.answer}</p>
                    {faq.highlight && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F3EE] text-[11px] font-semibold text-[#1F5C4A]">
                        <Sparkles className="w-3.5 h-3.5 text-[#1F5C4A]" />
                        <span>{faq.highlight}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Concierge Assistance Box */}
        <div className="rounded-[26px] bg-white border border-[#EBE4D8] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base font-bold text-[#111111]">
              Looking for bulk pricing or dealership details?
            </h4>
            <p className="text-xs text-stone-500">
              Our wholesale &amp; distributor desk is available Mon–Sat (10am–7pm IST).
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="mailto:azogmakhana@gmail.com"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-stone-300 text-xs font-semibold text-[#2A2A2A] hover:border-[#1F5C4A] hover:text-[#1F5C4A] transition-colors bg-white shadow-2xs"
            >
              <Mail className="w-3.5 h-3.5 text-[#1F5C4A]" />
              <span>Email Us</span>
            </a>
            <a
              href="https://wa.me/919667148928?text=Hi%2C%20I%20want%20to%20buy%20Makhana.%20Please%20share%20wholesale%20details%20and%20pricing."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#15803D] to-[#16A34A] text-white text-xs font-bold hover:from-[#166534] hover:to-[#15803D] transition-all shadow-sm"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-white shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
