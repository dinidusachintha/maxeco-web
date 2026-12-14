import type { Metadata } from 'next';
import { HomeClient } from '@/components/HomeClient';

export const metadata: Metadata = {
  title: 'Home | Maxeco — Luxurious Ecological Building Solutions',
  description:
    'Discover Maxeco Minerals and Coatings Pvt Ltd — eco-engineered wall plasters, skim coats, tile mortars, titanium cement, waterproofing systems, and industrial minerals.',
};

export default function HomePage() {
  return <HomeClient />;
}
