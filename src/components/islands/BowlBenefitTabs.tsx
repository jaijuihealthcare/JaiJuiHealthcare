import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { MoveHorizontal } from 'lucide-react';
import type { BowlTabItem } from '@data/types';
import { ReactButton } from '@components/ui/ReactButton';
import 'swiper/css';

interface BowlBenefitTabsProps {
  tabs: BowlTabItem[];
}

export function BowlBenefitTabs({ tabs }: BowlBenefitTabsProps) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? '');
  const [splitPos, setSplitPos] = useState(50);
  const [calloutIdx, setCalloutIdx] = useState(0);
  const [calloutSnaps, setCalloutSnaps] = useState(4);
  const calloutSwiperRef = useRef<SwiperType | null>(null);

  const activeTab = tabs.find((t) => t.id === activeId) ?? tabs[0];
  if (!activeTab) return null;

  const allCallouts = [...activeTab.leftCallouts, ...activeTab.rightCallouts];

  return (
    <div>
      {/* Single-Row Horizontally Scrollable Pill Tabs on Mobile, Centered on >=640px */}
      <div className="flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-center gap-2.5 overflow-x-auto no-scrollbar pb-1 mb-8 md:mb-12">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveId(tab.id);
                setSplitPos(50);
                setCalloutIdx(0);
              }}
              className={`relative shrink-0 px-6 py-2.5 md:py-3 rounded-[30px] text-[15px] md:text-[15.5px] font-medium transition-all duration-300 cursor-pointer border ${
                isActive
                  ? 'bg-[#045a2f] text-white border-[#045a2f] shadow-xs'
                  : 'bg-[#f3f1ea] text-[#1d1d1f] border-transparent hover:border-[#045a2f]/40'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.32, ease: [0.2, 0.75, 0.5, 1] }}
        >
          {/* Desktop (>=1025px): Flanking Left 2 + Split Bowl + Right 2 */}
          <div className="hidden lg:grid grid-cols-12 items-center gap-6 max-w-[1260px] mx-auto">
            <div className="col-span-4 space-y-12">
              {activeTab.leftCallouts.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-row-reverse items-start text-right gap-4"
                >
                  {item.iconUrl && (
                    <div className="w-[56px] h-[56px] rounded-full bg-[#f3f1ea] flex items-center justify-center shrink-0 overflow-hidden p-2">
                      <img
                        src={item.iconUrl}
                        alt={item.title}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                  <div>
                    <h3 className="text-[20px] font-semibold text-[#1d1d1f] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-[15.5px] text-[#444444] leading-[1.6]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="col-span-4 flex items-center justify-center">
              <div className="w-[375px] aspect-square relative rounded-[20px] overflow-hidden select-none">
                <img
                  src={activeTab.rightBowlImage}
                  alt={`${activeTab.label} prepared bowl`}
                  className="absolute inset-0 w-full h-full object-cover"
                  draggable={false}
                />
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
                >
                  <img
                    src={activeTab.leftBowlImage}
                    alt={`${activeTab.label} raw ingredients`}
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                </div>
                <div
                  className="absolute inset-y-0 w-[2px] bg-white/90 shadow-md pointer-events-none"
                  style={{ left: `${splitPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white text-[#1d1d1f] shadow-md flex items-center justify-center">
                    <MoveHorizontal className="w-4 h-4" />
                  </div>
                </div>
                <input
                  type="range"
                  min={10}
                  max={90}
                  value={splitPos}
                  onChange={(e) => setSplitPos(Number(e.target.value))}
                  aria-label="Compare raw ingredients and prepared bowl"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
                />
              </div>
            </div>

            <div className="col-span-4 space-y-12">
              {activeTab.rightCallouts.map((item, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  {item.iconUrl && (
                    <div className="w-[56px] h-[56px] rounded-full bg-[#f3f1ea] flex items-center justify-center shrink-0 overflow-hidden p-2">
                      <img
                        src={item.iconUrl}
                        alt={item.title}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                  <div>
                    <h3 className="text-[20px] font-semibold text-[#1d1d1f] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-[15.5px] text-[#444444] leading-[1.6]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile & Tablet (<1025px): Split Bowl on Top + Swiper Callouts (1 slide mobile, 2 slides tablet) + Pagination Dots */}
          <div className="lg:hidden">
            <div className="w-full max-w-[340px] sm:max-w-[380px] aspect-[0.92] mx-auto mb-7 relative rounded-[20px] overflow-hidden select-none">
              <img
                src={activeTab.rightBowlImage}
                alt={`${activeTab.label} prepared bowl`}
                className="absolute inset-0 w-full h-full object-cover"
                draggable={false}
              />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
              >
                <img
                  src={activeTab.leftBowlImage}
                  alt={`${activeTab.label} raw ingredients`}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </div>
              <div
                className="absolute inset-y-0 w-[2px] bg-white/90 shadow-md pointer-events-none"
                style={{ left: `${splitPos}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white text-[#1d1d1f] shadow-md flex items-center justify-center">
                  <MoveHorizontal className="w-4 h-4" />
                </div>
              </div>
              <input
                type="range"
                min={10}
                max={90}
                value={splitPos}
                onChange={(e) => setSplitPos(Number(e.target.value))}
                aria-label="Compare raw ingredients and prepared bowl"
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
              />
            </div>

            <Swiper
              observer
              observeParents
              slidesPerView={1}
              spaceBetween={14}
              breakpoints={{
                768: { slidesPerView: 2, spaceBetween: 20 },
              }}
              onSwiper={(s) => {
                calloutSwiperRef.current = s;
                setCalloutSnaps(s.snapGrid.length);
              }}
              onSlideChange={(s) => {
                setCalloutIdx(s.snapIndex);
                setCalloutSnaps(s.snapGrid.length);
              }}
              onBreakpoint={(s) => setCalloutSnaps(s.snapGrid.length)}
            >
              {allCallouts.map((item, idx) => (
                <SwiperSlide key={idx} className="!h-auto">
                  <div className="h-full rounded-[18px] bg-[#f3f1ea]/75 p-5 flex flex-col items-center text-center">
                    {item.iconUrl && (
                      <div className="w-[54px] h-[54px] rounded-full bg-white flex items-center justify-center mb-3.5 p-2">
                        <img
                          src={item.iconUrl}
                          alt={item.title}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}
                    <h3 className="text-[18.5px] font-semibold text-[#1d1d1f] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-[15px] text-[#444444] leading-[1.6]">
                      {item.description}
                    </p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {calloutSnaps > 1 && (
              <div className="flex items-center justify-center gap-2 mt-5">
                {Array.from({ length: calloutSnaps }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => calloutSwiperRef.current?.slideTo(i)}
                    aria-label={`Benefit slide ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      calloutIdx === i
                        ? 'w-5 bg-[#1d1d1f]'
                        : 'w-2 bg-[#1d1d1f]/25'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="mt-8 md:mt-11 text-center">
            <ReactButton variant="primary" href={activeTab.ctaHref}>
              {activeTab.ctaLabel}
            </ReactButton>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
