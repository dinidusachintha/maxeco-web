'use client';

import React, { useCallback, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  FileText,
  Gem,
  Leaf,
  ShieldCheck,
} from 'lucide-react';
import { HeroSlideshow } from '@/components/HeroSlideshow';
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

      {/* Section 1: Editorial Bento Overview + Hairline Metric Rail */}
      <section id="overview" className="py-16 sm:py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Architectural Visual Bento */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative">
                <ApertureImageReveal delay={0.1}>
                  <ParallaxImage
                    src="/images/company-facility.jpg"
                    alt="Maxeco Architectural Materials R&D Studio"
                    className="rounded-3xl aspect-[4/3] border border-[#E2E8F0] shadow-[0_28px_64px_-28px_rgba(7,23,43,0.22)]"
                  />
                </ApertureImageReveal>

                <ElasticPopReveal
                  delay={0.25}
                  className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 sm:max-w-xs"
                >
                  <div className="flex items-center gap-3.5 px-5 py-4 rounded-2xl bg-[#07172B] text-white border border-white/12 shadow-xl">
                    <div className="w-10 h-10 rounded-xl bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#4ADE80]">
                        Lab Certified
                      </p>
                      <p className="text-sm font-medium text-white">
                        Superior Performance &amp; Lasting Results
                      </p>
                    </div>
                  </div>
                </ElasticPopReveal>
              </div>
            </div>

            {/* Right Editorial Manifesto */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5 sm:space-y-6">
              <BlurScaleReveal>
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F4F7FA] border border-[#E2E8F0] text-xs font-mono uppercase tracking-[0.18em] text-[#07172B]">
                  <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                  <span>About Maxeco</span>
                </div>
              </BlurScaleReveal>

              <BlurScaleReveal delay={0.08}>
                <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-light tracking-[-0.025em] leading-[1.1] text-[#07172B]">
                  Elevating modern architecture through{' '}
                  <span className="font-editorial italic text-[#16A34A] font-normal">
                    ecological luxury
                  </span>
                </h2>
              </BlurScaleReveal>

              <BlurScaleReveal delay={0.14}>
                <p className="text-base text-[#334155] leading-relaxed">
                  {COMPANY_INFO.shortAbout}
                </p>
              </BlurScaleReveal>

              <BlurScaleReveal delay={0.18}>
                <p className="text-[15px] text-[#475569] leading-relaxed">
                  {COMPANY_INFO.technologyParagraph}
                </p>
              </BlurScaleReveal>

              <BlurScaleReveal delay={0.24}>
                <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-5">
                  <Link
                    href="/company"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#07172B] hover:bg-[#16A34A] text-white text-sm font-medium transition-colors duration-250 group"
                  >
                    <span>Discover Our Story</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link
                    href="/brochures"
                    className="inline-flex items-center justify-center gap-2 text-sm font-medium text-[#07172B] hover:text-[#16A34A] transition-colors py-1.5 sm:py-0"
                  >
                    <FileText className="w-4 h-4 text-[#16A34A]" />
                    <span>Company Profile &amp; Brochures</span>
                  </Link>
                </div>
              </BlurScaleReveal>
            </div>
          </div>

          {/* Precision Architectural Metric Strip */}
          <div className="mt-16 sm:mt-24 rounded-3xl bg-[#F4F7FA] border border-[#E2E8F0] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E2E8F0] overflow-hidden">
            {KEY_METRICS.map((metric, idx) => (
              <ElasticPopReveal key={metric.label} delay={idx * 0.08}>
                <div className="p-5 sm:p-8 hover:bg-white transition-colors h-full">
                  <span className="font-mono text-[11px] text-[#16A34A] block mb-2">
                    0{idx + 1}
                  </span>
                  <div className="text-3xl sm:text-5xl font-light text-[#07172B] tracking-tight">
                    <AnimatedCounter target={metric.value} suffix={metric.suffix} />
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-[#475569] font-medium">
                    {metric.label}
                  </p>
                </div>
              </ElasticPopReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Signature Solutions Showcase */}
      {hasFeaturedProducts && (
        <section className="py-16 sm:py-24 lg:py-32 bg-[#F4F7FA] border-y border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
              <HorizonSlideReveal from="left" className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#16A34A]">
                  <span className="w-8 h-[2px] bg-[#16A34A]" />
                  <span>Signature Solutions</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-light tracking-tight text-[#07172B]">
                  Engineered for every{' '}
                  <span className="font-editorial italic text-[#16A34A]">
                    architectural surface
                  </span>
                </h2>
              </HorizonSlideReveal>

              <HorizonSlideReveal from="right" delay={0.1}>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#CBD5E1] text-sm font-medium text-[#07172B] hover:border-[#07172B] hover:bg-[#07172B] hover:text-white transition-colors group"
                >
                  <span>Explore Full Catalogue</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </HorizonSlideReveal>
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
