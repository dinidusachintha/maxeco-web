import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ProductsClient } from '@/components/ProductsClient';
import { ProductsSkeleton } from '@/components/Skeletons';

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Browse Maxeco tile adhesives, architectural skim coats, ready-mix wall plasters, mason mortars, titanium cement, dolomite, and calcium carbonate minerals.',
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsSkeleton />}>
      <ProductsClient />
    </Suspense>
  );
}
