import type { Metadata } from 'next';
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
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
    'Maxeco Minerals and Coatings Pvt Ltd — Economical, ecological, and luxurious architectural wall plasters, skim coats, tile mortars, titanium cement, waterproofing solutions, and high-purity industrial minerals.',
  keywords: [
    'Maxeco',
    'ecological building solutions',
    'wall plaster',
    'skim coat',
    'tile mortar',
    'titanium cement',
    'waterproofing',
    'dolomite',
    'calcite',
    'feldspar',
    'clay',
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
      <body className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1C1B19] selection:bg-[#6DA323]/20 selection:text-[#1E3211]">
        <ScrollProgressBar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
