import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { TimelineSlideItem } from '@data/types';
import { ReactButton } from '@components/ui/ReactButton';

interface TimelineCarouselProps {
  slides: TimelineSlideItem[];
}

export function TimelineCarousel({ slides }: TimelineCarouselProps) {
  const [index, setIndex] = useState(0);
  const total = slides.length;
  const current = slides[index] ?? slides[0];

  if (!current) return null;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <div className="rounded-[20px] overflow-hidden bg-[#ece7da] grid grid-cols-1 md:grid-cols-12">
      {/* Left 50% Cat Photo (stacks on top on mobile <768px, side-by-side on tablet/desktop >=768px) */}
      <div className="md:col-span-6 relative aspect-[1.16] md:aspect-auto md:min-h-[480px] lg:min-h-[540px] overflow-hidden bg-[#dddad0]">
        <AnimatePresence mode="wait">
          <motion.img
            key={current.id}
            src={current.image}
            alt={current.title}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.75, 0.5, 1] }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
      </div>

      {/* Right 50% Content + 1/3 Progress Controls */}
      <div className="md:col-span-6 p-6 sm:p-8 md:p-10 lg:p-16 flex flex-col justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.2, 0.75, 0.5, 1] }}
            className="my-auto"
          >
            <div className="w-[64px] h-[64px] md:w-[68px] md:h-[68px] rounded-full bg-white flex items-center justify-center mb-5 md:mb-6 shadow-xs overflow-hidden p-3.5">
              {current.iconUrl ? (
                <img
                  src={current.iconUrl}
                  alt={current.stepLabel}
                  className="w-full h-full object-contain"
                />
              ) : (
                <span className="text-[18px] font-bold text-[#045a2f]">
                  0{index + 1}
                </span>
              )}
            </div>

            <p className="yum-eyebrow text-[#045a2f] mb-2">
              {current.stepLabel}
            </p>
            <h3 className="yum-h3 text-[#1d1d1f] mb-3.5">{current.title}</h3>
            <p className="text-[15.5px] md:text-[16px] text-[#444444] leading-[1.65] mb-7 max-w-[460px]">
              {current.description}
            </p>

            <ReactButton
              variant="primary"
              href={current.ctaHref}
              className="w-full sm:w-auto"
            >
              {current.ctaLabel}
            </ReactButton>
          </motion.div>
        </AnimatePresence>

        {/* Bottom 1/3 Fraction + Progress Bar + Arrows */}
        <div className="pt-7 md:pt-10 mt-6 border-t border-[#dddad0] flex items-center gap-4 md:gap-5">
          <span className="text-[14.5px] font-semibold text-[#1d1d1f] tabular-nums shrink-0">
            {index + 1}/{total}
          </span>

          <div className="flex-1 h-[3px] bg-[#1d1d1f]/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#045a2f] rounded-full transition-all duration-400"
              style={{ width: `${((index + 1) / total) * 100}%` }}
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous milestone"
              className="w-[38px] h-[38px] md:w-[40px] md:h-[40px] rounded-full bg-white border border-[#dddad0] flex items-center justify-center text-[#1d1d1f] hover:bg-[#045a2f] hover:text-white hover:border-[#045a2f] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next milestone"
              className="w-[38px] h-[38px] md:w-[40px] md:h-[40px] rounded-full bg-white border border-[#dddad0] flex items-center justify-center text-[#1d1d1f] hover:bg-[#045a2f] hover:text-white hover:border-[#045a2f] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
