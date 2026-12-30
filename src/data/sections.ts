import type {
  AgeCategoryItem,
  BlogArticleItem,
  BowlTabItem,
  ComparisonRowItem,
  FlavorItem,
  MarqueeLogoItem,
  MetricItem,
  PhilosophyCardItem,
  QualityStampItem,
  ShoppableVideoItem,
  TimelineSlideItem,
  VetExpertItem,
} from './types';

export const HERO_DATA = {
  desktopImage:
    'https://yum.nextsky.co/cdn/shop/files/hp-hero.jpg?v=1793264265&width=1920',
  mobileImage:
    'https://yum.nextsky.co/cdn/shop/files/hp-hero-mobile.jpg?v=1793264258&width=720',
  eyebrow: 'BETTER NUTRITION',
  headingLine1: 'Experience',
  headingLine2: 'Happier Together',
  ctaLabel: 'Shop Pet Food',
  ctaHref: '#essentials-section',
};

export const QUALITY_STAMPS: QualityStampItem[] = [
  {
    id: 'stamp-1',
    title: 'High-Meat Nutrition',
    description:
      'Protein-rich recipes built to fuel lean strength and everyday energy.',
    badgeImage:
      'https://yum.nextsky.co/cdn/shop/files/hp-badge-1.png?v=1793264041&width=243',
  },
  {
    id: 'stamp-2',
    title: 'Vet Recommended',
    description:
      "Trusted by veterinarians to support your cat's health and wellbeing.",
    badgeImage:
      'https://yum.nextsky.co/cdn/shop/files/hp-badge-2.png?v=1793264055&width=243',
  },
  {
    id: 'stamp-3',
    title: 'Traceable Ingredients',
    description:
      "Sourced from known origins, so you always know what's inside.",
    badgeImage:
      'https://yum.nextsky.co/cdn/shop/files/hp-badge-3.png?v=1793264075&width=243',
  },
  {
    id: 'stamp-4',
    title: '100% Guaranteed',
    description:
      "Not completely happy? We'll make it right, no questions asked.",
    badgeImage:
      'https://yum.nextsky.co/cdn/shop/files/hp-badge-4.png?v=1793264087&width=243',
  },
];

export const AGE_CATEGORIES: AgeCategoryItem[] = [
  {
    id: 'kitten',
    title: 'Kitten Growth',
    productCount: '5 products',
    image:
      'https://yum.nextsky.co/cdn/shop/files/hp-age-kitten.jpg?v=1793264030&width=896',
    href: '#essentials-section',
  },
  {
    id: 'adult',
    title: 'Adult Vitality',
    productCount: '11 products',
    image:
      'https://yum.nextsky.co/cdn/shop/files/hp-age-adult.jpg?v=1793264022&width=896',
    href: '#essentials-section',
  },
  {
    id: 'senior',
    title: 'Senior Support',
    productCount: '5 products',
    image:
      'https://yum.nextsky.co/cdn/shop/files/hp-age-senior.jpg?v=1793264036&width=896',
    href: '#essentials-section',
  },
];

export const FOOD_FINDER_DATA = {
  image:
    'https://yum.nextsky.co/cdn/shop/files/hp-find-food.jpg?v=1793264194&width=1392',
  eyebrow: 'PERSONALIZED FOR YOUR PET',
  title: 'Find The Right Food',
  lifeStages: [
    'Kitten (0–1 year)',
    'Adult (1–7 years)',
    'Senior (7+ years)',
  ],
  foodTypes: ['Dry Food', 'Pâté', 'Toppers', 'Wet Food', 'Freeze-Dried'],
  careNeeds: ['Sensitive Tummy', 'Picky Eaters', 'Skin & Coat'],
};

