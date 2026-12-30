import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import type {
  AgeCategoryItem,
  BlogArticleItem,
  PhilosophyCardItem,
  QualityStampItem,
  VetExpertItem,
} from '@data/types';
import 'swiper/css';

function SwiperDots({
  count,
  active,
  onSelect,
}: {
  count: number;
  active: number;
  onSelect: (idx: number) => void;
}) {
  if (count <= 1) return null;
  return (
    <div className="flex items-center justify-center gap-2 mt-5">
      {Array.from({ length: count }).map((_, idx) => (
        <button
          key={idx}
          type="button"
          onClick={() => onSelect(idx)}
          aria-label={`Slide ${idx + 1}`}
          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
            active === idx ? 'w-5 bg-[#1d1d1f]' : 'w-2 bg-[#1d1d1f]/25'
          }`}
        />
      ))}
    </div>
  );
}

/* 1. 4 Quality Stamps: 1-slide Swiper + 4 dots (<768px) | 2x2 Grid (768..1024px) | 4-col Grid (>=1025px) */
export function QualityStampsResponsive({
  stamps,
}: {
  stamps: QualityStampItem[];
}) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [active, setActive] = useState(0);

  return (
    <>
      {/* Mobile (<768px): 1-slide Swiper with 4 pagination dots */}
      <div className="md:hidden">
        <Swiper
          slidesPerView={1}
          spaceBetween={10}
          onSwiper={(s) => (swiperRef.current = s)}
          onSlideChange={(s) => setActive(s.activeIndex)}
        >
          {stamps.map((stamp) => (
            <SwiperSlide key={stamp.id}>
              <div className="flex flex-col items-center text-center max-w-[300px] mx-auto py-1">
                <div className="w-[120px] h-[120px] mb-4 flex items-center justify-center">
                  <img
                    src={stamp.badgeImage}
                    alt={stamp.title}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="text-[15.5px] text-[#444444] leading-[1.6]">
                  {stamp.description}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <SwiperDots
          count={stamps.length}
          active={active}
          onSelect={(i) => swiperRef.current?.slideTo(i)}
        />
      </div>

      {/* Tablet (2x2) & Desktop/Laptop >=1025px (4-col single row) */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-[52px]">
        {stamps.map((stamp) => (
          <div
            key={stamp.id}
            className="flex flex-col items-center text-center max-w-[290px] mx-auto"
          >
            <div className="w-[110px] h-[110px] lg:w-[116px] lg:h-[116px] mb-5 flex items-center justify-center">
              <img
                src={stamp.badgeImage}
                alt={stamp.title}
                loading="lazy"
                className="w-full h-full object-contain transition-transform duration-500 hover:rotate-6"
              />
            </div>
            <p className="text-[15.5px] text-[#444444] leading-[1.6]">
              {stamp.description}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}

/* 2. Love at Every Age: 1.3-slide Swiper peek (<768px) | 3-col Grid (>=768px) */
export function AgeCategoriesResponsive({
  categories,
}: {
  categories: AgeCategoryItem[];
}) {
  const renderCard = (cat: AgeCategoryItem) => (
    <a
      href={cat.href}
      className="group yum-zoom-card relative block aspect-[0.747] rounded-[20px] overflow-hidden bg-[#ece7da]"
    >
      <img
        src={cat.image}
        alt={cat.title}
        loading="lazy"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />
      <div className="absolute inset-x-5 md:inset-x-6 bottom-5 md:bottom-6 flex items-end justify-between gap-3 text-white">
        <div>
          <h3 className="text-[21px] md:text-[24px] font-semibold text-white leading-tight mb-1">
            {cat.title}
          </h3>
          <p className="text-[14px] md:text-[14.5px] text-white/85 font-medium">
            {cat.productCount}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="w-[40px] h-[40px] md:w-[44px] md:h-[44px] rounded-full bg-white text-[#1d1d1f] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[#045a2f] group-hover:text-white"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </span>
      </div>
    </a>
  );

  return (
    <>
      <div className="md:hidden">
        <Swiper slidesPerView={1.3} spaceBetween={12}>
          {categories.map((cat) => (
            <SwiperSlide key={cat.id}>{renderCard(cat)}</SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="hidden md:grid md:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div key={cat.id}>{renderCard(cat)}</div>
        ))}
      </div>
    </>
  );
}

/* 3. Vet-Formulated Nutrition: 1.3-slide Swiper peek (<768px) | 3-col Grid (>=768px) */
export function VetExpertsResponsive({ vets }: { vets: VetExpertItem[] }) {
  const renderVet = (vet: VetExpertItem) => (
    <article className="h-full rounded-[20px] bg-[#ece7da] p-6 sm:p-8 lg:p-10 flex flex-col items-center text-center">
      <div className="w-[180px] h-[180px] md:w-[170px] md:h-[170px] lg:w-[240px] lg:h-[240px] rounded-full overflow-hidden mb-5 md:mb-6 bg-[#dddad0] shrink-0">
        <img
          src={vet.image}
          alt={vet.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <h3 className="text-[20px] lg:text-[22px] font-semibold text-[#1d1d1f] mb-1">
        {vet.name}
      </h3>
      <p className="text-[13.5px] lg:text-[14px] font-medium text-[#666666] mb-3.5">
        {vet.role}
      </p>
      <p className="text-[15px] lg:text-[15.5px] text-[#444444] leading-[1.6]">
        “{vet.quote}”
      </p>
    </article>
  );

  return (
    <>
      <div className="md:hidden">
        <Swiper slidesPerView={1.3} spaceBetween={12}>
          {vets.map((vet) => (
            <SwiperSlide key={vet.id} className="!h-auto">
              {renderVet(vet)}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="hidden md:grid md:grid-cols-3 gap-6">
        {vets.map((vet) => (
          <div key={vet.id} className="h-full">
            {renderVet(vet)}
          </div>
        ))}
      </div>
    </>
  );
}

/* 4. Why Yum Exists Philosophy Cards: 1.3/2-per-view Vertical Card Swiper (<1025px) | 3 Horizontal Stacked Cards (>=1025px) */
export function PhilosophyCardsResponsive({
  cards,
}: {
  cards: PhilosophyCardItem[];
}) {
  return (
    <>
      {/* Mobile (1.3 slides) & Tablet (2 slides): Vertical Cards */}
      <div className="lg:hidden">
        <Swiper
          slidesPerView={1.3}
          spaceBetween={12}
          breakpoints={{
            768: { slidesPerView: 2, spaceBetween: 20 },
          }}
        >
          {cards.map((card) => (
            <SwiperSlide key={card.id} className="!h-auto">
              <div className="h-full rounded-[20px] bg-white overflow-hidden flex flex-col shadow-2xs">
                <div className="w-full aspect-[0.88] overflow-hidden bg-[#ece7da]">
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h4 className="text-[19px] font-semibold text-[#1d1d1f] mb-1.5">
                    {card.title}
                  </h4>
                  <p className="text-[15px] text-[#444444] leading-[1.6]">
                    {card.description}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Desktop (>=1025px): 3 Stacked Horizontal Cards */}
      <div className="hidden lg:block space-y-5">
        {cards.map((card) => (
          <div
            key={card.id}
            className="rounded-[20px] bg-white p-6 flex items-center gap-5 shadow-2xs"
          >
            <div className="w-[148px] aspect-square rounded-[14px] overflow-hidden shrink-0 bg-[#ece7da]">
              <img
                src={card.image}
                alt={card.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div>
              <h4 className="text-[20px] font-semibold text-[#1d1d1f] mb-2">
                {card.title}
              </h4>
              <p className="text-[15.5px] text-[#444444] leading-[1.6]">
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* 5. Blog Posts: 1-slide Swiper + 3 dots (<768px) | 3-col Grid (>=768px) */
export function BlogArticlesResponsive({
  articles,
}: {
  articles: BlogArticleItem[];
}) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [active, setActive] = useState(0);

  const renderArticle = (post: BlogArticleItem) => (
    <article className="group flex flex-col">
      <a
        href={post.href}
        className="yum-zoom-card block aspect-[1.42] rounded-[20px] overflow-hidden bg-[#f5f5f5] mb-4 md:mb-5"
      >
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </a>
      <div className="mb-2.5">
        <span className="inline-flex items-center px-3.5 py-1 rounded-[30px] bg-[#f3f1ea] text-[13px] font-medium text-[#1d1d1f]">
          {post.category}
        </span>
      </div>
      <h3 className="text-[19px] lg:text-[22px] font-semibold text-[#1d1d1f] leading-[1.3] mb-2">
        <a href={post.href} className="yum-underline-link">
          {post.title}
        </a>
      </h3>
      <p className="text-[14px] text-[#666666]">
        {post.date} <span className="mx-1.5">•</span> {post.author}
      </p>
    </article>
  );

  return (
    <>
      <div className="md:hidden">
        <Swiper
          slidesPerView={1}
          spaceBetween={12}
          onSwiper={(s) => (swiperRef.current = s)}
          onSlideChange={(s) => setActive(s.activeIndex)}
        >
          {articles.map((post) => (
            <SwiperSlide key={post.id}>{renderArticle(post)}</SwiperSlide>
          ))}
        </Swiper>
        <SwiperDots
          count={articles.length}
          active={active}
          onSelect={(i) => swiperRef.current?.slideTo(i)}
        />
      </div>

      <div className="hidden md:grid md:grid-cols-3 gap-6">
        {articles.map((post) => (
          <div key={post.id}>{renderArticle(post)}</div>
        ))}
      </div>
    </>
  );
}

/* 6. Value Props: 1-slide Swiper + 3 dots (<768px) | 3-col Grid (>=768px) */
export function ValuePropsResponsive() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [active, setActive] = useState(0);

  const items = [
    {
      id: 'vp-1',
      title: 'Free Shipping',
      desc: 'Enjoy free worldwide shipping and returns, with customs and duties taxes included.',
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <path d="M28.3323 22.0669V15.9669L12.5156 6.8335" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.28516 12.3999L20.0018 20.9165L34.6184 12.4498" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20 36.0166V20.8999" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16.551 4.1335L7.65101 9.08355C5.63434 10.2002 3.98438 13.0002 3.98438 15.3002V24.7169C3.98438 27.0169 5.63434 29.8169 7.65101 30.9335L16.551 35.8836C18.451 36.9336 21.5677 36.9336 23.4677 35.8836L32.3677 30.9335C34.3844 29.8169 36.0343 27.0169 36.0343 24.7169V15.3002C36.0343 13.0002 34.3844 10.2002 32.3677 9.08355L23.4677 4.1335C21.551 3.06683 18.451 3.06683 16.551 4.1335Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      id: 'vp-2',
      title: '30—Day Money Back',
      desc: 'Enjoy free returns within 30 days, provided items are unused and undamaged.',
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <path d="M13.9648 20.0001L17.9815 24.0335L26.0315 15.9668" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M17.9148 4.0832C19.0648 3.09987 20.9482 3.09987 22.1148 4.0832L24.7482 6.34987C25.2482 6.7832 26.1815 7.1332 26.8482 7.1332H29.6815C31.4482 7.1332 32.8982 8.5832 32.8982 10.3499V13.1832C32.8982 13.8332 33.2482 14.7832 33.6815 15.2832L35.9482 17.9165C36.9315 19.0665 36.9315 20.9499 35.9482 22.1165L33.6815 24.7499C33.2482 25.2499 32.8982 26.1832 32.8982 26.8499V29.6832C32.8982 31.4499 31.4482 32.8999 29.6815 32.8999H26.8482C26.1982 32.8999 25.2482 33.2499 24.7482 33.6832L22.1148 35.9499C20.9648 36.9332 19.0815 36.9332 17.9148 35.9499L15.2815 33.6832C14.7815 33.2499 13.8482 32.8999 13.1815 32.8999H10.2982C8.53151 32.8999 7.08151 31.4499 7.08151 29.6832V26.8332C7.08151 26.1832 6.73151 25.2499 6.31484 24.7499L4.06484 22.0999C3.09818 20.9499 3.09818 19.0832 4.06484 17.9332L6.31484 15.2832C6.73151 14.7832 7.08151 13.8499 7.08151 13.1999V10.3332C7.08151 8.56654 8.53151 7.11654 10.2982 7.11654H13.1815C13.8315 7.11654 14.7815 6.76654 15.2815 6.3332L17.9148 4.0832Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      id: 'vp-3',
      title: 'Support Online',
      desc: 'We support customers 24/7, send questions we will solve for you immediately.',
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <path d="M29.9654 17.9833V24.65C29.9654 25.0833 29.9487 25.5 29.8987 25.9C29.5154 30.4 26.8654 32.6333 21.982 32.6333H21.3154C20.8987 32.6333 20.4987 32.8333 20.2487 33.1667L18.2487 35.8333C17.3654 37.0167 15.932 37.0167 15.0487 35.8333L13.0487 33.1667C12.832 32.8833 12.3487 32.6333 11.982 32.6333H11.3154C5.99871 32.6333 3.33203 31.3167 3.33203 24.65V17.9833C3.33203 13.1 5.58205 10.45 10.0654 10.0667C10.4654 10.0167 10.882 10 11.3154 10H21.982C27.2987 10 29.9654 12.6667 29.9654 17.9833Z" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36.6331 11.3168V17.9835C36.6331 22.8835 34.3831 25.5168 29.8997 25.9002C29.9497 25.5002 29.9664 25.0835 29.9664 24.6502V17.9835C29.9664 12.6668 27.2997 10.0002 21.9831 10.0002H11.3164C10.8831 10.0002 10.4664 10.0168 10.0664 10.0668C10.4497 5.58351 13.0997 3.3335 17.9831 3.3335H28.6497C33.9664 3.3335 36.6331 6.00018 36.6331 11.3168Z" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22.4938 22.0833H22.5088" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16.6579 22.0833H16.6729" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10.8258 22.0833H10.8408" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
  ];

  const renderItem = (it: (typeof items)[0]) => (
    <div className="flex flex-col items-center text-center max-w-[335px] mx-auto">
      <div className="text-[#1d1d1f] mb-3.5">{it.icon}</div>
      <h3 className="text-[19px] font-semibold text-[#1d1d1f] mb-1.5">
        {it.title}
      </h3>
      <p className="text-[15px] text-[#444444] leading-[1.6]">{it.desc}</p>
    </div>
  );

  return (
    <>
      <div className="md:hidden">
        <Swiper
          slidesPerView={1}
          spaceBetween={12}
          onSwiper={(s) => (swiperRef.current = s)}
          onSlideChange={(s) => setActive(s.activeIndex)}
        >
          {items.map((it) => (
            <SwiperSlide key={it.id}>{renderItem(it)}</SwiperSlide>
          ))}
        </Swiper>
        <SwiperDots
          count={items.length}
          active={active}
          onSelect={(i) => swiperRef.current?.slideTo(i)}
        />
      </div>

      <div className="hidden md:grid md:grid-cols-3 gap-8 lg:gap-12">
        {items.map((it) => (
          <div key={it.id}>{renderItem(it)}</div>
        ))}
      </div>
    </>
  );
}
