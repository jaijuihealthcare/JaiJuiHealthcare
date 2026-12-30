import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { AnnouncementItem } from '@data/types';

interface AnnouncementBarProps {
  items: AnnouncementItem[];
}

export function AnnouncementBar({ items }: AnnouncementBarProps) {
  const [index, setIndex] = useState(0);
  const total = items.length;

  useEffect(() => {
    if (total <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [total]);

  const current = items[index] ?? items[0];
  if (!current) return null;

  return (
    <div className="w-full h-[40px] bg-[#cdd7a9] text-[#1d1d1f] relative z-50 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-[560px] px-4 flex items-center justify-between gap-3 h-full">
        <button
          type="button"
          onClick={() => setIndex((prev) => (prev - 1 + total) % total)}
          aria-label="Previous announcement"
          className="w-7 h-7 flex items-center justify-center rounded-full text-[#1d1d1f]/80 hover:text-[#1d1d1f] transition-colors cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-[15px] h-[15px]" strokeWidth={1.8} />
        </button>

        <div className="relative h-[24px] flex-1 overflow-hidden flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.26, ease: [0.2, 0.75, 0.5, 1] }}
              className="text-[13.5px] sm:text-[14px] font-medium text-[#1d1d1f] truncate text-center"
            >
              <span>{current.text} </span>
              <a
                href={current.href}
                className="yum-underline-always font-medium text-[#1d1d1f] ml-0.5"
              >
                {current.ctaLabel}
              </a>
            </motion.p>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => setIndex((prev) => (prev + 1) % total)}
          aria-label="Next announcement"
          className="w-7 h-7 flex items-center justify-center rounded-full text-[#1d1d1f]/80 hover:text-[#1d1d1f] transition-colors cursor-pointer shrink-0"
        >
          <ChevronRight className="w-[15px] h-[15px]" strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
}
