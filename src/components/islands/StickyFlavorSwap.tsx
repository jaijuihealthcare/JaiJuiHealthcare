import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import type { FlavorItem } from '@data/types';
import { ReactButton } from '@components/ui/ReactButton';
import 'swiper/css';

interface StickyFlavorSwapProps {
  flavors: FlavorItem[];
}

export function StickyFlavorSwap({ flavors }: StickyFlavorSwapProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const mobileSwiperRef = useRef<SwiperType | null>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    blockRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(idx);
            }
          });
        },
        {
          threshold: 0.45,
          rootMargin: '-15% 0px -25% 0px',
        }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [flavors]);

  return (
    <>
      {/* 1. Mobile (<768px): 1-slide Swiper with 120x120 round ingredient image + text + full-width button + 3 dots */}
      <div className="md:hidden">
        <Swiper
          slidesPerView={1}
          spaceBetween={12}
          onSwiper={(s) => (mobileSwiperRef.current = s)}
          onSlideChange={(s) => setMobileIndex(s.activeIndex)}
        >
          {flavors.map((flavor) => (
            <SwiperSlide key={flavor.id}>
              <div className="flex flex-col items-center text-center px-1 py-2">
                <div className="w-[120px] h-[120px] rounded-full overflow-hidden mb-5 border-2 border-white shadow-xs bg-white">
                  <img
                    src={flavor.ingredientThumb}
                    alt={flavor.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="yum-h3 text-[#1d1d1f] mb-3">{flavor.title}</h3>
                <p className="text-[15.5px] text-[#444444] leading-[1.625] mb-6">
                  {flavor.description}
                </p>
                <ReactButton
                  variant="outline"
                  href={flavor.ctaHref}
                  className="w-full"
                >
                  {flavor.ctaLabel}
                </ReactButton>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="flex items-center justify-center gap-2 mt-5">
          {flavors.map((f, idx) => (
            <button
              key={f.id}
              type="button"
              onClick={() => mobileSwiperRef.current?.slideTo(idx)}
              aria-label={`Flavor ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                mobileIndex === idx
                  ? 'w-5 bg-[#1d1d1f]'
                  : 'w-2 bg-[#1d1d1f]/25'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 2. Tablet ONLY (768..1024px): 3 Stacked Cards — strictly hidden on >=1025px Laptop/Desktop! */}
      <div className="hidden md:flex lg:hidden flex-col gap-6">
        {flavors.map((flavor) => (
          <div
            key={flavor.id}
            className="rounded-[20px] bg-white/70 p-7 flex items-center gap-7"
          >
            <div className="w-[120px] h-[120px] rounded-full overflow-hidden shrink-0 border-2 border-white shadow-xs bg-white">
              <img
                src={flavor.ingredientThumb}
                alt={flavor.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h3 className="yum-h3 text-[#1d1d1f] mb-2">{flavor.title}</h3>
              <p className="text-[15.5px] text-[#444444] leading-[1.6] mb-5">
                {flavor.description}
              </p>
              <ReactButton variant="outline" href={flavor.ctaHref}>
                {flavor.ctaLabel}
              </ReactButton>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Desktop/Laptop (>=1025px): True 50/50 Sticky Left Packaging Photo + Right Scrolling Blocks */}
      <div className="hidden lg:grid grid-cols-2 gap-16 items-start">
        <div className="sticky top-[96px] w-full">
          <div className="relative w-full h-[560px] xl:h-[620px] rounded-[20px] overflow-hidden bg-[#ece7da]">
            {flavors.map((flavor, idx) => (
              <img
                key={flavor.id}
                src={flavor.packImage}
                alt={flavor.title}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                  activeIndex === idx
                    ? 'opacity-100 scale-100 z-10'
                    : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="w-full space-y-16">
          {flavors.map((flavor, idx) => (
            <div
              key={flavor.id}
              ref={(el) => {
                blockRefs.current[idx] = el;
              }}
              className="flex flex-col items-start max-w-[520px] min-h-[340px] justify-center"
            >
              <div className="w-[80px] h-[80px] rounded-full overflow-hidden mb-4 border-2 border-white shadow-xs bg-white">
                <img
                  src={flavor.ingredientThumb}
                  alt={flavor.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="yum-h3 text-[#1d1d1f] mb-3">{flavor.title}</h3>
              <p className="text-[16px] text-[#444444] leading-[1.625] mb-6">
                {flavor.description}
              </p>
              <ReactButton variant="outline" href={flavor.ctaHref}>
                {flavor.ctaLabel}
              </ReactButton>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
