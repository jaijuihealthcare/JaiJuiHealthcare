import React, { useEffect, useMemo, useState } from 'react';
import { useStore } from '@nanostores/react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Copy,
  Flame,
  Minus,
  Play,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  $activeOverlay,
  $activeVideo,
  closeOverlay,
  openOverlay,
} from '@stores/uiStore';
import {
  $cartCount,
  $cartItems,
  $cartSubtotal,
  addToCart,
  FREE_SHIPPING_THRESHOLD,
  removeFromCart,
  updateCartQuantity,
} from '@stores/cartStore';
import {
  EMPTY_CART_COLLECTIONS,
  TODAY_OFFER_CARDS,
} from '@data/navigation';
import {
  DAILY_PICKS_PRODUCTS,
  ESSENTIALS_PRODUCTS,
} from '@data/products';
import { ReactButton } from '@components/ui/ReactButton';

const ALL_PRODUCTS = [
  ...ESSENTIALS_PRODUCTS,
  ...DAILY_PICKS_PRODUCTS.filter(
    (p) => !ESSENTIALS_PRODUCTS.some((e) => e.id === p.id)
  ),
];

const SEARCH_POPULAR_TERMS = ['kitten food', 'grain-free', 'salmon', 'treats'];
const SEARCH_DEFAULT_IDS = [
  'chicken-crunch-bites',
  'salmon-broccoli',
  'wanpy-chicken-broth',
  'duck-broth-pate',
];

const OFFER_RECOMMENDED_IDS = [
  'adult-raw-chicken',
  'salmon-broccoli',
  'wanpy-chicken-broth',
];

