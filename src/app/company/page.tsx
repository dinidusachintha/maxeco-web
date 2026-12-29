import type { Metadata } from 'next';
import {
  BlurScaleReveal,
  PageTransition,
} from '@/components/MotionPrimitives';
import { CompanyBodyClient } from '@/components/CompanyBodyClient';
import { KEY_METRICS } from '@/data/company';

export const metadata: Metadata = {
  title: 'Company',
  description:
    'Learn about AI Desk Private Limited & Maxeco Minerals and Coatings Pvt Ltd — our headquarters, ecological mission, responsible mining, laboratory quality standards, and industry partnerships.',
};

export default function CompanyPage() {
  return (
    <PageTransition>
      {/* Monumental Depth-Layered Company Hero (Matched to Products & Home Heroes) */}
      <section className="relative min-h-[84svh] sm:min-h-[90vh] flex flex-col justify-between overflow-hidden bg-[#060B11] text-white">
        <h1 className="sr-only">
          AI Desk Private Limited &amp; Maxeco Minerals and Coatings — Our Company
        </h1>

        {/* Layer 0 (z-0): Darkened Floodlit Twilight Architectural Backdrop */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-site-bg.jpg"
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-center brightness-[0.42] contrast-[1.08]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#060B11]/84 via-[#060B11]/48 to-[#070A0E]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#060B11]/72 via-[#060B11]/20 to-[#060B11]/72"
          />
        </div>

        {/* Layer 1.5 (z-15): Subtle Warm Architectural Glow & Drifting Ground Mist Behind Building */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] z-[15] overflow-hidden"
        >
          <div
            className="absolute inset-x-0 bottom-[16%] mx-auto w-[84%] max-w-[960px] h-[58%] rounded-full blur-3xl opacity-28"
            style={{
              background:
                'radial-gradient(ellipse at 50% 60%, rgba(232, 179, 108, 0.32) 0%, rgba(34, 197, 94, 0.1) 50%, transparent 78%)',
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-[72%] opacity-25 mix-blend-screen">
            <div className="flex w-[200%] h-full animate-mist-slow">
              <img
                src="/images/hero-mist.png"
                alt=""
                decoding="async"
                className="w-1/2 h-full object-cover object-bottom"
              />
              <img
                src="/images/hero-mist.png"
                alt=""
                decoding="async"
                className="w-1/2 h-full object-cover object-bottom"
              />
            </div>
          </div>
        </div>

        {/* MAIN MONUMENTAL 3D DEPTH STAGE */}
        <div className="relative flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-8 pt-28 sm:pt-32 pb-10 sm:pb-14 flex flex-col justify-end">
          {/* Layer 1 (z-10): Giant Edge-to-Edge COMPANY Typography Rising Behind Building */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 top-[15%] sm:top-[13%] lg:top-[11%] z-10 flex items-center justify-center overflow-hidden px-2"
          >
            <BlurScaleReveal>
              <span className="block font-monument uppercase text-[16.5vw] sm:text-[15.5vw] lg:text-[14.5vw] xl:text-[215px] leading-[0.84] tracking-[-0.04em] bg-gradient-to-b from-[#F5EFE6]/95 via-[#E8DFD1]/82 to-[#C8B9A6]/18 bg-clip-text text-transparent drop-shadow-[0_14px_38px_rgba(4,10,18,0.65)]">
                COMPANY
              </span>
            </BlurScaleReveal>
          </div>

          {/* Layer 2 (z-20): Enlarged Centered Floating Transparent AI Desk Building Cutout */}
          <div className="relative z-20 mx-auto w-full flex-1 flex flex-col items-center justify-center pt-10 sm:pt-14 pb-2">
            {/* Warm Rim Backlight behind Building Silhouette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-10 sm:bottom-14 w-[66%] sm:w-[48%] max-w-[660px] h-40 sm:h-52 rounded-full blur-3xl opacity-35"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(242, 189, 118, 0.34) 0%, rgba(16, 28, 42, 0.1) 60%, transparent 80%)',
              }}
            />

            {/* Tight Core Contact Shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 sm:bottom-6 w-[74%] sm:w-[54%] max-w-[700px] h-10 sm:h-12 rounded-full bg-black/95 blur-xl"
            />
            {/* Wider Ambient Dispersed Ground Shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 sm:bottom-3 w-[88%] sm:w-[66%] max-w-[820px] h-16 sm:h-20 rounded-full bg-[#04080E]/90 blur-2xl"
            />

            <BlurScaleReveal delay={0.12} className="relative z-10 w-full flex justify-center">
              <img
                src="/images/aidesk-building-cutout.webp"
                alt="AI Desk Private Limited Corporate Headquarters Building — Athurugiriya"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-[96vw] sm:w-[82vw] md:w-[70vw] lg:w-[60vw] max-w-[900px] h-auto object-contain brightness-[1.02] contrast-[1.06] drop-shadow-[0_32px_48px_rgba(0,0,0,0.96)]"
              />
            </BlurScaleReveal>
          </div>
        </div>

        {/* Layer 2.5 (z-25): Delicate Low-Lying Ground Mist Veil Across Plinth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-16 h-[24%] z-[25] overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 48%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage:
              'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 48%, rgba(0,0,0,0) 100%)',
          }}
        >
          <div className="flex w-[200%] h-full animate-mist-reverse opacity-26 mix-blend-screen">
            <img
              src="/images/hero-mist.png"
              alt=""
              decoding="async"
              className="w-1/2 h-full object-cover object-bottom"
            />
            <img
              src="/images/hero-mist.png"
              alt=""
              decoding="async"
              className="w-1/2 h-full object-cover object-bottom"
            />
          </div>
        </div>

        {/* Bottom Dark Hairline Metric Strip */}
        <div className="relative z-30 border-t border-white/10 bg-[#070A0E]/88 backdrop-blur-md">
          <div className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {KEY_METRICS.map((m, idx) => (
              <div
                key={m.label}
                className="px-5 sm:px-10 py-6 sm:py-8 hover:bg-white/[0.03] transition-colors"
              >
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#22C55E] block mb-1.5">
                  0{idx + 1}
                </span>
                <p className="text-2xl sm:text-3xl font-light text-white tracking-tight">
                  {m.value}
                  {m.suffix}
                </p>
                <p className="text-xs sm:text-sm text-white/55 mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Body Sections — Unified Home Palette & GSAP Scroll Animations */}
      <CompanyBodyClient />
    </PageTransition>
  );
}
