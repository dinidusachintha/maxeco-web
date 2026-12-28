import type { Metadata } from 'next';
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MotionProvider } from '@/components/MotionProvider';
import { ScrollProgressBar } from '@/components/MotionPrimitives';
import { COMPANY_INFO } from '@/data/company';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: `${COMPANY_INFO.brandName} | ${COMPANY_INFO.tagline}`,
    template: `%s | ${COMPANY_INFO.brandName}`,
  },
  description:
    'Maxeco Minerals and Coatings Pvt Ltd — Economical, ecological, and luxurious tile adhesives, skim coats, wall plasters, mason mortars, titanium cement, and high-purity industrial minerals.',
  keywords: [
    'Maxeco',
    'ecological building solutions',
    'tile adhesive',
    'wall plaster',
    'skim coat',
    'mason mortar',
    'titanium cement',
    'dolomite',
    'calcium carbonate',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${cormorantGaramond.variable} ${jetBrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#0A2E1D] selection:bg-[#E9F3EC] selection:text-[#0A2E1D]">
        <MotionProvider>
          <ScrollProgressBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
