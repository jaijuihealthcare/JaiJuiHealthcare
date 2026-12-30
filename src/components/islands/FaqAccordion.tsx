import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@data/types';

interface FaqAccordionProps {
  faqs: FaqItem[];
}

export function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <div className="max-w-[890px] mx-auto space-y-3.5">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            className="rounded-[20px] bg-[#f3f1ea] overflow-hidden transition-colors duration-250"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="w-full px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="text-[17px] sm:text-[18px] font-semibold text-[#1d1d1f] leading-[1.35]">
                {faq.question}
              </span>
              <span
                className={`w-8 h-8 rounded-full bg-white/80 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              >
                <ChevronDown className="w-4 h-4 text-[#1d1d1f]" />
              </span>
            </button>

            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen
                  ? 'grid-rows-[1fr] opacity-100'
                  : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-6 sm:px-8 pb-6 pt-0 text-[15.5px] text-[#444444] leading-[1.65]">
                  {faq.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
