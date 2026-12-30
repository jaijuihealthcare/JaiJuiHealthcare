import React from 'react';
import { ShoppingBag } from 'lucide-react';
import type { ProductItem } from '@data/types';
import { StarRating } from './StarRating';
import { addToCart } from '@stores/cartStore';

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const hasSecondary = Boolean(product.hoverImage);
  const actionLabel = product.buttonLabel ?? 'Select Options';

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      compareAtPrice: product.compareAtPrice,
      image: product.image,
    });
  };

  return (
    <article className="group flex flex-col h-full">
      {/* Square 1:1 Studio Media Tile */}
      <div className="yum-product-media relative aspect-square w-full rounded-[16px] md:rounded-[20px] bg-[#f5f5f5] overflow-hidden mb-3 md:mb-4">
        {product.discountBadge && (
          <span className="absolute top-2.5 left-2.5 md:top-3.5 md:left-3.5 z-10 inline-flex items-center px-2.5 md:px-3 py-1 rounded-[30px] bg-[#cdd7a9] text-[#1f473e] text-[12px] md:text-[13px] font-medium leading-none">
            {product.discountBadge}
          </span>
        )}

        <a
          href={product.href || '#essentials-section'}
          onClick={handleQuickAdd}
          className="block w-full h-full relative"
          aria-label={product.title}
        >
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className={`yum-img-primary w-full h-full object-cover ${
              hasSecondary ? 'has-secondary' : ''
            }`}
          />
          {hasSecondary && (
            <img
              src={product.hoverImage}
              alt={`${product.title} back view`}
              loading="lazy"
              className="yum-img-secondary absolute inset-0 w-full h-full object-cover"
            />
          )}
        </a>

        {/* Mobile & Tablet (<1025px): Always-visible 44x44 circular white glass bag button (matches yum.nextsky.co .btn__quick-shop) */}
        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Quick add ${product.title}`}
          className="lg:hidden absolute bottom-2.5 right-2.5 z-10 w-[40px] h-[40px] sm:w-[44px] sm:h-[44px] rounded-full bg-white/95 backdrop-blur-xs text-[#1d1d1f] shadow-md flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" strokeWidth={1.8} />
        </button>

        {/* Desktop (>=1025px): Hover Slide-Up Full Pill Button */}
        <div className="hidden lg:block absolute inset-x-3.5 bottom-3.5 z-10 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="w-full py-3 px-4 rounded-[30px] bg-[#045a2f] text-white hover:bg-white hover:text-[#045a2f] border border-[#045a2f] text-[15px] font-medium shadow-md flex items-center justify-center transition-colors duration-250 cursor-pointer"
          >
            {actionLabel}
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-1">
        <h3 className="text-[15.5px] md:text-[16px] font-medium text-[#1d1d1f] leading-[1.38] mb-1">
          <a
            href={product.href || '#essentials-section'}
            onClick={handleQuickAdd}
            className="yum-underline-link"
          >
            {product.title}
          </a>
        </h3>

        <div className="mb-1">
          <StarRating rating={product.rating} size={12} />
        </div>

        <div className="flex items-center flex-wrap gap-1.5 md:gap-2 text-[15px] md:text-[16px] font-medium md:mb-3">
          {product.compareAtPrice ? (
            <>
              <span className="text-[#c03e35]">
                {product.pricePrefix ? `${product.pricePrefix} ` : ''}$
                {product.price.toFixed(2)}
              </span>
              <span className="text-[#666666] line-through text-[13.5px] md:text-[14.5px] font-normal">
                ${product.compareAtPrice.toFixed(2)}
              </span>
            </>
          ) : (
            <span className="text-[#1d1d1f]">
              {product.pricePrefix ? `${product.pricePrefix} ` : ''}$
              {product.price.toFixed(2)}
            </span>
          )}
        </div>

        {/* Tag Attribute Pills (hidden on mobile <768px matching yum.nextsky.co) */}
        {product.tags.length > 0 && (
          <div className="hidden md:flex flex-wrap gap-1.5 mt-auto pt-0.5">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center h-[30px] px-3 rounded-[30px] border border-[#e5e5e5] text-[13px] font-medium text-[#666666] hover:bg-[#e5e5e5] hover:text-[#1d1d1f] transition-colors duration-200 cursor-pointer"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
