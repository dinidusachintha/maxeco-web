import type { Metadata, Viewport } from 'next';
import {
  Archivo_Black,
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MotionProvider } from '@/components/MotionProvider';
import { ScrollProgressBar } from '@/components/MotionPrimitives';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import { COMPANY_INFO } from '@/data/company';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const archivoBlack = Archivo_Black({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-archivo-black',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#080808',
};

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
      className={`${plusJakartaSans.variable} ${instrumentSerif.variable} ${jetBrainsMono.variable} ${archivoBlack.variable}`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/company-logo.webp"
          type="image/webp"
        />
        <link rel="preload" as="image" href="/images/hero-site-bg.jpg" />
      </head>
      <body className="min-h-screen flex flex-col bg-[#080808] text-white selection:bg-[#FFD600] selection:text-[#080808]">
        <SmoothScrollProvider>
          <MotionProvider>
            <ScrollProgressBar />
            <Navbar />
            <main className="flex-1 w-full max-w-full overflow-x-clip">{children}</main>
            <Footer />
          </MotionProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
