import React from 'react';
import { useStore } from '@nanostores/react';
import {
  BadgePercent,
  Home,
  LayoutGrid,
  ShoppingBag,
  User,
} from 'lucide-react';
import { $cartCount } from '@stores/cartStore';
import { openOverlay } from '@stores/uiStore';

export function MobileBottomNav() {
  const cartCount = useStore($cartCount);

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 h-[62px] bg-white border-t border-[#e5e5e5] shadow-[0_-4px_16px_rgba(0,0,0,0.05)] grid grid-cols-5 items-center text-[#1d1d1f]"
    >
      <a
        href="#"
        className="flex flex-col items-center justify-center gap-1 text-[11.5px] font-medium hover:text-[#045a2f]"
      >
        <Home className="w-[19px] h-[19px]" strokeWidth={1.8} />
        <span>Home</span>
      </a>

      <a
        href="#essentials-section"
        className="flex flex-col items-center justify-center gap-1 text-[11.5px] font-medium hover:text-[#045a2f]"
      >
        <LayoutGrid className="w-[19px] h-[19px]" strokeWidth={1.8} />
        <span>Shop</span>
      </a>

      <button
        type="button"
        onClick={() => openOverlay('cart')}
        className="relative flex flex-col items-center justify-center gap-1 text-[11.5px] font-medium hover:text-[#045a2f] cursor-pointer"
      >
        <div className="relative">
          <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.8} />
          <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#045a2f] text-white text-[10px] font-semibold flex items-center justify-center">
            {cartCount}
          </span>
        </div>
        <span>Cart</span>
      </button>

      <button
        type="button"
        onClick={() => openOverlay('offer')}
        className="relative flex flex-col items-center justify-center gap-1 text-[11.5px] font-medium hover:text-[#045a2f] cursor-pointer"
      >
        <div className="relative">
          <BadgePercent className="w-[19px] h-[19px]" strokeWidth={1.8} />
          <span className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-[#c03e35]" />
        </div>
        <span>Offer</span>
      </button>

      <button
        type="button"
        onClick={() => openOverlay('account')}
        className="flex flex-col items-center justify-center gap-1 text-[11.5px] font-medium hover:text-[#045a2f] cursor-pointer"
      >
        <User className="w-[19px] h-[19px]" strokeWidth={1.8} />
        <span>Account</span>
      </button>
    </nav>
  );
}
