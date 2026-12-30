import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import type { TestimonialItem } from '@data/types';
import { StarRating } from '@components/ui/StarRating';
import { addToCart } from '@stores/cartStore';
import 'swiper/css';

interface TestimonialSliderProps {
  testimonials: TestimonialItem[];
}

export function TestimonialSlider({ testimonials }: TestimonialSliderProps) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(1);

  return (
    <div className="relative group/reviews">
      {/* Exact yum.nextsky.co breakpoints: 1.3 on mobile (12px gap), 2 on tablet, 4 on >=1200px */}
      <Swiper
        spaceBetween={12}
        slidesPerView={1.3}
        breakpoints={{
          768: { slidesPerView: 2, spaceBetween: 20 },
          1025: { slidesPerView: 3, spaceBetween: 24 },
          1200: { slidesPerView: 4, spaceBetween: 24 },
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          setSnapCount(swiper.snapGrid.length);
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.snapIndex);
          setSnapCount(swiper.snapGrid.length);
        }}
        onBreakpoint={(swiper) => {
          setSnapCount(swiper.snapGrid.length);
        }}
      >
        {testimonials.map((item) => (
          <SwiperSlide key={item.id} className="!h-auto">
            <article className="h-full rounded-[20px] border border-[#e5e5e5] bg-white overflow-hidden flex flex-col">
              <div className="aspect-[1.18] w-full overflow-hidden bg-[#f5f5f5]">
                <img
                  src={item.petImage}
                  alt={item.customerName}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="p-5 md:p-6 flex flex-col flex-1">
                <div className="flex items-center flex-wrap gap-2 mb-2">
                  <span className="text-[15.5px] font-semibold text-[#1d1d1f]">
                    {item.customerName}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[13px] text-[#666666]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#045a2f]" />
                    {item.verifiedLabel}
                  </span>
                </div>

                <div className="mb-2.5">
                  <StarRating rating={item.rating} size={12} />
                </div>

                <h3 className="text-[16px] font-semibold text-[#1d1d1f] mb-1.5">
                  {item.reviewTitle}
                </h3>

                <p className="text-[15px] text-[#444444] leading-[1.6] mb-5 flex-1">
                  {item.quote}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      id: item.product.id,
                      title: item.product.title,
                      price: item.product.numericPrice,
                      image: item.product.image,
                    })
                  }
                  className="pt-4 border-t border-[#e5e5e5] flex items-center gap-3 text-left w-full group/mini cursor-pointer"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-[46px] h-[46px] md:w-[50px] md:h-[50px] rounded-[12px] object-cover bg-[#f5f5f5] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[14px] md:text-[14.5px] font-medium text-[#1d1d1f] truncate group-hover/mini:text-[#045a2f] transition-colors">
                      {item.product.title}
                    </p>
                    <div className="flex items-center gap-1.5 text-[13.5px] md:text-[14px] font-medium">
                      <span className="text-[#c03e35]">
                        {item.product.price}
                      </span>
                      {item.product.compareAtPrice && (
                        <span className="text-[#666666] line-through text-[12.5px] md:text-[13px] font-normal">
                          {item.product.compareAtPrice}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>

      {snapCount > 1 && (
        <>
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous testimonials"
            className="hidden lg:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-[44px] h-[44px] rounded-full bg-white border border-[#e5e5e5] shadow-md items-center justify-center text-[#1d1d1f] opacity-0 group-hover/reviews:opacity-100 hover:bg-[#045a2f] hover:text-white transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next testimonials"
            className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-[44px] h-[44px] rounded-full bg-white border border-[#e5e5e5] shadow-md items-center justify-center text-[#1d1d1f] opacity-0 group-hover/reviews:opacity-100 hover:bg-[#045a2f] hover:text-white transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="hidden lg:flex items-center justify-center gap-2 mt-8">
            {Array.from({ length: snapCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => swiperRef.current?.slideTo(idx)}
                aria-label={`Testimonial page ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === idx
                    ? 'w-6 bg-[#1d1d1f]'
                    : 'w-2 bg-[#1d1d1f]/25'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
