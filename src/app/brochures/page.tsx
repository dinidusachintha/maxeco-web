import type { Metadata } from 'next';
import { BrochuresClient } from '@/components/BrochuresClient';

export const metadata: Metadata = {
  title: 'Brochures',
  description:
    'Download and preview Maxeco corporate profiles, architectural coatings catalogues, technical data sheets, and industrial mineral specifications.',
};

export default function BrochuresPage() {
  return <BrochuresClient />;
}
