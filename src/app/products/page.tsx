import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ProductsClient } from '@/components/ProductsClient';

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Browse Maxeco ready-mix wall plaster, architectural skim coat, high-bond tile mortar, titanium cement, waterproofing solutions, and high-purity dolomite, calcite, feldspar, and clay.',
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF9F6]" />}>
      <ProductsClient />
    </Suspense>
  );
}
