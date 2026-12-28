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
      {/* Hero: Preserved Original Hero Section UI Colours */}
      <HeroSlideshow />

      {/* Section 1: Brand Overview — Pure White Canvas + Scale-Lift + Aperture Image Reveal */}
      <section id="overview" className="py-16 sm:py-24 lg:py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Editorial Copy */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-7">
              <BlurScaleReveal>
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#EAF5EC] border border-[#D8E6DC] text-xs font-mono uppercase tracking-[0.18em] text-[#0E3B25]">
                  <span className="w-2 h-2 rounded-full bg-[#3FA34D]" />
                  <span>About Maxeco</span>
                </div>
              </BlurScaleReveal>

              <BlurScaleReveal delay={0.08}>
                <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-light tracking-[-0.02em] leading-[1.14] text-[#0E3B25]">
                  Elevating modern architecture through{' '}
                  <span className="font-editorial italic text-[#3FA34D] font-normal">
                    ecological luxury
                  </span>
                </h2>
              </BlurScaleReveal>

              <BlurScaleReveal delay={0.14}>
                <p className="text-base text-[#4A6155] leading-relaxed">
                  {COMPANY_INFO.shortAbout}
                </p>
              </BlurScaleReveal>

              <BlurScaleReveal delay={0.2}>
                <p className="text-[15px] text-[#4A6155] leading-relaxed">
                  {COMPANY_INFO.technologyParagraph}
                </p>
              </BlurScaleReveal>

              <BlurScaleReveal delay={0.26}>
                <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-5">
                  <Link
                    href="/company"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0E3B25] hover:bg-[#3FA34D] text-white text-sm font-medium transition-colors duration-250 group"
                  >
                    <span>Discover Our Story</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link
                    href="/brochures"
                    className="inline-flex items-center justify-center gap-2 text-sm font-medium text-[#0E3B25] hover:text-[#3FA34D] transition-colors py-1.5 sm:py-0"
                  >
                    <FileText className="w-4 h-4 text-[#3FA34D]" />
                    <span>Company Profile &amp; Brochures</span>
                  </Link>
                </div>
              </BlurScaleReveal>
            </div>

            {/* Aperture Shutter Studio Visual */}
            <div className="lg:col-span-6">
              <div className="relative">
                <ApertureImageReveal delay={0.12}>
                  <ParallaxImage
                    src="/images/company-facility.jpg"
                    alt="Maxeco Architectural Materials R&D Studio"
                    className="rounded-3xl aspect-[4/3] border border-[#D8E6DC] shadow-lg"
                  />
                </ApertureImageReveal>

                {/* Floating Crisp White Glass Tag */}
                <ElasticPopReveal
                  delay={0.26}
                  className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 sm:max-w-xs"
                >
                  <div className="flex items-center gap-3.5 glass-panel px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border border-[#D8E6DC]">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#EAF5EC] text-[#0E3B25] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5 text-[#3FA34D]" />
                    </div>
                    <div>
                      <p className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#3FA34D]">
                        Quality Engineered
                      </p>
                      <p className="text-sm font-medium text-[#0E3B25]">
                        Superior Performance &amp; Lasting Results
                      </p>
                    </div>
                  </div>
                </ElasticPopReveal>
              </div>
            </div>
          </div>

          {/* Animated Counter Band — Elastic Spring Pop */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 mt-14 sm:mt-24 pt-10 sm:pt-12 border-t border-[#DCE8DF]">
            {KEY_METRICS.map((metric, idx) => (
              <ElasticPopReveal key={metric.label} delay={idx * 0.08}>
                <div className="h-full p-4 sm:p-6 rounded-2xl bg-[#F4F9F5] border border-[#DCE8DF] hover:border-[#3FA34D] hover:bg-white hover:shadow-md transition-all">
                  <div className="w-8 h-[2px] bg-[#3FA34D] rounded-full mb-3" />
                  <div className="text-3xl sm:text-5xl font-light text-[#0A2E1D] tracking-tight">
                    <AnimatedCounter target={metric.value} suffix={metric.suffix} />
                  </div>
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#4A6155] font-medium">
                    {metric.label}
                  </p>
                </div>
              </ElasticPopReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Signature Solutions — Refined Pale Sage Canvas so White Card Pops */}
      {hasFeaturedProducts && (
        <section className="py-16 sm:py-24 lg:py-32 bg-[#E9F3EC] border-y border-[#D3E5D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
              <HorizonSlideReveal from="left" className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#3FA34D]">
                  <span className="w-8 h-[2px] bg-[#3FA34D]" />
                  <span>Signature Solutions</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#0E3B25]">
                  Engineered for every{' '}
                  <span className="font-editorial italic text-[#3FA34D]">
                    architectural surface
                  </span>
                </h2>
              </HorizonSlideReveal>

              <HorizonSlideReveal from="right" delay={0.1}>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#D8E6DC] text-sm font-medium text-[#0E3B25] hover:border-[#3FA34D] hover:text-[#3FA34D] transition-colors group"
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

      {/* Section 3: Four Ecological Pillars — Pure White + 3D Perspective Tilt Cards */}
      <section className="py-16 sm:py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <HorizonSlideReveal from="left" className="max-w-2xl space-y-3 sm:space-y-4 mb-10 sm:mb-16">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#3FA34D]">
              <span className="w-8 h-[2px] bg-[#3FA34D]" />
              <span>The Maxeco Difference</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#0E3B25]">
              Where sustainable science meets{' '}
              <span className="font-editorial italic text-[#3FA34D]">
                enduring craftsmanship
              </span>
            </h2>
          </HorizonSlideReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {CORE_PILLARS.map((pillar, idx) => (
              <TiltCardReveal key={pillar.number} delay={idx * 0.08} className="h-full">
                <div className="group h-full p-6 sm:p-7 rounded-3xl bg-[#F5FAF6] border border-[#DCE8DF] hover:bg-white hover:border-[#0A2E1D] hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-xs text-[#0A2E1D] px-3 py-1 rounded-full bg-white border border-[#DCE8DF] group-hover:bg-[#0A2E1D] group-hover:text-white group-hover:border-[#0A2E1D] transition-colors">
                        {pillar.number}
                      </span>
                      <Leaf className="w-4 h-4 text-[#3FA34D]" />
                    </div>
                    <h3 className="text-lg font-medium text-[#0A2E1D] mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#4A6155] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-6 h-[2.5px] w-10 bg-[#CFE2D4] group-hover:w-full group-hover:bg-[#3FA34D] transition-all duration-400 rounded-full" />
                </div>
              </TiltCardReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: High-Purity Industrial Minerals — Deep Executive Forest Green (#0A2E1D) */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#0A2E1D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <BlurScaleReveal>
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono uppercase tracking-[0.18em] text-[#6BD078]">
                  <Gem className="w-3.5 h-3.5" />
                  <span>Industrial Minerals Division</span>
                </div>
              </BlurScaleReveal>

              <HorizonSlideReveal from="left" delay={0.08}>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-light leading-[1.15]">
                  Responsibly mined{' '}
                  <span className="font-editorial italic text-[#6BD078]">
                    Dolomite, Calcite, Feldspar &amp; Clay
                  </span>
                </h2>
              </HorizonSlideReveal>

              <BlurScaleReveal delay={0.14}>
                <p className="text-[15px] text-white/80 leading-relaxed">
                  {COMPANY_INFO.mineralsParagraph}
                </p>
              </BlurScaleReveal>

              <StaggerGroup className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2" staggerDelay={0.07}>
                {['Dolomite', 'Calcite', 'Feldspar', 'Natural Clay'].map((mineral) => (
                  <DiagonalStaggerItem
                    key={mineral}
                    className="px-4 py-3 rounded-2xl glass-card-dark text-center hover:border-[#6BD078] transition-colors"
                  >
                    <p className="text-sm font-medium text-white">{mineral}</p>
                    <p className="text-[10px] font-mono uppercase text-[#6BD078] mt-0.5">
                      High Purity
                    </p>
                  </DiagonalStaggerItem>
                ))}
              </StaggerGroup>

              <ElasticPopReveal delay={0.2}>
                <div className="pt-3">
                  <Link
                    href="/products?category=Industrial%20Minerals"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3FA34D] hover:bg-white hover:text-[#0E3B25] text-white text-sm font-medium transition-colors"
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

          {/* Industries Served Sub-Row — Diagonal Glass Cascade */}
          <StaggerGroup
            className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mt-14 sm:mt-20 pt-10 sm:pt-14 border-t border-white/15"
            staggerDelay={0.1}
          >
            {INDUSTRIES_SERVED.map((sector) => (
              <DiagonalStaggerItem
                key={sector.id}
                className="p-6 rounded-2xl glass-card-dark hover:border-[#6BD078] transition-colors"
              >
                <div className="flex items-center gap-2.5 text-[#6BD078] text-xs font-mono uppercase tracking-wider mb-3">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>{sector.subtitle}</span>
                </div>
                <h3 className="text-xl font-medium text-white mb-2">{sector.title}</h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  {sector.description}
                </p>
              </DiagonalStaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Section 5: Architectural CTA Banner — Pure White Elevated Card on Soft Botanical Mist */}
      <section className="py-16 sm:py-24 bg-[#F2F7F3] border-t border-[#DCE8DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <ElasticPopReveal>
            <div className="rounded-3xl sm:rounded-[34px] p-6 sm:p-12 lg:p-16 bg-white border border-[#D3E5D8] shadow-[0_24px_60px_-28px_rgba(10,46,29,0.16)] flex flex-col lg:flex-row lg:items-center justify-between gap-7 sm:gap-10">
              <div className="max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E9F3EC] border border-[#D3E5D8] text-xs font-mono uppercase tracking-wider text-[#0A2E1D]">
                  <Award className="w-3.5 h-3.5 text-[#3FA34D]" />
                  <span>Trusted Project Partner</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-light text-[#0A2E1D] leading-tight">
                  Ready to specify{' '}
                  <span className="font-editorial italic text-[#3FA34D]">
                    Maxeco solutions
                  </span>{' '}
                  for your next project?
                </h2>
                <p className="text-sm sm:text-base text-[#4A6155] leading-relaxed">
                  Request tailored architectural samples, bulk mineral pricing, or technical
                  specifications directly from our engineering and sales advisors.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 shrink-0 w-full lg:w-auto">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0A2E1D] hover:bg-[#3FA34D] text-white text-sm font-medium transition-colors duration-250"
                >
                  <span>Contact Our Team</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/brochures"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#F4F9F5] hover:bg-[#E9F3EC] border border-[#D3E5D8] text-[#0A2E1D] text-sm font-medium transition-colors"
                >
                  <span>View Brochures</span>
                </Link>
              </div>
            </div>
          </ElasticPopReveal>
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={handleCloseModal}
      />
    </PageTransition>
  );
};
