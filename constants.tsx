
import React from 'react';
import { Service, Stylist, BrandPlan } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    name: 'Precision Haircut',
    category: 'Hair',
    duration: 60,
    price: 1800,
    description: 'A tailored cut followed by a professional style and blow-dry.',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '2',
    name: 'Balayage & Glow',
    category: 'Color',
    duration: 180,
    price: 8500,
    description: 'Hand-painted highlights for a sun-kissed, natural look.',
    image: 'https://images.unsplash.com/photo-1522337660859-02fbefad4740?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '3',
    name: 'Revitalizing Facial',
    category: 'Skin',
    duration: 45,
    price: 3200,
    description: 'Deep cleansing and hydration using premium organic products.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'd1',
    name: 'Acne Therapy Consultation',
    category: 'Dermatology',
    duration: 30,
    price: 4500,
    isClinical: true,
    description: 'Medical assessment of skin conditions with personalized treatment plans.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'd2',
    name: 'Medical Grade Chemical Peel',
    category: 'Dermatology',
    duration: 60,
    price: 12000,
    isClinical: true,
    description: 'Advanced exfoliation for hyperpigmentation and fine lines under clinical supervision.',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '4',
    name: 'Signature Manicure',
    category: 'Nails',
    duration: 45,
    price: 1200,
    description: 'Classic nail care with high-gloss finish and hand massage.',
    image: 'https://images.unsplash.com/photo-1604654894610-df49ff66a7cb?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '5',
    name: 'Beard Grooming',
    category: 'Grooming',
    duration: 30,
    price: 950,
    description: 'Expert trimming and shaping with luxury oils.',
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '6',
    name: 'Silk Press',
    category: 'Hair',
    duration: 90,
    price: 2500,
    description: 'Smooth, glossy hair styling without harsh chemicals.',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430863?auto=format&fit=crop&q=80&w=600'
  }
];

export const STYLISTS: Stylist[] = [
  {
    id: 's1',
    name: 'Alexander Reed',
    title: 'Senior Stylist',
    specialties: ['Precision Haircut', 'Color'],
    rating: 4.9,
    bio: '15 years of experience in London and NY fashion circuits.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 's4',
    name: 'Dr. Sarah Jenkins',
    title: 'Board-Certified Dermatologist',
    specialties: ['Acne Therapy', 'Anti-Aging', 'Dermatology'],
    rating: 5.0,
    bio: 'MD with specialization in cosmetic dermatology and laser surgery.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71f1536750?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 's2',
    name: 'Elena Vance',
    title: 'Lead Esthetician',
    specialties: ['Skin', 'Facial'],
    rating: 5.0,
    bio: 'Certified esthetician specializing in holistic skin rejuvenation.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 's3',
    name: 'Marcus Thorne',
    title: 'Master Barber',
    specialties: ['Grooming', 'Precision Haircut'],
    rating: 4.8,
    bio: 'The go-to barber for sharp fades and classic styles.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300'
  }
];

export const BRAND_PLANS: BrandPlan[] = [
  {
    id: 'p1',
    name: 'Artisan Partner',
    price: 25000,
    billing: 'monthly',
    features: [
      'Product placement in 1 location',
      'QR code sampling program',
      'Basic analytics dashboard',
      '2 Social media mentions/mo'
    ]
  },
  {
    id: 'p2',
    name: 'Elite Showcase',
    price: 75000,
    billing: 'monthly',
    recommended: true,
    features: [
      'Product placement in all locations',
      'Staff training on your brand',
      'AI Style Consultant integration',
      'Advanced demographic insights',
      'Weekly social media spotlight'
    ]
  },
  {
    id: 'p3',
    name: 'Corporate Wellness',
    price: 150000,
    billing: 'monthly',
    features: [
      'Bulk employee booking discounts',
      'Priority dermatologist queue',
      'On-site pop-up events',
      'Dedicated account manager',
      'Quarterly brand audit'
    ]
  }
];

export const CATEGORIES = ['All', 'Hair', 'Color', 'Dermatology', 'Skin', 'Nails', 'Grooming'];
