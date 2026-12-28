'use client';

import React, { useCallback, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Gem,
  Leaf,
} from 'lucide-react';
import { ArchitecturalVideoSection } from '@/components/ArchitecturalVideoSection';
import { HeroSlideshow } from '@/components/HeroSlideshow';
import { TileFittedProjectsSection } from '@/components/TileFittedProjectsSection';
import {
  AnimatedCounter,
  ApertureImageReveal,
  BlurScaleReveal,
  DiagonalStaggerItem,
  ElasticPopReveal,
  HorizonSlideReveal,
  PageTransition,
  ParallaxImage,
  ScrollScaleContainer,
  StaggerGroup,
  TiltCardReveal,
} from '@/components/MotionPrimitives';
import { ProductCarousel } from '@/components/ProductCarousel';
import {
  COMPANY_INFO,
  CORE_PILLARS,
  INDUSTRIES_SERVED,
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

      {/* Section 3: Asymmetric Bento Pillars Grid */}
      <section className="py-16 sm:py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
            <HorizonSlideReveal from="left" className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#16A34A]">
                <span className="w-8 h-[2px] bg-[#16A34A]" />
                <span>The Maxeco Standard</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-light tracking-tight text-[#07172B]">
                Where sustainable science meets{' '}
                <span className="font-editorial italic text-[#16A34A]">
                  enduring craftsmanship
                </span>
              </h2>
            </HorizonSlideReveal>

            <HorizonSlideReveal from="right" delay={0.1} className="max-w-md">
              <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                Every coating and mineral formulation is engineered to balance site
                economics, environmental responsibility, and timeless surface luxury.
              </p>
            </HorizonSlideReveal>
          </div>

          {/* 2x2 Asymmetric Bento Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
            {CORE_PILLARS.map((pillar, idx) => {
              const isWide = idx === 0 || idx === 3;
              const isFeaturedDark = idx === 0;
              return (
                <TiltCardReveal
                  key={pillar.number}
                  delay={idx * 0.08}
                  className={isWide ? 'md:col-span-7' : 'md:col-span-5'}
                >
                  <div
                    className={`group h-full p-7 sm:p-9 rounded-3xl border transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 ${
                      isFeaturedDark
                        ? 'bg-[#07172B] text-white border-[#07172B] shadow-lg'
                        : 'bg-[#F4F7FA] text-[#07172B] border-[#E2E8F0] hover:bg-white hover:border-[#07172B] hover:shadow-lg'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-8">
                        <span
                          className={`font-mono text-xs px-3 py-1 rounded-full ${
                            isFeaturedDark
                              ? 'bg-white/10 text-[#4ADE80]'
                              : 'bg-white border border-[#E2E8F0] text-[#07172B] group-hover:bg-[#07172B] group-hover:text-white'
                          } transition-colors`}
                        >
                          {pillar.number}
                        </span>
                        <Leaf
                          className={`w-4 h-4 ${
                            isFeaturedDark ? 'text-[#4ADE80]' : 'text-[#16A34A]'
                          }`}
                        />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-medium mb-3">
                        {pillar.title}
                      </h3>
                      <p
                        className={`text-sm sm:text-[15px] leading-relaxed ${
                          isFeaturedDark ? 'text-white/75' : 'text-[#475569]'
                        }`}
                      >
                        {pillar.description}
                      </p>
                    </div>
                    <div
                      className={`mt-8 h-[2px] w-12 group-hover:w-full transition-all duration-400 rounded-full ${
                        isFeaturedDark
                          ? 'bg-[#4ADE80]'
                          : 'bg-[#CBD5E1] group-hover:bg-[#16A34A]'
                      }`}
                    />
                  </div>
                </TiltCardReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Midnight Navy Industrial Minerals & Sectors Showcase */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#07172B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <BlurScaleReveal>
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono uppercase tracking-[0.18em] text-[#4ADE80]">
                  <Gem className="w-3.5 h-3.5" />
                  <span>Industrial Minerals Division</span>
                </div>
              </BlurScaleReveal>

              <HorizonSlideReveal from="left" delay={0.08}>
                <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-light leading-[1.12]">
                  Responsibly mined{' '}
                  <span className="font-editorial italic text-[#4ADE80]">
                    Dolomite, Calcite, Feldspar &amp; Clay
                  </span>
                </h2>
              </HorizonSlideReveal>

              <BlurScaleReveal delay={0.14}>
                <p className="text-[15px] text-white/75 leading-relaxed">
                  {COMPANY_INFO.mineralsParagraph}
                </p>
              </BlurScaleReveal>

              <StaggerGroup
                className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2"
                staggerDelay={0.07}
              >
                {['Dolomite', 'Calcite', 'Feldspar', 'Natural Clay'].map((mineral) => (
                  <DiagonalStaggerItem
                    key={mineral}
                    className="px-4 py-3.5 rounded-2xl glass-card-dark text-center hover:border-[#4ADE80] transition-colors"
                  >
                    <p className="text-sm font-medium text-white">{mineral}</p>
                    <p className="text-[10px] font-mono uppercase text-[#4ADE80] mt-1">
                      High Purity
                    </p>
                  </DiagonalStaggerItem>
                ))}
              </StaggerGroup>

              <ElasticPopReveal delay={0.2}>
                <div className="pt-3">
                  <Link
                    href="/products?category=Industrial%20Minerals"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#16A34A] hover:bg-white hover:text-[#07172B] text-white text-sm font-medium transition-colors"
                  >
                    <span>Explore Mineral Specifications</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </ElasticPopReveal>
            </div>

            <div className="lg:col-span-6">
              <ApertureImageReveal delay={0.14}>
                <ParallaxImage
                  src="/images/prod-minerals.jpg"
                  alt="High-Purity Dolomite, Calcite, Feldspar, and Natural Clay"
                  className="rounded-3xl aspect-[4/3] border border-white/15 shadow-2xl"
                />
              </ApertureImageReveal>
            </div>
          </div>

          {/* Industries Served Row */}
          <StaggerGroup
            className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mt-16 sm:mt-20 pt-12 sm:pt-14 border-t border-white/12"
            staggerDelay={0.1}
          >
            {INDUSTRIES_SERVED.map((sector) => (
              <DiagonalStaggerItem
                key={sector.id}
                className="p-6 sm:p-7 rounded-2xl glass-card-dark hover:border-[#4ADE80] transition-colors"
              >
                <div className="flex items-center gap-2.5 text-[#4ADE80] text-xs font-mono uppercase tracking-wider mb-3">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>{sector.subtitle}</span>
                </div>
                <h3 className="text-xl font-medium text-white mb-2">{sector.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  {sector.description}
                </p>
              </DiagonalStaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Section 5: Executive Partner CTA Band */}
      <section className="py-16 sm:py-24 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <ElasticPopReveal>
            <div className="rounded-3xl sm:rounded-[34px] p-7 sm:p-12 lg:p-16 bg-white border border-[#E2E8F0] shadow-[0_24px_60px_-28px_rgba(7,23,43,0.14)] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF3] border border-[#BBF7D0] text-xs font-mono uppercase tracking-wider text-[#07172B]">
                  <Award className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span>Trusted Project Partner</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-light text-[#07172B] leading-tight">
                  Ready to specify{' '}
                  <span className="font-editorial italic text-[#16A34A]">
                    Maxeco solutions
                  </span>{' '}
                  for your next project?
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  Request tailored architectural samples, bulk mineral pricing, or technical
                  specifications directly from our engineering and sales advisors.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 shrink-0 w-full lg:w-auto">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#07172B] hover:bg-[#16A34A] text-white text-sm font-medium transition-colors duration-250"
                >
                  <span>Contact Our Team</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/brochures"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#F4F7FA] hover:bg-[#07172B] hover:text-white border border-[#CBD5E1] text-[#07172B] text-sm font-medium transition-colors"
                >
                  <span>View Brochures</span>
                </Link>
              </div>
            </div>
          </ElasticPopReveal>
        </div>
      </section>

      <ProductModal product={selectedProduct} onClose={handleCloseModal} />
    </PageTransition>
  );
};
