import React, { useEffect, useRef, useState } from 'react';
import { useStore } from '@nanostores/react';
import {
  BadgePercent,
  ChevronDown,
  ChevronRight,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  BRAND_LOGOS,
  EXPLORE_LINKS,
  SHOP_MEGA_COLUMNS,
  SHOP_MEGA_PROMO,
} from '@data/navigation';
import { $cartCount } from '@stores/cartStore';
import { openOverlay } from '@stores/uiStore';

export function SiteHeader() {
  const cartCount = useStore($cartCount);
  const [scrollMode, setScrollMode] = useState<'top' | 'sticky' | 'hidden'>(
    'top'
  );
  const [openMenu, setOpenMenu] = useState<'shop' | 'explore' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<'shop' | 'explore' | null>(
    null
  );
  const lastScrollY = useRef(0);
  const closeTimeout = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = Math.max(0, window.scrollY);
      const prev = lastScrollY.current;

      if (y <= 50) {
        setScrollMode('top');
        if (Math.abs(y - prev) > 150) {
          setOpenMenu(null);
        }
      } else if (y <= 140) {
        setScrollMode('sticky');
      } else if (y > prev + 5) {
        setScrollMode('hidden');
        setOpenMenu(null);
      } else if (y < prev - 4) {
        setScrollMode('sticky');
      }

      lastScrollY.current = y;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const clearCloseTimer = () => {
    if (closeTimeout.current !== null) {
      window.clearTimeout(closeTimeout.current);
      closeTimeout.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimeout.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  };

  const isSolid = scrollMode !== 'top' || openMenu !== null;
  const inkClass = isSolid ? 'text-[#1d1d1f]' : 'text-white';

  return (
    <>
      <header
        onMouseLeave={scheduleClose}
        className={`w-full z-40 transition-transform duration-300 ${
          scrollMode === 'top'
            ? 'absolute top-[40px] inset-x-0 translate-y-0'
            : scrollMode === 'sticky'
            ? 'fixed top-0 inset-x-0 translate-y-0 shadow-sm border-b border-[#e5e5e5]/80'
            : 'fixed top-0 inset-x-0 -translate-y-full'
        } ${isSolid ? 'bg-white' : 'bg-transparent'}`}
      >
        {/* Exact height: 70px on <=1024px, 80px on >=1025px */}
        <div className="yum-container h-[70px] lg:h-[80px] flex items-center justify-between gap-4">
          {/* Left: Hamburger (<=1024px) + Left-Aligned YUM! Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileSubmenu(null);
                setMobileOpen(true);
              }}
              aria-label="Open navigation menu"
              className={`lg:hidden w-[44px] h-[44px] -ml-2 flex items-center justify-center rounded-full cursor-pointer ${inkClass}`}
            >
              <Menu className="w-[22px] h-[22px]" strokeWidth={1.8} />
            </button>

            <a
              href="#"
              aria-label="Yum! Home"
              className="inline-flex items-center shrink-0"
            >
              <img
                src={isSolid ? BRAND_LOGOS.headerDark : BRAND_LOGOS.headerWhite}
                alt="Yum!"
                width={88}
                height={24}
                className="w-[88px] h-auto object-contain"
              />
            </a>
          </div>

          {/* Center: 5 Desktop Nav Links (visible at >=1025px matching yum.nextsky.co) */}
          <nav
            aria-label="Primary navigation"
            className={`hidden lg:flex items-center gap-8 text-[16px] font-medium ${inkClass}`}
          >
            <div
              onMouseEnter={() => {
                clearCloseTimer();
                setOpenMenu('shop');
              }}
              className="relative py-6"
            >
              <a
                href="#essentials-section"
                className={`inline-flex items-center gap-1.5 cursor-pointer ${inkClass} hover:opacity-80`}
              >
                <span className="yum-underline-link">Shop</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-250 ${
                    openMenu === 'shop' ? 'rotate-180' : ''
                  }`}
                />
              </a>
            </div>

            <div
              onMouseEnter={() => {
                clearCloseTimer();
                setOpenMenu('explore');
              }}
              className="relative py-6"
            >
              <a
                href="#why-yum-exists"
                className={`inline-flex items-center gap-1.5 cursor-pointer ${inkClass} hover:opacity-80`}
              >
                <span className="yum-underline-link">Explore</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-250 ${
                    openMenu === 'explore' ? 'rotate-180' : ''
                  }`}
                />
              </a>

              <div
                onMouseEnter={clearCloseTimer}
                className={`absolute left-0 top-[calc(100%-6px)] w-[225px] rounded-[20px] bg-white text-[#1d1d1f] shadow-xl border border-[#e5e5e5]/70 py-4 px-6 transition-all duration-200 origin-top ${
                  openMenu === 'explore'
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 translate-y-2.5 pointer-events-none'
                }`}
              >
                <ul className="space-y-3">
                  {EXPLORE_LINKS.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={() => setOpenMenu(null)}
                        className="text-[15.5px] font-medium text-[#1d1d1f] hover:text-[#045a2f] yum-underline-link inline-block"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href="#discovery-box"
              onMouseEnter={() => setOpenMenu(null)}
              className={`yum-underline-link py-2 ${inkClass} hover:opacity-80`}
            >
              Bundle Builder
            </a>

            <a
              href="#signature-bowls"
              onMouseEnter={() => setOpenMenu(null)}
              className={`yum-underline-link py-2 ${inkClass} hover:opacity-80`}
            >
              Theme Features
            </a>

            <a
              href="#food-finder"
              onMouseEnter={() => setOpenMenu(null)}
              className={`inline-flex items-center gap-1.5 py-2 ${inkClass} hover:opacity-80`}
            >
              <span className="yum-underline-link">Find Their Food</span>
              <Sparkles className="w-4 h-4 yum-sparkle-icon" />
            </a>
          </nav>

          {/*
            Right Action Icons matching yum.nextsky.co exact breakpoint visibility:
            - Mobile (<768px): Search + Cart only (Offer & Account live in MobileBottomNav)
            - Tablet (768..1024px): Search + % Offer + Cart (Account hidden)
            - Desktop (>=1025px): Search + % Offer + Account + Cart
          */}
          <div className={`flex items-center gap-1 ${inkClass}`}>
            <button
              type="button"
              onClick={() => openOverlay('search')}
              aria-label="Search store"
              className={`w-[44px] h-[44px] rounded-full flex items-center justify-center hover:opacity-75 transition-opacity cursor-pointer ${inkClass}`}
            >
              <Search className="w-[21px] h-[21px]" strokeWidth={1.7} />
            </button>

            <button
              type="button"
              onClick={() => openOverlay('offer')}
              aria-label="Today's special offers"
              className={`hidden md:flex relative w-[44px] h-[44px] rounded-full items-center justify-center hover:opacity-75 transition-opacity cursor-pointer ${inkClass}`}
            >
              <BadgePercent className="w-[21px] h-[21px]" strokeWidth={1.7} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#c03e35]" />
            </button>

            <button
              type="button"
              onClick={() => openOverlay('account')}
              aria-label="Account"
              className={`hidden lg:flex w-[44px] h-[44px] rounded-full items-center justify-center hover:opacity-75 transition-opacity cursor-pointer ${inkClass}`}
            >
              <User className="w-[21px] h-[21px]" strokeWidth={1.7} />
            </button>

            <button
              type="button"
              onClick={() => openOverlay('cart')}
              aria-label="Shopping cart"
              className={`relative w-[44px] h-[44px] rounded-full flex items-center justify-center hover:opacity-75 transition-opacity cursor-pointer ${inkClass}`}
            >
              <ShoppingBag className="w-[21px] h-[21px]" strokeWidth={1.7} />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#045a2f] text-white text-[11px] font-semibold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Full-Width 4-Column Shop Mega-Menu + Promo Card (>=1025px) */}
        <div
          onMouseEnter={clearCloseTimer}
          className={`hidden lg:block absolute left-0 right-0 top-full bg-white text-[#1d1d1f] border-t border-[#e5e5e5] shadow-xl transition-all duration-250 origin-top ${
            openMenu === 'shop'
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-2 pointer-events-none'
          }`}
        >
          <div className="yum-container py-9 grid grid-cols-12 gap-8">
            <div className="col-span-8 grid grid-cols-4 gap-6">
              {SHOP_MEGA_COLUMNS.map((col) => (
                <div key={col.heading}>
                  <p className="text-[14px] font-semibold uppercase tracking-[0.04em] text-[#1d1d1f] mb-4">
                    {col.heading}
                  </p>
                  <ul className="space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          onClick={() => setOpenMenu(null)}
                          className="text-[15.5px] font-medium text-[#444444] hover:text-[#045a2f] yum-underline-link inline-block"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="col-span-4">
              <a
                href={SHOP_MEGA_PROMO.href}
                onClick={() => setOpenMenu(null)}
                className="group relative block rounded-[20px] overflow-hidden aspect-[1.48] bg-[#0f4431]"
              >
                <img
                  src={SHOP_MEGA_PROMO.image}
                  alt={SHOP_MEGA_PROMO.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-6 flex flex-col justify-end text-white">
                  <span className="text-[12px] uppercase tracking-[0.06em] font-medium text-white/90 mb-1">
                    {SHOP_MEGA_PROMO.eyebrow}
                  </span>
                  <h4 className="text-[22px] font-semibold leading-tight text-white mb-2">
                    {SHOP_MEGA_PROMO.title}
                  </h4>
                  <span className="text-[14.5px] font-medium text-white yum-underline-always self-start">
                    {SHOP_MEGA_PROMO.ctaLabel}
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Slide-Out Navigation Drawer (<=1024px) matching yum.nextsky.co */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-black/45 backdrop-blur-xs"
          />
          <div className="relative w-[85%] max-w-[360px] h-full bg-white text-[#1d1d1f] rounded-r-[20px] p-6 overflow-y-auto flex flex-col shadow-2xl">
            {/* Top-left circular gray close button */}
            <div className="flex items-center justify-between pb-5">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 rounded-full bg-[#f3f1ea] hover:bg-[#e5e5e5] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {mobileSubmenu && (
                <button
                  type="button"
                  onClick={() => setMobileSubmenu(null)}
                  className="text-[14px] font-medium text-[#045a2f] cursor-pointer"
                >
                  ← Back to Menu
                </button>
              )}
            </div>

            {mobileSubmenu === null && (
              <nav className="flex-1 divide-y divide-dashed divide-[#e5e5e5]">
                <button
                  type="button"
                  onClick={() => setMobileSubmenu('shop')}
                  className="w-full py-4 flex items-center justify-between text-[17px] font-medium text-[#1d1d1f] cursor-pointer"
                >
                  <span>Shop</span>
                  <ChevronRight className="w-4 h-4 text-[#666666]" />
                </button>

                <button
                  type="button"
                  onClick={() => setMobileSubmenu('explore')}
                  className="w-full py-4 flex items-center justify-between text-[17px] font-medium text-[#1d1d1f] cursor-pointer"
                >
                  <span>Explore</span>
                  <ChevronRight className="w-4 h-4 text-[#666666]" />
                </button>

                <a
                  href="#discovery-box"
                  onClick={() => setMobileOpen(false)}
                  className="block py-4 text-[17px] font-medium text-[#1d1d1f]"
                >
                  Bundle Builder
                </a>

                <a
                  href="#signature-bowls"
                  onClick={() => setMobileOpen(false)}
                  className="block py-4 text-[17px] font-medium text-[#1d1d1f]"
                >
                  Theme Features
                </a>

                <a
                  href="#food-finder"
                  onClick={() => setMobileOpen(false)}
                  className="py-4 flex items-center gap-2 text-[17px] font-medium text-[#1d1d1f]"
                >
                  <span>Find Their Food</span>
                  <Sparkles className="w-4 h-4 text-[#045a2f]" />
                </a>
              </nav>
            )}

            {mobileSubmenu === 'shop' && (
              <div className="space-y-6 py-2">
                {SHOP_MEGA_COLUMNS.map((col) => (
                  <div key={col.heading}>
                    <p className="text-[13px] font-semibold uppercase tracking-[0.05em] text-[#666666] mb-2.5">
                      {col.heading}
                    </p>
                    <ul className="space-y-2.5">
                      {col.links.map((l) => (
                        <li key={l.label}>
                          <a
                            href={l.href}
                            onClick={() => setMobileOpen(false)}
                            className="text-[16px] font-medium text-[#1d1d1f]"
                          >
                            {l.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {mobileSubmenu === 'explore' && (
              <ul className="divide-y divide-dashed divide-[#e5e5e5] py-2">
                {EXPLORE_LINKS.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3.5 text-[16.5px] font-medium text-[#1d1d1f]"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </>
  );
}