export function OverlayManager() {
  const activeOverlay = useStore($activeOverlay);
  const activeVideo = useStore($activeVideo);
  const cartItems = useStore($cartItems);
  const cartCount = useStore($cartCount);
  const subtotal = useStore($cartSubtotal);

  const [searchQuery, setSearchQuery] = useState('');
  const [welcomeStage, setWelcomeStage] = useState<string | null>(null);
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [videoFallback, setVideoFallback] = useState(false);

  // Reset video fallback on video change & bind global Escape key while any overlay is open
  useEffect(() => {
    setVideoFallback(false);
  }, [activeVideo]);

  useEffect(() => {
    if (activeOverlay === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Esc') {
        e.preventDefault();
        e.stopPropagation();
        closeOverlay();
      }
    };
    document.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [activeOverlay]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return ALL_PRODUCTS.filter((p) => SEARCH_DEFAULT_IDS.includes(p.id));
    }
    return ALL_PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const offerProducts = useMemo(
    () => ALL_PRODUCTS.filter((p) => OFFER_RECOMMENDED_IDS.includes(p.id)),
    []
  );

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const shippingProgress = Math.min(
    100,
    (subtotal / FREE_SHIPPING_THRESHOLD) * 100
  );

  const copyCoupon = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <AnimatePresence>
      {activeOverlay !== null && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeOverlay}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
          />

          {/* 1. SEARCH TOP DRAWER */}
          {activeOverlay === 'search' && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Search store"
              initial={{ opacity: 0, y: -24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.2, 0.75, 0.5, 1] }}
              className="relative z-10 w-full bg-white text-[#1d1d1f] shadow-2xl max-h-[88vh] overflow-y-auto self-start rounded-b-[20px]"
            >
              <div className="yum-container py-8 md:py-10">
                <div className="max-w-[760px] mx-auto mb-6 flex items-center gap-3">
                  <div className="flex-1 flex items-center rounded-[30px] border border-[#e5e5e5] focus-within:border-[#045a2f] bg-[#f3f1ea]/50 px-5 h-[52px]">
                    <Search className="w-5 h-5 text-[#666666] mr-3 shrink-0" />
                    <input
                      type="search"
                      autoFocus
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search kitten food, pâté ..."
                      className="w-full bg-transparent text-[16px] text-[#1d1d1f] placeholder:text-[#666666] focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={closeOverlay}
                    aria-label="Close search"
                    className="w-[46px] h-[46px] rounded-full bg-[#f3f1ea] hover:bg-[#e5e5e5] flex items-center justify-center cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="max-w-[760px] mx-auto flex flex-wrap items-center justify-between gap-4 mb-8 text-[14px]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[#666666] font-medium">
                      Popular Search:
                    </span>
                    {SEARCH_POPULAR_TERMS.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setSearchQuery(term)}
                        className="px-3.5 py-1 rounded-[30px] border border-[#e5e5e5] hover:bg-[#f3f1ea] text-[#1d1d1f] font-medium cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-[#666666]">Collections:</span>
                    <a
                      href="#daily-picks"
                      onClick={closeOverlay}
                      className="yum-underline-link font-medium text-[#045a2f]"
                    >
                      Pâté Food
                    </a>
                    <a
                      href="#comparison-section"
                      onClick={closeOverlay}
                      className="yum-underline-link font-medium text-[#045a2f]"
                    >
                      Freeze-Dried
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="text-[17px] font-semibold text-[#1d1d1f] mb-4">
                    {searchQuery.trim()
                      ? `Results (${searchResults.length})`
                      : 'You may also like ...'}
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                    {searchResults.slice(0, 4).map((p) => (
                      <div
                        key={p.id}
                        onClick={() => {
                          addToCart({
                            id: p.id,
                            title: p.title,
                            price: p.price,
                            compareAtPrice: p.compareAtPrice,
                            image: p.image,
                          });
                        }}
                        className="group cursor-pointer"
                      >
                        <div className="aspect-square rounded-[16px] bg-[#f5f5f5] overflow-hidden mb-2.5">
                          <img
                            src={p.image}
                            alt={p.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <p className="text-[15px] font-medium text-[#1d1d1f] group-hover:text-[#045a2f]">
                          {p.title}
                        </p>
                        <p className="text-[14.5px] text-[#444444]">
                          {p.pricePrefix ? `${p.pricePrefix} ` : ''}$
                          {p.price.toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* 2. CART RIGHT SLIDE-OVER DRAWER */}
          {activeOverlay === 'cart' && (
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Shopping cart"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.2, 0.75, 0.5, 1] }}
              className="relative z-10 ml-auto w-full max-w-[440px] h-[calc(100%-24px)] my-3 mr-3 rounded-[20px] bg-white text-[#1d1d1f] shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="px-6 py-5 border-b border-[#e5e5e5] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-[20px] font-semibold">Your Cart</h2>
                  <span className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-1.5 rounded-full bg-[#f3f1ea] text-[13px] font-semibold">
                    {cartCount}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeOverlay}
                  aria-label="Close cart"
                  className="w-9 h-9 rounded-full bg-[#f3f1ea] hover:bg-[#e5e5e5] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="px-6 py-3.5 bg-[#f3f1ea] border-b border-[#e5e5e5]">
                <p className="text-[13.5px] font-medium text-[#1d1d1f] flex items-center gap-1.5 mb-2">
                  <Flame className="w-4 h-4 text-[#c03e35] shrink-0" />
                  {remainingForFreeShipping > 0 ? (
                    <span>
                      Spend{' '}
                      <strong>${remainingForFreeShipping.toFixed(2)}</strong>{' '}
                      more for free shipping!
                    </span>
                  ) : (
                    <span className="text-[#045a2f] font-semibold">
                      Congrats! You unlocked free shipping!
                    </span>
                  )}
                </p>
                <div className="w-full h-[5px] rounded-full bg-[#dddad0] overflow-hidden">
                  <div
                    className="h-full bg-[#045a2f] transition-all duration-300"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {cartItems.length === 0 ? (
                  <div className="text-center">
                    <p className="text-[18px] font-semibold text-[#1d1d1f] mb-1">
                      Your cart is empty.
                    </p>
                    <p className="text-[14.5px] text-[#666666] mb-6">
                      Find trending collection, products right below!
                    </p>

                    <div className="grid grid-cols-2 gap-3.5 mb-6">
                      {EMPTY_CART_COLLECTIONS.map((col) => (
                        <a
                          key={col.title}
                          href={col.href}
                          onClick={closeOverlay}
                          className="group relative aspect-[1.08] rounded-[16px] overflow-hidden bg-[#f5f5f5] block"
                        >
                          <img
                            src={col.image}
                            alt={col.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent flex items-end p-3.5">
                            <span className="text-[14.5px] font-semibold text-white">
                              {col.title}
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>

                    <ReactButton
                      variant="primary"
                      href="#essentials-section"
                      onClick={closeOverlay}
                      className="w-full"
                    >
                      Show All Collections
                    </ReactButton>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-4 pb-4 border-b border-[#e5e5e5]"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-[78px] h-[78px] rounded-[12px] object-cover bg-[#f5f5f5] shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-[15px] font-semibold text-[#1d1d1f] truncate">
                              {item.title}
                            </h4>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              aria-label={`Remove ${item.title}`}
                              className="text-[#666666] hover:text-[#c03e35] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-[14.5px] font-medium text-[#045a2f] mt-0.5 mb-2.5">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                          <div className="inline-flex items-center rounded-[30px] border border-[#e5e5e5] h-[32px] px-2 gap-3">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.id, -1)}
                              aria-label="Decrease quantity"
                              className="cursor-pointer text-[#444444] hover:text-[#1d1d1f]"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-[13.5px] font-semibold min-w-[16px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.id, 1)}
                              aria-label="Increase quantity"
                              className="cursor-pointer text-[#444444] hover:text-[#1d1d1f]"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-6 border-t border-[#e5e5e5] bg-[#fcfbf8]">
                {cartItems.length > 0 ? (
                  <>
                    <div className="flex items-center justify-between text-[16px] font-semibold mb-4">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)} USD</span>
                    </div>
                    <ReactButton
                      variant="primary"
                      onClick={closeOverlay}
                      className="w-full"
                    >
                      Check Out
                    </ReactButton>
                  </>
                ) : (
                  <p className="text-[13.5px] text-[#444444] text-center">
                    🔥 Free delivery on orders over $175.
                  </p>
                )}
              </div>
            </motion.aside>
          )}

          {/* 3. TWO-COLUMN 10% TREAT & OFFERS MODAL (Matches yum.nextsky.co scroll-offer / Today's Offers) */}
          {activeOverlay === 'offer' && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Special 10% Treat and Today's Offers"
              tabIndex={-1}
              ref={(el) => {
                if (el && document.activeElement !== el && !el.contains(document.activeElement)) {
                  el.focus({ preventScroll: true });
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  e.stopPropagation();
                  closeOverlay();
                }
              }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.16, ease: [0.2, 0.75, 0.5, 1] }}
              className="relative z-10 m-auto w-[94%] max-w-[960px] max-h-[88vh] overflow-y-auto rounded-[20px] bg-white text-[#1d1d1f] shadow-2xl grid grid-cols-1 lg:grid-cols-12 outline-none"
            >
              <button
                type="button"
                onClick={closeOverlay}
                aria-label="Close offers"
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#f3f1ea] hover:bg-[#e5e5e5] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Left Column: 10% Treat Coupon + Curated Bundle Perks */}
              <div className="lg:col-span-5 bg-[#f3f1ea] p-8 sm:p-10 flex flex-col justify-center">
                <p className="yum-eyebrow text-[#045a2f] mb-2">SPECIAL TREAT</p>
                <h2 className="text-[28px] font-semibold text-[#1d1d1f] leading-[1.2] mb-3">
                  Before You Go Here&apos;s Your 10% Treat
                </h2>
                <p className="text-[15px] text-[#444444] leading-[1.6] mb-6">
                  Save 10% on orders over $170 — use the code above. Don&apos;t
                  miss it.
                </p>

                <button
                  type="button"
                  onClick={() => copyCoupon('GET10BYG')}
                  className="w-full py-3.5 px-5 rounded-[30px] bg-[#045a2f] text-white hover:bg-white hover:text-[#045a2f] border border-[#045a2f] text-[15px] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer mb-6"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied GET10BYG!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>GET10BYG - Copy Code</span>
                    </>
                  )}
                </button>

                <div className="space-y-2.5 pt-4 border-t border-[#dddad0]">
                  {TODAY_OFFER_CARDS.slice(0, 2).map((card) => (
                    <a
                      key={card.id}
                      href={card.href}
                      onClick={closeOverlay}
                      className="flex items-center gap-3 p-2.5 rounded-[14px] bg-white/80 hover:bg-white transition-colors"
                    >
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-12 h-12 rounded-[10px] object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[14px] font-semibold text-[#1d1d1f] truncate">
                          {card.title}
                        </p>
                        <p className="text-[12.5px] text-[#666666] truncate">
                          {card.description}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Right Column: "You may also like..." 3-Product Grid */}
              <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
                <h3 className="text-[20px] font-semibold text-[#1d1d1f] mb-5">
                  You may also like...
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {offerProducts.map((p) => (
                    <div
                      key={p.id}
                      className="group rounded-[16px] border border-[#e5e5e5] p-3 flex flex-col"
                    >
                      <div className="relative aspect-square rounded-[12px] bg-[#f5f5f5] overflow-hidden mb-3">
                        {p.discountBadge && (
                          <span className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-[20px] bg-[#cdd7a9] text-[#1f473e] text-[11.5px] font-medium">
                            {p.discountBadge}
                          </span>
                        )}
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <p className="text-[14.5px] font-semibold text-[#1d1d1f] mb-1 truncate">
                        {p.title}
                      </p>
                      <div className="flex items-center gap-1.5 text-[13.5px] font-medium mb-3">
                        <span
                          className={
                            p.compareAtPrice
                              ? 'text-[#c03e35]'
                              : 'text-[#1d1d1f]'
                          }
                        >
                          {p.pricePrefix ? `${p.pricePrefix} ` : ''}$
                          {p.price.toFixed(2)}
                        </span>
                        {p.compareAtPrice && (
                          <span className="text-[#666666] line-through text-[12.5px]">
                            ${p.compareAtPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          addToCart({
                            id: p.id,
                            title: p.title,
                            price: p.price,
                            compareAtPrice: p.compareAtPrice,
                            image: p.image,
                          })
                        }
                        className="mt-auto w-full py-2 px-3 rounded-[30px] bg-[#045a2f] text-white hover:bg-[#0f4431] text-[13px] font-medium transition-colors cursor-pointer"
                      >
                        Add to Cart
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* 4. WELCOME 15% CAT BONUS MODAL */}
          {activeOverlay === 'welcome' && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Claim Your 15% Cat Bonus"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.2, 0.75, 0.5, 1] }}
              className="relative z-10 m-auto w-[92%] max-w-[820px] rounded-[20px] bg-white text-[#1d1d1f] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
            >
              <button
                type="button"
                onClick={closeOverlay}
                aria-label="Close welcome bonus"
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-[#f3f1ea] flex items-center justify-center shadow-xs cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="md:col-span-6 aspect-[1.2] md:aspect-auto bg-[#ece7da]">
                <img
                  src={
                    welcomeStage
                      ? 'https://yum.nextsky.co/cdn/shop/files/discount-popup-cat.jpg?v=1793766514&width=1200'
                      : 'https://yum.nextsky.co/cdn/shop/files/newsletter-popup-cat.jpg?v=1793766497&width=1200'
                  }
                  alt="Claim Your 15% Cat Bonus"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:col-span-6 p-8 sm:p-10 flex flex-col justify-center text-center">
                {!welcomeStage ? (
                  <>
                    <h2 className="text-[28px] font-semibold text-[#1d1d1f] leading-tight mb-3">
                      Claim Your 15% Cat Bonus
                    </h2>
                    <p className="text-[15.5px] text-[#444444] mb-6">
                      Tell us who you’re feeding to unlock 15%.
                    </p>

                    <div className="space-y-3 mb-6">
                      {[
                        'Kitten Growth',
                        'Adult Vitality',
                        'Senior Support',
                      ].map((stage) => (
                        <button
                          key={stage}
                          type="button"
                          onClick={() => setWelcomeStage(stage)}
                          className="w-full py-3.5 px-6 rounded-[30px] bg-[#045a2f] text-white hover:bg-white hover:text-[#045a2f] border border-[#045a2f] text-[15.5px] font-medium transition-colors cursor-pointer"
                        >
                          {stage}
                        </button>
                      ))}
                    </div>

                    <label className="inline-flex items-center justify-center gap-2 text-[13.5px] text-[#666666] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={dontShowAgain}
                        onChange={(e) => setDontShowAgain(e.target.checked)}
                        className="rounded accent-[#045a2f]"
                      />
                      <span>Don&apos;t show this popup again.</span>
                    </label>
                  </>
                ) : (
                  <>
                    <p className="yum-eyebrow text-[#045a2f] mb-2">
                      {welcomeStage}
                    </p>
                    <h2 className="text-[28px] font-semibold text-[#1d1d1f] leading-tight mb-3">
                      Your 15% Bonus Is Ready!
                    </h2>
                    <p className="text-[15px] text-[#444444] mb-6">
                      Apply code <strong>YUMCAT15</strong> at checkout for 15%
                      off tailored {welcomeStage.toLowerCase()} recipes.
                    </p>
                    <ReactButton
                      variant="primary"
                      onClick={() => {
                        copyCoupon('YUMCAT15');
                        window.setTimeout(closeOverlay, 700);
                      }}
                      className="w-full mb-3"
                    >
                      {copiedCode ? 'Copied YUMCAT15!' : 'Copy Code & Shop'}
                    </ReactButton>
                    <button
                      type="button"
                      onClick={() => setWelcomeStage(null)}
                      className="text-[13.5px] text-[#666666] underline cursor-pointer"
                    >
                      Choose a different life stage
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}

          {/* 5. ACCOUNT DIALOG */}
          {activeOverlay === 'account' && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Sign in"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 m-auto w-[92%] max-w-[430px] rounded-[20px] bg-white text-[#1d1d1f] p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={closeOverlay}
                aria-label="Close sign in"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#f3f1ea] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <h2 className="text-[24px] font-semibold mb-2">Sign in</h2>
              <p className="text-[14.5px] text-[#666666] mb-6">
                Enter your email and we&apos;ll send you a verification code.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  closeOverlay();
                }}
                className="space-y-4"
              >
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  className="w-full h-[50px] px-5 rounded-[30px] border border-[#e5e5e5] focus:border-[#045a2f] focus:outline-none text-[15.5px]"
                />
                <ReactButton type="submit" variant="primary" className="w-full">
                  Continue
                </ReactButton>
              </form>

              <div className="mt-5 pt-5 border-t border-[#e5e5e5] text-center">
                <button
                  type="button"
                  onClick={() => openOverlay('welcome')}
                  className="text-[14px] text-[#045a2f] font-medium yum-underline-always cursor-pointer"
                >
                  New here? Claim your 15% Cat Bonus
                </button>
              </div>
            </motion.div>
          )}

          {/* 6. SHOPPABLE VIDEO LIGHTBOX */}
          {activeOverlay === 'video' && activeVideo && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeVideo.title}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3 }}
              className="relative z-10 m-auto w-[92%] max-w-[420px] rounded-[20px] bg-[#13111c] text-white overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={closeOverlay}
                aria-label="Close video"
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/55 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[0.65] w-full bg-black relative flex items-center justify-center">
                {!videoFallback && activeVideo.videoUrl ? (
                  <video
                    src={activeVideo.videoUrl}
                    poster={activeVideo.posterUrl}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="none"
                    onError={() => setVideoFallback(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="relative w-full h-full">
                    <img
                      src={activeVideo.posterUrl}
                      alt={activeVideo.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 text-[#1d1d1f] text-[13.5px] font-semibold">
                        <Play className="w-4 h-4 fill-current" />
                        Pet Parent Story
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {activeVideo.productTitle && (
                <div className="p-4 bg-white text-[#1d1d1f] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {activeVideo.productImage && (
                      <img
                        src={activeVideo.productImage}
                        alt={activeVideo.productTitle}
                        className="w-12 h-12 rounded-[10px] object-cover bg-[#f5f5f5] shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold truncate">
                        {activeVideo.productTitle}
                      </p>
                      <p className="text-[14px] text-[#045a2f] font-medium">
                        {activeVideo.productPrice}
                      </p>
                    </div>
                  </div>
                  <ReactButton
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      addToCart({
                        id: activeVideo.id,
                        title: activeVideo.productTitle || activeVideo.title,
                        price: 19.99,
                        image:
                          activeVideo.productImage || activeVideo.posterUrl,
                      });
                    }}
                  >
                    Shop
                  </ReactButton>
                </div>
              )}
            </motion.div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
}