export const BOWL_TABS: BowlTabItem[] = [
  {
    id: 'fresh-chicken',
    label: 'Fresh Chicken',
    leftBowlImage:
      'https://yum.nextsky.co/cdn/shop/files/benefit-tab-1.jpg?v=1793676041&width=1250',
    rightBowlImage:
      'https://yum.nextsky.co/cdn/shop/files/benefit-tab-2.jpg?v=1793676042&width=1250',
    ctaLabel: 'Shop Fresh Chicken',
    ctaHref: '#essentials-section',
    leftCallouts: [
      {
        title: 'Real Chicken First',
        description:
          'Fresh chicken provides quality protein from an ingredient pets naturally love.',
        iconUrl:
          'https://yum.nextsky.co/cdn/shop/files/hp-bowl-icon-1.png?v=1793609888&width=240',
      },
      {
        title: 'Daily Wellness',
        description:
          'Chicken-based nutrition supports everyday health, activity, and overall wellbeing.',
        iconUrl:
          'https://yum.nextsky.co/cdn/shop/files/hp-bowl-icon-3.png?v=1793609912&width=240',
      },
    ],
    rightCallouts: [
      {
        title: 'Gently Prepared',
        description:
          'Careful preparation helps preserve natural flavor, texture, and essential nutrients.',
        iconUrl:
          'https://yum.nextsky.co/cdn/shop/files/hp-bowl-icon-2.png?v=1793609935&width=240',
      },
      {
        title: 'Picky Eater Friendly',
        description:
          'A familiar taste and satisfying texture made to keep mealtime appealing.',
        iconUrl:
          'https://yum.nextsky.co/cdn/shop/files/hp-bowl-icon-4.png?v=1793609953&width=240',
      },
    ],
  },
  {
    id: 'wild-salmon',
    label: 'Wild Salmon',
    leftBowlImage:
      'https://yum.nextsky.co/cdn/shop/files/benefit-tab-3.jpg?v=1793676041&width=1200',
    rightBowlImage:
      'https://yum.nextsky.co/cdn/shop/files/benefit-tab-4.jpg?v=1793676041&width=1200',
    ctaLabel: 'Shop Wild Salmon',
    ctaHref: '#essentials-section',
    leftCallouts: [
      {
        title: 'Real Salmon First',
        description:
          'Wild salmon provides quality protein with a distinctive flavor pets can enjoy.',
        iconUrl:
          'https://yum.nextsky.co/cdn/shop/files/hp-bowl-icon-1.png?v=1793609888&width=240',
      },
      {
        title: 'Daily Wellness',
        description:
          'Salmon-based nutrition supports everyday health, activity, and overall wellbeing.',
        iconUrl:
          'https://yum.nextsky.co/cdn/shop/files/hp-bowl-icon-3.png?v=1793609912&width=240',
      },
    ],
    rightCallouts: [
      {
        title: 'Gently Prepared',
        description:
          'Careful preparation helps preserve natural flavor, texture, and essential nutrients.',
        iconUrl:
          'https://yum.nextsky.co/cdn/shop/files/hp-bowl-icon-2.png?v=1793609935&width=240',
      },
      {
        title: 'Picky Eater Friendly',
        description:
          'A hearty beef taste and satisfying texture made to keep mealtime appealing.',
        iconUrl:
          'https://yum.nextsky.co/cdn/shop/files/hp-bowl-icon-4.png?v=1793609953&width=240',
      },
    ],
  },
  {
    id: 'grass-fed-beef',
    label: 'Grass-Fed Beef',
    leftBowlImage:
      'https://yum.nextsky.co/cdn/shop/files/benefit-tab-5.jpg?v=1793676041&width=1150',
    rightBowlImage:
      'https://yum.nextsky.co/cdn/shop/files/benefit-tab-6.jpg?v=1793676042&width=1150',
    ctaLabel: 'Shop Grass-Fed Beef',
    ctaHref: '#essentials-section',
    leftCallouts: [
      {
        title: 'Real Beef First',
        description:
          'Grass-fed beef provides quality protein with a hearty flavor pets can enjoy.',
        iconUrl:
          'https://yum.nextsky.co/cdn/shop/files/hp-bowl-icon-1.png?v=1793609888&width=240',
      },
      {
        title: 'Daily Wellness',
        description:
          'Beef-based nutrition supports everyday health, activity, and overall wellbeing.',
        iconUrl:
          'https://yum.nextsky.co/cdn/shop/files/hp-bowl-icon-3.png?v=1793609912&width=240',
      },
    ],
    rightCallouts: [
      {
        title: 'Gently Prepared',
        description:
          'Careful preparation helps preserve natural flavor, texture, and essential nutrients.',
        iconUrl:
          'https://yum.nextsky.co/cdn/shop/files/hp-bowl-icon-2.png?v=1793609935&width=240',
      },
      {
        title: 'Picky Eater Friendly',
        description:
          'A hearty beef taste and satisfying texture made to keep mealtime appealing.',
        iconUrl:
          'https://yum.nextsky.co/cdn/shop/files/hp-bowl-icon-4.png?v=1793609953&width=240',
      },
    ],
  },
];

