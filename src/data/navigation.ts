import type {
  AnnouncementItem,
  MegaMenuColumn,
  MegaMenuPromo,
  OfferCardItem,
} from './types';

export const BRAND_LOGOS = {
  headerWhite:
    'https://yum.nextsky.co/cdn/shop/files/yum-logo-white.png?v=1793265074&width=264',
  headerDark:
    'https://yum.nextsky.co/cdn/shop/files/yum-logo.png?v=1793250118&width=264',
  footerGiant:
    'https://yum.nextsky.co/cdn/shop/files/yum-logo-footer.webp?v=1793766685&width=3600',
};

export const ANNOUNCEMENT_ITEMS: AnnouncementItem[] = [
  {
    id: 'sale-175',
    text: 'Ends tonight: Save $175.',
    ctaLabel: 'Shop Sale',
    href: '#essentials-section',
  },
  {
    id: 'free-shipping',
    text: 'Free shipping over $175.',
    ctaLabel: 'Shop Now',
    href: '#essentials-section',
  },
];

export const SHOP_MEGA_COLUMNS: MegaMenuColumn[] = [
  {
    heading: 'By Food',
    links: [
      { label: 'Pâté', href: '#essentials-section' },
      { label: 'Dry Food', href: '#essentials-section' },
      { label: 'Freeze-Dried', href: '#comparison-section' },
      { label: 'Fresh Food', href: '#signature-bowls' },
      { label: 'Toppers', href: '#essentials-section' },
      { label: 'Treats', href: '#essentials-section' },
    ],
  },
  {
    heading: 'By Life Stage',
    links: [
      { label: 'Kitten', href: '#shop-by-age' },
      { label: 'Adult', href: '#shop-by-age' },
      { label: 'Senior', href: '#shop-by-age' },
    ],
  },
  {
    heading: 'By Need',
    links: [
      { label: 'Picky eaters', href: '#discovery-box' },
      { label: 'Sensitive tummy', href: '#daily-picks' },
      { label: 'Skin & coat', href: '#delivery-timeline' },
      { label: 'Hairball Care', href: '#daily-picks' },
      { label: 'Indoor Cats', href: '#essentials-section' },
    ],
  },
  {
    heading: 'Discover',
    links: [
      { label: 'Best Sellers', href: '#daily-picks' },
      { label: 'Sampler Packs', href: '#discovery-box' },
      { label: 'Shop All', href: '#essentials-section' },
    ],
  },
];

export const SHOP_MEGA_PROMO: MegaMenuPromo = {
  eyebrow: 'MADE FOR HAPPY CATS',
  title: 'Good Food. Happy Cats',
  ctaLabel: 'Shop Best Sellers',
  href: '#daily-picks',
  image:
    'https://yum.nextsky.co/cdn/shop/files/menu-shop-promo-happy-cats.jpg?v=1793344900&width=896',
};

export const EXPLORE_LINKS = [
  { label: 'About Us', href: '#why-yum-exists' },
  { label: 'Contact Us', href: '#footer' },
  { label: 'Our Blog', href: '#blog-tips' },
  { label: 'Help Center', href: '#faq-section' },
  { label: '404 Page', href: '#footer' },
  { label: 'Store Locations', href: '#footer' },
];

export const TODAY_OFFER_CARDS: OfferCardItem[] = [
  {
    id: 'offer-1',
    title: 'Stock Up—Save 10%',
    description: 'Autoship favorites and never run out.',
    ctaLabel: 'Start Saving',
    image:
      'https://yum.nextsky.co/cdn/shop/files/offer-stock-up.jpg?v=1793249016&width=1080',
    href: '#essentials-section',
  },
  {
    id: 'offer-2',
    title: 'Find Their Favorite',
    description: 'Twelve cans across six recipes to try.',
    ctaLabel: 'Shop The Pack',
    image:
      'https://yum.nextsky.co/cdn/shop/files/offer-find-favorite.jpg?v=1793249016&width=1080',
    href: '#discovery-box',
  },
  {
    id: 'offer-3',
    title: 'Happy Bowls Save 15%',
    description: 'Sale 10%—15% off. Give away any gift.',
    ctaLabel: 'Shop Pâté',
    image:
      'https://yum.nextsky.co/cdn/shop/files/offer-happy-bowls.jpg?v=1793249016&width=1080',
    href: '#daily-picks',
  },
  {
    id: 'offer-4',
    title: 'Taste Both and Save',
    description: 'Pâté and freeze-dried in one kit for less.',
    ctaLabel: 'Shop Bundles',
    image:
      'https://yum.nextsky.co/cdn/shop/files/offer-taste-both.jpg?v=1793249016&width=1080',
    href: '#discovery-box',
  },
];

export const EMPTY_CART_COLLECTIONS = [
  {
    title: 'Best Sellers',
    href: '#daily-picks',
    image:
      'https://yum.nextsky.co/cdn/shop/files/empty-cart-best-sellers.jpg?v=1793259001',
  },
  {
    title: 'Pâté Food',
    href: '#daily-picks',
    image:
      'https://yum.nextsky.co/cdn/shop/files/empty-cart-pate.jpg?v=1793259001',
  },
  {
    title: 'Freeze-Dried',
    href: '#comparison-section',
    image:
      'https://yum.nextsky.co/cdn/shop/files/empty-cart-freeze-dried.jpg?v=1793260082',
  },
  {
    title: 'Picky Eaters',
    href: '#discovery-box',
    image:
      'https://yum.nextsky.co/cdn/shop/files/empty-cart-picky-eaters.jpg?v=1793260082',
  },
];
