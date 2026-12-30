export interface AnnouncementItem {
  id: string;
  text: string;
  ctaLabel: string;
  href: string;
}

export interface MegaMenuColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export interface MegaMenuPromo {
  eyebrow: string;
  title: string;
  ctaLabel: string;
  href: string;
  image: string;
}

export interface ProductItem {
  id: string;
  title: string;
  price: number;
  pricePrefix?: string;
  compareAtPrice?: number;
  discountBadge?: string;
  buttonLabel?: 'Select Options' | 'Add to Cart';
  rating: number;
  image: string;
  hoverImage?: string;
  tags: string[];
  href?: string;
}

export interface QualityStampItem {
  id: string;
  title: string;
  description: string;
  badgeImage: string;
}

export interface AgeCategoryItem {
  id: string;
  title: string;
  productCount: string;
  image: string;
  href: string;
}

export interface BowlCallout {
  title: string;
  description: string;
  iconUrl?: string;
}

export interface BowlTabItem {
  id: string;
  label: string;
  leftBowlImage: string;
  rightBowlImage: string;
  ctaLabel: string;
  ctaHref: string;
  leftCallouts: [BowlCallout, BowlCallout];
  rightCallouts: [BowlCallout, BowlCallout];
}

export interface MarqueeLogoItem {
  id: string;
  alt: string;
  imageUrl: string;
}

export interface MetricItem {
  id: string;
  value: number;
  suffix: string;
  description: string;
}

export interface FlavorItem {
  id: string;
  title: string;
  description: string;
  packImage: string;
  ingredientThumb: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface VetExpertItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  verifiedLabel: string;
  reviewTitle: string;
  quote: string;
  rating: number;
  petImage: string;
  product: {
    id: string;
    title: string;
    price: string;
    compareAtPrice?: string;
    numericPrice: number;
    image: string;
  };
}

export interface ComparisonRowItem {
  criteria: string;
  yum: boolean;
  wet: boolean;
  dry: boolean;
}

export interface PhilosophyCardItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface TimelineSlideItem {
  id: string;
  stepLabel: string;
  title: string;
  description: string;
  image: string;
  iconUrl?: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface BlogArticleItem {
  id: string;
  category: string;
  title: string;
  date: string;
  author: string;
  image: string;
  href: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ShoppableVideoItem {
  id: string;
  title: string;
  posterUrl: string;
  videoUrl: string;
  productTitle?: string;
  productPrice?: string;
  productNumericPrice?: number;
  productImage?: string;
}

export interface OfferCardItem {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  image: string;
  href: string;
}
