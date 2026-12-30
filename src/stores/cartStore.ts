import { atom, computed } from 'nanostores';
import { openOverlay } from './uiStore';

export interface CartItem {
  id: string;
  title: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  quantity: number;
  variant?: string;
}

export const FREE_SHIPPING_THRESHOLD = 175;

export const $cartItems = atom<CartItem[]>([]);

export const $cartCount = computed($cartItems, (items) =>
  items.reduce((sum, item) => sum + item.quantity, 0)
);

export const $cartSubtotal = computed($cartItems, (items) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0)
);

export function addToCart(item: Omit<CartItem, 'quantity'>, quantity = 1) {
  const current = $cartItems.get();
  const existing = current.find((i) => i.id === item.id);
  if (existing) {
    $cartItems.set(
      current.map((i) =>
        i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i
      )
    );
  } else {
    $cartItems.set([...current, { ...item, quantity }]);
  }
  openOverlay('cart');
}

export function updateCartQuantity(id: string, delta: number) {
  const current = $cartItems.get();
  $cartItems.set(
    current
      .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
      .filter((i) => i.quantity > 0)
  );
}

export function removeFromCart(id: string) {
  $cartItems.set($cartItems.get().filter((i) => i.id !== id));
}
