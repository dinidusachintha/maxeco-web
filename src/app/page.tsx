import type { Metadata } from 'next';
import { HomeClient } from '@/components/HomeClient';

export const metadata: Metadata = {
  title: {
    absolute: 'Maxeco — Luxurious Ecological Building Solutions',
  },
  description:
    'Discover Maxeco Minerals and Coatings Pvt Ltd — eco-engineered tile adhesives, wall plasters, skim coats, mason mortars, titanium cement, and industrial minerals.',
};

export default function HomePage() {
  return <HomeClient />;
}
