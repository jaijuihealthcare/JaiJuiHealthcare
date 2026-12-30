import type { FaqItem, TestimonialItem } from './types';

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testi-1',
    customerName: 'Priya N.',
    verifiedLabel: 'Verified Customer',
    reviewTitle: 'Happy with results',
    quote:
      "She eats every bowl, plays more, and looks healthier each week. I'm so impressed…",
    rating: 5,
    petImage:
      'https://yum.nextsky.co/cdn/shop/files/pdp-testi-1.jpg?v=1793247046&width=660',
    product: {
      id: 'adult-raw-pork',
      title: 'Adult Raw Pork',
      price: '$19.99',
      compareAtPrice: '$22.21',
      numericPrice: 19.99,
      image:
        'https://yum.nextsky.co/cdn/shop/files/adult_raw_pork_1.jpg?v=1793940874&width=1200',
    },
  },
  {
    id: 'testi-2',
    customerName: 'Carie H.',
    verifiedLabel: 'Verified Customer',
    reviewTitle: 'Lively Days, Slowly',
    quote:
      'He eats every meal, seems more active, and waits happily for mealtime every day…',
    rating: 5,
    petImage:
      'https://yum.nextsky.co/cdn/shop/files/pdp-testi-2.jpg?v=1793247045&width=660',
    product: {
      id: 'duck-broth-pate',
      title: 'Duck Broth Pate',
      price: '$11.49',
      compareAtPrice: '$12.77',
      numericPrice: 11.49,
      image:
        'https://yum.nextsky.co/cdn/shop/files/simple_broth_pate_1.jpg?v=1793940141&width=1200',
    },
  },
  {
    id: 'testi-3',
    customerName: 'Hana S.',
    verifiedLabel: 'Verified Customer',
    reviewTitle: 'Easy Daily Feeding',
    quote:
      'Feeding is simple and consistent now. She eats on time, and I worry less at work…',
    rating: 5,
    petImage:
      'https://yum.nextsky.co/cdn/shop/files/pdp-testi-3.jpg?v=1793247046&width=660',
    product: {
      id: 'salmon-broccoli',
      title: 'Salmon Broccoli',
      price: '$11.99',
      compareAtPrice: '$13.32',
      numericPrice: 11.99,
      image:
        'https://yum.nextsky.co/cdn/shop/files/salmon_broccoli_1.jpg?v=1793947844&width=1200',
    },
  },
  {
    id: 'testi-4',
    customerName: 'Anna G.',
    verifiedLabel: 'Verified Customer',
    reviewTitle: 'Better Meals, Daily',
    quote:
      'He finishes every bowl happily, stays satisfied longer, and plays more each day…',
    rating: 5,
    petImage:
      'https://yum.nextsky.co/cdn/shop/files/pdp-testi-4.jpg?v=1793247046&width=660',
    product: {
      id: 'kitten-chicken',
      title: 'Kitten Chicken',
      price: '$19.99',
      compareAtPrice: '$22.21',
      numericPrice: 19.99,
      image:
        'https://yum.nextsky.co/cdn/shop/files/kitten_chicken_1.jpg?v=1793954264&width=1200',
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Is Yum suitable for all life stages?',
    answer:
      'Yes. Yum offers thoughtfully crafted recipes for every life stage, supporting growing kittens, active adults, and senior cats with balanced nutrition tailored to their changing needs.',
  },
  {
    id: 'faq-2',
    question: 'What ingredients does Yum use?',
    answer:
      "Every Yum recipe is vet-formulated with real, traceable ingredients and no fillers. Meat comes first, so your cat gets the protein they're built for.",
  },
  {
    id: 'faq-3',
    question: 'How do I switch to Yum?',
    answer:
      'Mix a little Yum into their current food and increase it gradually over 7–10 days. A slow switch is easier on sensitive tummies.',
  },
  {
    id: 'faq-4',
    question: 'Is Yum suitable for picky eaters?',
    answer:
      'Yes. Try The Discovery Box or a starter kit to sample several recipes and textures. Warming pâté slightly or adding a splash of broth can help too.',
  },
  {
    id: 'faq-5',
    question: 'How should I store Yum food?',
    answer:
      'Keep dry and freeze-dried food sealed in a cool, dry place. Once opened, cover pâté and keep it refrigerated, serving it within 2 days.',
  },
];