export const MARQUEE_LOGOS: MarqueeLogoItem[] = [
  {
    id: 'logo-1',
    alt: 'Yum Partner Seal 1',
    imageUrl:
      'https://yum.nextsky.co/cdn/shop/files/hp-logo-1.png?v=1793264271&width=420',
  },
  {
    id: 'logo-2',
    alt: 'Yum Partner Seal 2',
    imageUrl:
      'https://yum.nextsky.co/cdn/shop/files/hp-logo-2.png?v=1793264276&width=420',
  },
  {
    id: 'logo-3',
    alt: 'Yum Partner Seal 3',
    imageUrl:
      'https://yum.nextsky.co/cdn/shop/files/hp-logo-3.png?v=1793264282&width=420',
  },
  {
    id: 'logo-4',
    alt: 'Yum Partner Seal 4',
    imageUrl:
      'https://yum.nextsky.co/cdn/shop/files/hp-logo-4.png?v=1793264288&width=420',
  },
  {
    id: 'logo-5',
    alt: 'Yum Partner Seal 5',
    imageUrl:
      'https://yum.nextsky.co/cdn/shop/files/hp-logo-5.png?v=1793264301&width=420',
  },
  {
    id: 'logo-6',
    alt: 'Yum Partner Seal 6',
    imageUrl:
      'https://yum.nextsky.co/cdn/shop/files/hp-logo-6.png?v=1793264317&width=420',
  },
];

export const DISCOVERY_BOX_DATA = {
  eyebrow: 'CURATED FOR CATS',
  title: 'The Discovery Box',
  description:
    'A handpicked mix of Yum favorites made for curious cats and easier mealtimes.',
  bullets: [
    '4–5 curated cat food favorites',
    'A mix of flavors and textures',
    'An easy way to discover what they love',
  ],
  ctaLabel: 'Get Your Box',
  ctaHref: '#essentials-section',
  image:
    'https://yum.nextsky.co/cdn/shop/files/hp-discovery-box.jpg?v=1793264188&width=1392',
};

export const RESULTS_METRICS: MetricItem[] = [
  {
    id: 'm-95',
    value: 95,
    suffix: '%',
    description:
      'Wholesome ingredients chosen to support better everyday nutrition.',
  },
  {
    id: 'm-98',
    value: 98,
    suffix: '%',
    description:
      'Balanced nutrition designed to support energy, digestion, and vitality.',
  },
  {
    id: 'm-97',
    value: 97,
    suffix: '%',
    description:
      'Thoughtful nutrition that helps cats feel their best every day.',
  },
];

