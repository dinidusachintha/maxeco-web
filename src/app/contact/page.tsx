import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ContactClient } from '@/components/ContactClient';
import { ContactSkeleton } from '@/components/Skeletons';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Maxeco Minerals and Coatings Pvt Ltd for architectural coating quotes, sample swatch kits, distribution partnerships, and industrial mineral inquiries.',
};

export default function ContactPage() {
  return (
    <Suspense fallback={<ContactSkeleton />}>
      <ContactClient />
    </Suspense>
  );
}
