import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProductItem } from '@data/types';
import { ProductCard } from '@components/ui/ProductCard';
import 'swiper/css';

interface ProductCarouselProps {
  products: ProductItem[];
}

export function ProductCarousel({ products }: ProductCarouselProps) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [snapCount, setSnapCount] = useState(
    Math.max(1, products.length - 3)
  );

  return (
    <div className="relative group/carousel">
      {/* Exact yum.nextsky.co breakpoints: 2 slides on mobile (12px gap), 3 on tablet, 4 on >=1200px */}
      <Swiper
        spaceBetween={12}
        slidesPerView={2}
        breakpoints={{
          768: { slidesPerView: 3, spaceBetween: 20 },
          1200: { slidesPerView: 4, spaceBetween: 24 },
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          setIsBeginning(swiper.isBeginning);
          setIsEnd(swiper.isEnd);
          setSnapCount(swiper.snapGrid.length);
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.snapIndex);
          setIsBeginning(swiper.isBeginning);
          setIsEnd(swiper.isEnd);
          setSnapCount(swiper.snapGrid.length);
        }}
        onBreakpoint={(swiper) => {
          setSnapCount(swiper.snapGrid.length);
          setIsBeginning(swiper.isBeginning);
          setIsEnd(swiper.isEnd);
        }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id} className="!h-auto">
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Desktop Floating Prev/Next Arrows */}
      {snapCount > 1 && (
        <>
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            disabled={isBeginning}
            aria-label="Previous products"
            className={`hidden lg:flex absolute -left-5 top-[36%] -translate-y-1/2 z-20 w-[44px] h-[44px] rounded-full bg-white border border-[#e5e5e5] shadow-md items-center justify-center text-[#1d1d1f] transition-all duration-250 cursor-pointer hover:bg-[#045a2f] hover:text-white hover:border-[#045a2f] ${
              isBeginning
                ? 'opacity-0 pointer-events-none'
                : 'opacity-0 group-hover/carousel:opacity-100'
            }`}
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            disabled={isEnd}
            aria-label="Next products"
            className={`hidden lg:flex absolute -right-5 top-[36%] -translate-y-1/2 z-20 w-[44px] h-[44px] rounded-full bg-white border border-[#e5e5e5] shadow-md items-center justify-center text-[#1d1d1f] transition-all duration-250 cursor-pointer hover:bg-[#045a2f] hover:text-white hover:border-[#045a2f] ${
              isEnd
                ? 'opacity-0 pointer-events-none'
                : 'opacity-0 group-hover/carousel:opacity-100'
            }`}
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.8} />
          </button>
        </>
      )}

      {/* Pagination Dots */}
      {snapCount > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6 md:mt-8">
          {Array.from({ length: snapCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => swiperRef.current?.slideTo(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx
                  ? 'w-5 md:w-6 bg-[#1d1d1f]'
                  : 'w-2 bg-[#1d1d1f]/25 hover:bg-[#1d1d1f]/50'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