export const STICKY_FLAVORS: FlavorItem[] = [
  {
    id: 'beef-salmon',
    title: 'Beef & Salmon Recipe',
    description:
      'Protein-rich beef and salmon with wholesome vegetables for a balanced, satisfying meal, made to support healthy digestion, steady energy, and everyday vitality in cats.',
    packImage:
      'https://yum.nextsky.co/cdn/shop/files/hp-flavor-pack-1.jpg?v=1793264200&width=1368',
    ingredientThumb:
      'https://yum.nextsky.co/cdn/shop/files/hp-flavor-round-1.jpg?v=1793264222&width=360',
    ctaLabel: 'Shop This Flavor',
    ctaHref: '#essentials-section',
  },
  {
    id: 'quail-pumpkin',
    title: 'Quail & Pumpkin',
    description:
      'Delicate quail with golden pumpkin and vibrant pomegranate in a nourishing recipe crafted for balanced nutrition, healthy digestion, and everyday feline wellness.',
    packImage:
      'https://yum.nextsky.co/cdn/shop/files/hp-flavor-pack-2.jpg?v=1793264206&width=1368',
    ingredientThumb:
      'https://yum.nextsky.co/cdn/shop/files/hp-flavor-round-2.jpg?v=1793264230&width=360',
    ctaLabel: 'Shop This Flavor',
    ctaHref: '#essentials-section',
  },
  {
    id: 'chicken-cranberry',
    title: 'Chicken & Cranberry',
    description:
      'Tender chicken and turkey paired with cranberry in a wholesome recipe made for satisfying everyday meals, naturally delicious nutrition, and lasting feline vitality.',
    packImage:
      'https://yum.nextsky.co/cdn/shop/files/hp-flavor-pack-4.jpg?v=1794277662&width=1254',
    ingredientThumb:
      'https://yum.nextsky.co/cdn/shop/files/hp-flavor-round-3.jpg?v=1793264249&width=360',
    ctaLabel: 'Shop This Flavor',
    ctaHref: '#essentials-section',
  },
];

export const VET_EXPERTS: VetExpertItem[] = [
  {
    id: 'vet-1',
    name: 'Dr. William Hayes',
    role: 'DVM, PhD in Veterinary Nutrition',
    quote:
      'Honest nutrition is simple. Yum uses clear, whole-food ingredients to support pet digestion.',
    image:
      'https://yum.nextsky.co/cdn/shop/files/hp-vet-1.jpg?v=1793264327&width=500',
  },
  {
    id: 'vet-2',
    name: 'Dr. Olivia Bennett',
    role: 'DVM, Chief Veterinary Officer',
    quote:
      'Inspired by picky cats, Yum combines strict food safety standards with natural flavors cats love.',
    image:
      'https://yum.nextsky.co/cdn/shop/files/hp-vet-2.jpg?v=1793264334&width=500',
  },
  {
    id: 'vet-3',
    name: 'Dr. Owen Blythe',
    role: 'DVM, CVCH Animal Nutritionist',
    quote:
      'Every ingredient has a purpose, blending clinical research with transparent sourcing.',
    image:
      'https://yum.nextsky.co/cdn/shop/files/hp-vet-3.jpg?v=1793264347&width=500',
  },
];

export const COMPARISON_HEADERS = [
  {
    id: 'yum',
    label: 'Yum Freeze-Dried',
    highlighted: true,
    image:
      'https://yum.nextsky.co/cdn/shop/files/pdp-compare-freeze-dried.jpg?v=1793247045&width=300',
  },
  {
    id: 'wet',
    label: 'Wet Cat Food',
    highlighted: false,
    image:
      'https://yum.nextsky.co/cdn/shop/files/pdp-compare-wet.jpg?v=1793247045&width=300',
  },
  {
    id: 'dry',
    label: 'Dry Cat Food',
    highlighted: false,
    image:
      'https://yum.nextsky.co/cdn/shop/files/pdp-compare-dry.jpg?v=1793247045&width=300',
  },
];

export const COMPARISON_ROWS: ComparisonRowItem[] = [
  { criteria: 'Real Meat Ingredients', yum: true, wet: true, dry: true },
  { criteria: 'High Animal Protein', yum: true, wet: true, dry: true },
  { criteria: 'No Artificial Preservatives', yum: true, wet: true, dry: true },
  { criteria: 'Low-Temperature Processing', yum: true, wet: false, dry: false },
  { criteria: 'Low-Carb Formular', yum: true, wet: false, dry: false },
];

export const PHILOSOPHY_CARDS: PhilosophyCardItem[] = [
  {
    id: 'luna',
    title: 'Inspired by Luna',
    description: 'Born from one picky cat and a better idea for nutrition.',
    image:
      'https://yum.nextsky.co/cdn/shop/files/hp-why-1.jpg?v=1793264365&width=896',
  },
  {
    id: 'real',
    title: 'Real Ingredients',
    description: 'Real meat and purposeful ingredients in every bite.',
    image:
      'https://yum.nextsky.co/cdn/shop/files/hp-why-2.jpg?v=1793264380&width=896',
  },
  {
    id: 'clear',
    title: 'Clear Nutrition',
    description: 'Simple nutrition, clearly made and easy to trust.',
    image:
      'https://yum.nextsky.co/cdn/shop/files/hp-why-3.jpg?v=1793264388&width=896',
  },
];

