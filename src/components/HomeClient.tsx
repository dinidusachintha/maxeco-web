'use client';

import React, { useCallback, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import { ArchitecturalVideoSection } from '@/components/ArchitecturalVideoSection';
import { HeroSlideshow } from '@/components/HeroSlideshow';
import { SectorSplitSection } from '@/components/SectorSplitSection';
import { TileFittedProjectsSection } from '@/components/TileFittedProjectsSection';
import {
  AnimatedCounter,
  ApertureImageReveal,
  BlurScaleReveal,
  ElasticPopReveal,
  PageTransition,
  ParallaxImage,
  ScrollScaleContainer,
} from '@/components/MotionPrimitives';
import { ProductCarousel } from '@/components/ProductCarousel';
import {
  COMPANY_INFO,
  KEY_METRICS,
} from '@/data/company';
import { PRODUCTS, ProductItem } from '@/data/products';

const ProductModal = dynamic(
  () => import('@/components/ProductModal').then((m) => m.ProductModal),
  { ssr: false }
);

export const HomeClient: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const hasFeaturedProducts = useMemo(() => PRODUCTS.some((p) => p.featured), []);
  const handleCloseModal = useCallback(() => setSelectedProduct(null), []);

  return (
    <PageTransition>
      {/* Hero: Full-Bleed Midnight Navy Showcase + Live Product Marquee */}
      <HeroSlideshow />

      {/* Section 1: Dark Editorial Split Showcase (Reference Style + Tile-Fitting Visual) */}
      <section id="overview" className="bg-[#0B0F14] text-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Editorial Statement Column */}
            <div className="lg:col-span-7 px-5 sm:px-10 lg:px-14 xl:px-20 py-16 sm:py-24 lg:py-28 flex flex-col justify-center">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 sm:gap-6 items-start">
                {/* Far-Left Swiss Micro-Label */}
                <BlurScaleReveal className="sm:col-span-3 pt-1 sm:pt-3">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/55 leading-[1.6]">
                    <span className="block text-[#22C55E] mb-1">///</span>
                    <span className="block">SRI LANKA</span>
                    <span className="block">BASED</span>
                  </div>
                </BlurScaleReveal>

                {/* Main Bold Editorial Statement + Reference CTA Button */}
                <div className="sm:col-span-9 space-y-9 sm:space-y-11">
                  <BlurScaleReveal delay={0.08}>
                    <h2 className="text-[36px] sm:text-5xl xl:text-[58px] font-medium tracking-[-0.03em] leading-[1.08] text-white">
                      <span className="block">Precision-engineered</span>
                      <span className="block text-[#22C55E]">tiling &amp; finishing</span>
                      <span className="block">built to last.</span>
                    </h2>
                  </BlurScaleReveal>

                  <BlurScaleReveal delay={0.18}>
                    <Link
                      href="/company"
                      className="inline-flex items-center justify-between gap-7 px-5 py-3 bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-white text-sm font-medium transition-all duration-250 group"
                    >
                      <span>About us</span>
                      <span className="w-7 h-7 border border-[#22C55E]/80 group-hover:bg-[#22C55E] text-[#22C55E] group-hover:text-[#040E1A] flex items-center justify-center transition-colors">
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-250 group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </BlurScaleReveal>
                </div>
              </div>
            </div>

            {/* Right Bleed Tile-Fitting Editorial Photograph + Caption */}
            <div className="lg:col-span-5 flex flex-col justify-between px-4 sm:px-10 lg:px-0 pb-14 lg:py-8 lg:pr-8">
              <ApertureImageReveal delay={0.12} className="w-full">
                <ParallaxImage
                  src="/images/tile-fitting-editorial.jpg"
                  alt="Master tiler laying large-format marble porcelain slab onto freshly combed tile adhesive ridges"
                  className="aspect-[4/4.3] sm:aspect-[4/4.5] w-full bg-[#111820]"
                />
              </ApertureImageReveal>

              <BlurScaleReveal delay={0.22}>
                <p className="mt-5 text-[13px] sm:text-sm text-white/60 leading-relaxed max-w-md font-light">
                  {COMPANY_INFO.legalName} crafts economical, ecological, and luxurious
                  tile adhesives, skim coats, wall plasters, and industrial minerals.
                </p>
              </BlurScaleReveal>
            </div>
          </div>

          {/* Sleek Dark Architectural Metric Strip */}
          <div className="border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {KEY_METRICS.map((metric, idx) => (
              <ElasticPopReveal key={metric.label} delay={idx * 0.08}>
                <div className="px-5 sm:px-10 py-7 sm:py-9 hover:bg-white/[0.03] transition-colors h-full">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#22C55E] block mb-2">
                    0{idx + 1}
                  </span>
                  <div className="text-3xl sm:text-4xl font-light text-white tracking-tight">
                    <AnimatedCounter target={metric.value} suffix={metric.suffix} />
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-white/55 font-normal">
                    {metric.label}
                  </p>
                </div>
              </ElasticPopReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 1.5: Full-Bleed Auto-Playing Architectural Villa Video */}
      <ArchitecturalVideoSection />

      {/* Section 1.6: Residential & Commercial Architectural Sector Split */}
      <SectorSplitSection />

      {/* Section 1.75: Selected Tile-Fitted Architectural Projects */}
      <TileFittedProjectsSection />

      {/* Section 2: Interactive Signature Solutions Production Slideshow */}
      {hasFeaturedProducts && (
        <section
          id="signature-solutions"
          className="py-16 sm:py-24 lg:py-28 bg-[#0B0F14] text-white border-t border-white/10 overflow-hidden"
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
              <BlurScaleReveal className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#22C55E]">
                  <span>///</span>
                  <span>SIGNATURE SOLUTIONS</span>
                </div>
                <h2 className="text-[36px] sm:text-5xl lg:text-[54px] font-normal tracking-[-0.03em] leading-[1.06] text-white">
                  Engineered for every{' '}
                  <span className="block text-[#22C55E]">
                    architectural surface.
                  </span>
                </h2>
              </BlurScaleReveal>

              <BlurScaleReveal delay={0.1}>
                <Link
                  href="/products"
                  className="inline-flex items-center justify-between gap-7 px-5 py-3 bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-white text-sm font-medium transition-all duration-250 group self-start sm:self-auto"
                >
                  <span>Explore Catalogue</span>
                  <span className="w-7 h-7 border border-[#22C55E]/80 group-hover:bg-[#22C55E] text-[#22C55E] group-hover:text-[#040E1A] flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-250 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </BlurScaleReveal>
            </div>

            <ScrollScaleContainer>
              <ProductCarousel onSelectProduct={setSelectedProduct} />
            </ScrollScaleContainer>
          </div>
        </section>
      )}

      {/* Section 5: Dark Architectural Trusted Project Partner CTA Band */}
      <section
        id="partner-cta"
        className="py-16 sm:py-24 lg:py-28 bg-[#0B0F14] text-white border-t border-white/10 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
          <BlurScaleReveal>
            <div
              className="relative overflow-hidden bg-[#0D141D] border border-white/12 p-7 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-end justify-between gap-10"
              style={{
                background:
                  'radial-gradient(65% 110% at 96% 8%, rgba(22, 163, 74, 0.16) 0%, rgba(13, 20, 29, 0.96) 62%, #0D141D 100%)',
              }}
            >
              <div className="max-w-2xl space-y-5">
                <div className="inline-flex items-center gap-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#22C55E]">
                  <span>///</span>
                  <span>TRUSTED PROJECT PARTNER</span>
                </div>

                <h2 className="text-[32px] sm:text-4xl lg:text-[48px] font-normal tracking-[-0.03em] leading-[1.08] text-white">
                  Ready to specify{' '}
                  <span className="text-[#22C55E]">Maxeco solutions</span>{' '}
                  for your next project?
                </h2>

                <p className="text-sm sm:text-[15px] text-white/65 leading-relaxed font-light max-w-xl">
                  Request tailored architectural samples, bulk mineral pricing, or
                  technical specifications directly from our engineering and sales
                  advisors.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3.5 shrink-0 w-full lg:w-auto">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-between gap-7 px-5 py-3.5 bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-white text-sm font-medium transition-all duration-250 group"
                >
                  <span>Contact Our Team</span>
                  <span className="w-7 h-7 border border-[#22C55E]/80 group-hover:bg-[#22C55E] text-[#22C55E] group-hover:text-[#040E1A] flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>

                <Link
                  href="/brochures"
                  className="inline-flex items-center justify-between gap-6 px-5 py-3.5 bg-transparent hover:bg-white/[0.06] border border-white/12 text-white/85 hover:text-white text-sm font-medium transition-all duration-250 group"
                >
                  <span>View Brochures</span>
                  <ArrowRight className="w-4 h-4 text-[#22C55E] transition-transform duration-250 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </BlurScaleReveal>
        </div>
      </section>

      <ProductModal product={selectedProduct} onClose={handleCloseModal} />
    </PageTransition>
  );
};
