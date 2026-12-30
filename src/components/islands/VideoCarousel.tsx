import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import type { ShoppableVideoItem } from '@data/types';
import { openVideoLightbox } from '@stores/uiStore';
import 'swiper/css';

interface VideoCarouselProps {
  videos: ShoppableVideoItem[];
}

export function VideoCarousel({ videos }: VideoCarouselProps) {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <div className="relative group/videos">
      {/* Exact yum.nextsky.co breakpoints: 1.3 on mobile (12px gap), 3 on tablet (24px gap), 4.15 on >=1200px */}
      <Swiper
        spaceBetween={12}
        slidesPerView={1.3}
        breakpoints={{
          768: { slidesPerView: 3, spaceBetween: 24 },
          1200: { slidesPerView: 4.15, spaceBetween: 24 },
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
      >
        {videos.map((vid) => (
          <SwiperSlide key={vid.id}>
            <div
              role="button"
              tabIndex={0}
              onClick={() =>
                openVideoLightbox({
                  id: vid.id,
                  videoUrl: vid.videoUrl,
                  posterUrl: vid.posterUrl,
                  title: vid.title,
                  productTitle: vid.productTitle,
                  productPrice: vid.productPrice,
                  productImage: vid.productImage,
                })
              }
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openVideoLightbox({
                    id: vid.id,
                    videoUrl: vid.videoUrl,
                    posterUrl: vid.posterUrl,
                    title: vid.title,
                    productTitle: vid.productTitle,
                    productPrice: vid.productPrice,
                    productImage: vid.productImage,
                  });
                }
              }}
              className="group relative aspect-[0.68] w-full rounded-[20px] overflow-hidden bg-[#1d1d1f] cursor-pointer"
            >
              <img
                src={vid.posterUrl}
                alt={vid.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              <div className="absolute top-3.5 right-3.5 md:top-4 md:right-4 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/90 backdrop-blur-xs text-[#1d1d1f] flex items-center justify-center shadow-md group-hover:bg-[#045a2f] group-hover:text-white transition-colors">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </div>

              {vid.productTitle && (
                <div className="absolute inset-x-3 bottom-3 md:inset-x-3.5 md:bottom-3.5 rounded-[14px] bg-white/95 backdrop-blur-xs p-2.5 flex items-center gap-2.5 shadow-sm">
                  {vid.productImage && (
                    <img
                      src={vid.productImage}
                      alt={vid.productTitle}
                      className="w-9 h-9 md:w-10 md:h-10 rounded-[8px] object-cover bg-[#f5f5f5] shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="text-[12.5px] md:text-[13px] font-semibold text-[#1d1d1f] truncate">
                      {vid.productTitle}
                    </p>
                    {vid.productPrice && (
                      <p className="text-[12px] md:text-[12.5px] font-medium text-[#045a2f]">
                        {vid.productPrice}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        type="button"
        onClick={() => swiperRef.current?.slidePrev()}
        aria-label="Previous videos"
        className="hidden lg:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-[44px] h-[44px] rounded-full bg-white border border-[#e5e5e5] shadow-md items-center justify-center text-[#1d1d1f] opacity-0 group-hover/videos:opacity-100 hover:bg-[#045a2f] hover:text-white transition-all cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={() => swiperRef.current?.slideNext()}
        aria-label="Next videos"
        className="hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-[44px] h-[44px] rounded-full bg-white border border-[#e5e5e5] shadow-md items-center justify-center text-[#1d1d1f] opacity-0 group-hover/videos:opacity-100 hover:bg-[#045a2f] hover:text-white transition-all cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