export const TIMELINE_SLIDES: TimelineSlideItem[] = [
  {
    id: 'week-1-3',
    stepLabel: 'WEEK 1–3',
    title: 'Week 1-3: Easier Digestion',
    description:
      "Fewer hairballs, firmer stools, and a fresher litter box — your cat's gut adjusts within days.",
    image:
      'https://yum.nextsky.co/cdn/shop/files/hp-deliver-1.jpg?v=1793264144&width=1392',
    iconUrl:
      'https://yum.nextsky.co/cdn/shop/files/hp-deliver-icon-1.png?v=1793264167&width=160',
    ctaLabel: 'Shop Digestive Care',
    ctaHref: '#daily-picks',
  },
  {
    id: 'week-3-6',
    stepLabel: 'WEEK 3–6',
    title: 'Week 3-6: Healthier Coat',
    description:
      'Less shedding, less scratching, and a visibly shinier coat — nutrients start showing through.',
    image:
      'https://yum.nextsky.co/cdn/shop/files/hp-deliver-2.jpg?v=1793264152&width=1392',
    iconUrl:
      'https://yum.nextsky.co/cdn/shop/files/hp-deliver-icon-2.png?v=1793264173&width=160',
    ctaLabel: 'Shop Skin & Coat',
    ctaHref: '#essentials-section',
  },
  {
    id: 'week-6-9',
    stepLabel: 'WEEK 6–9',
    title: 'Week 6-9: Lasting Vitality',
    description:
      'More playful, more energetic, and genuinely happy at mealtime — wellness that builds daily.',
    image:
      'https://yum.nextsky.co/cdn/shop/files/hp-deliver-3.jpg?v=1793264159&width=1392',
    iconUrl:
      'https://yum.nextsky.co/cdn/shop/files/hp-deliver-icon-3.png?v=1793264180&width=160',
    ctaLabel: 'Shop Fresh Meals',
    ctaHref: '#signature-bowls',
  },
];

export const BLOG_ARTICLES: BlogArticleItem[] = [
  {
    id: 'blog-1',
    category: 'Home Care',
    title: 'Daily Care for Happy Indoor Cats',
    date: 'Apr 17 2025',
    author: 'Olivia Bennett',
    image:
      'https://yum.nextsky.co/cdn/shop/articles/blog-daily-care-for-happy-indoor-cats_65f173fb-3cba-4828-80c0-fd528f33a8ab.jpg?v=1793329130&width=1920',
    href: '#blog-tips',
  },
  {
    id: 'blog-2',
    category: 'Lifestyle',
    title: 'Signs Your Cat Truly Trusts You',
    date: 'Apr 17 2025',
    author: 'Olivia Bennett',
    image:
      'https://yum.nextsky.co/cdn/shop/articles/blog-signs-your-cat-truly-trusts-you.jpg?v=1793329172&width=1920',
    href: '#blog-tips',
  },
  {
    id: 'blog-3',
    category: 'Home Care',
    title: 'Caring for Your Long-Haired Cat',
    date: 'Apr 17 2025',
    author: 'Olivia Bennett',
    image:
      'https://yum.nextsky.co/cdn/shop/articles/caring-for-your-long-haired-cat.jpg?v=1793329197&width=1920',
    href: '#blog-tips',
  },
];

export const SHOPPABLE_VIDEOS: ShoppableVideoItem[] = [
  {
    id: 'vid-1',
    title: 'Hairball Control Diet',
    posterUrl:
      'https://yum.nextsky.co/cdn/shop/files/yum-everyday-video-poster-1.jpg?v=1793861380&width=500',
    videoUrl:
      'https://yum.nextsky.co/cdn/shop/videos/c/vp/eb985213103f4e17b814aa8e9b902cdf/eb985213103f4e17b814aa8e9b902cdf.HD-1080p-7.2Mbps-99680841.mp4?v=0',
    productTitle: 'Hairball Control Diet',
    productPrice: 'From $20.99',
    productNumericPrice: 20.99,
    productImage:
      'https://yum.nextsky.co/cdn/shop/files/hairball_control_diet_1.jpg?v=1793953925&width=400',
  },
  {
    id: 'vid-2',
    title: 'Wanpy Chicken Broth',
    posterUrl:
      'https://yum.nextsky.co/cdn/shop/files/yum-everyday-video-poster-2.jpg?v=1793861400&width=500',
    videoUrl:
      'https://yum.nextsky.co/cdn/shop/videos/c/vp/6b7b1f9c17e64b609cd2f71c151c6469/6b7b1f9c17e64b609cd2f71c151c6469.HD-1080p-7.2Mbps-99681052.mp4?v=0',
    productTitle: 'Wanpy Chicken Broth',
    productPrice: '$9.99',
    productNumericPrice: 9.99,
    productImage:
      'https://yum.nextsky.co/cdn/shop/files/wanpy_chicken_broth_1.jpg?v=1793947591&width=400',
  },
  {
    id: 'vid-3',
    title: 'Weight Control Diet',
    posterUrl:
      'https://yum.nextsky.co/cdn/shop/files/yum-everyday-video-poster-3.jpg?v=1793861415&width=500',
    videoUrl:
      'https://yum.nextsky.co/cdn/shop/videos/c/vp/b3dad9fe0204464fb87c3156b4333ad3/b3dad9fe0204464fb87c3156b4333ad3.HD-1080p-7.2Mbps-99681387.mp4?v=0',
    productTitle: 'Weight Control Diet',
    productPrice: 'From $20.99',
    productNumericPrice: 20.99,
    productImage:
      'https://yum.nextsky.co/cdn/shop/files/weight_control_diet_1.jpg?v=1793954063&width=400',
  },
  {
    id: 'vid-4',
    title: 'Indoor Adult Chicken',
    posterUrl:
      'https://yum.nextsky.co/cdn/shop/files/yum-everyday-video-poster-4.jpg?v=1793861432&width=500',
    videoUrl:
      'https://yum.nextsky.co/cdn/shop/videos/c/vp/d2d7e74a859847ab9521a2303f800d09/d2d7e74a859847ab9521a2303f800d09.HD-1080p-7.2Mbps-99681582.mp4?v=0',
    productTitle: 'Indoor Adult Chicken',
    productPrice: 'From $18.99',
    productNumericPrice: 18.99,
    productImage:
      'https://yum.nextsky.co/cdn/shop/files/indoor_adult_chicken_1.jpg?v=1793954394&width=400',
  },
  {
    id: 'vid-5',
    title: 'Chicken Crunch Bites',
    posterUrl:
      'https://yum.nextsky.co/cdn/shop/files/yum-everyday-video-poster-5.jpg?v=1793861450&width=500',
    videoUrl:
      'https://yum.nextsky.co/cdn/shop/videos/c/vp/7afc313e8aff4791b677387b41eb9a7f/7afc313e8aff4791b677387b41eb9a7f.HD-1080p-7.2Mbps-99681665.mp4?v=0',
    productTitle: 'Chicken Crunch Bites',
    productPrice: 'From $14.99',
    productNumericPrice: 14.99,
    productImage:
      'https://yum.nextsky.co/cdn/shop/files/chicken_crunch_bites_1.jpg?v=1793947711&width=400',
  },
  {
    id: 'vid-6',
    title: 'Salmon Broccoli',
    posterUrl:
      'https://yum.nextsky.co/cdn/shop/files/yum-everyday-video-poster-6.jpg?v=1793861465&width=500',
    videoUrl:
      'https://yum.nextsky.co/cdn/shop/videos/c/vp/f538fa8ebbd94a69b077fb462296baeb/f538fa8ebbd94a69b077fb462296baeb.HD-1080p-7.2Mbps-99682365.mp4?v=0',
    productTitle: 'Salmon Broccoli',
    productPrice: '$11.99',
    productNumericPrice: 11.99,
    productImage:
      'https://yum.nextsky.co/cdn/shop/files/salmon_broccoli_1.jpg?v=1793947844&width=400',
  },
];
