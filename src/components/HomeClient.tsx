'use client';

import React, { useState } from 'react';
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
  PageTransition,
  ParallaxImage,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '@/components/MotionPrimitives';
import { ProductCarousel } from '@/components/ProductCarousel';
import { ProductModal } from '@/components/ProductModal';
import {
  COMPANY_INFO,
  CORE_PILLARS,
  INDUSTRIES_SERVED,
  KEY_METRICS,
} from '@/data/company';
import { ProductItem } from '@/data/products';

export const HomeClient: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  return (
    <PageTransition>
      {/* Full-Viewport Landing Hero Slideshow */}
      <HeroSlideshow />

      {/* Section 1: Brand Overview & Parallax Editorial Split */}
      <section id="overview" className="py-24 sm:py-32 bg-[#FAF9F6] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Editorial Copy */}
            <div className="lg:col-span-6 space-y-7">
              <Reveal>
                <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#6DA323]">
                  <span className="w-8 h-[1.5px] bg-[#6DA323]" />
                  <span>About Maxeco</span>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-light tracking-[-0.02em] leading-[1.14] text-[#1C1B19]">
                  Elevating modern architecture through{' '}
                  <span className="font-editorial italic text-[#6DA323] font-normal">
                    ecological luxury
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.14}>
                <p className="text-base text-[#56493C] leading-relaxed">
                  {COMPANY_INFO.shortAbout}
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <p className="text-[15px] text-[#6F5F4E] leading-relaxed">
                  {COMPANY_INFO.technologyParagraph}
                </p>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="pt-2 flex flex-wrap items-center gap-5">
                  <Link
                    href="/company"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C1B19] hover:bg-[#6DA323] text-white text-sm font-medium transition-colors duration-300 group"
                  >
                    <span>Discover Our Story</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link
                    href="/brochures"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#352E27] hover:text-[#6DA323] transition-colors"
                  >
                    <FileText className="w-4 h-4 text-[#6DA323]" />
                    <span>Company Profile &amp; Brochures</span>
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Parallax Studio Visual */}
            <div className="lg:col-span-6">
              <Reveal direction="left" delay={0.12}>
                <div className="relative">
                  <ParallaxImage
                    src="/images/company-facility.jpg"
                    alt="Maxeco Architectural Materials R&D Studio"
                    className="rounded-3xl aspect-[4/3] shadow-[0_30px_70px_-24px_rgba(28,27,25,0.22)]"
                  />
                  {/* Floating Glass Architectural Tag */}
                  <div className="hidden sm:flex items-center gap-3.5 absolute -bottom-6 -left-6 glass-panel px-5 py-4 rounded-2xl border border-white/75 max-w-xs">
                    <div className="w-11 h-11 rounded-xl bg-[#E5F2D2] text-[#426616] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-[#8B7964]">
                        Quality Engineered
                      </p>
                      <p className="text-sm font-medium text-[#1C1B19]">
                        Superior Performance &amp; Lasting Results
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Animated Counter Band */}
          <StaggerGroup className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-24 pt-12 border-t border-[#E6E0D6]">
            {KEY_METRICS.map((metric) => (
              <StaggerItem
                key={metric.label}
                className="p-6 rounded-2xl bg-[#F3F0EA]/70 border border-[#E6E0D6]/80"
              >
                <div className="text-4xl sm:text-5xl font-light text-[#1C1B19] tracking-tight">
                  <AnimatedCounter target={metric.value} suffix={metric.suffix} />
                </div>
                <p className="mt-2 text-xs sm:text-sm text-[#6F5F4E] font-medium">
                  {metric.label}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Section 2: Interactive Signature Solutions Slideshow */}
      <section className="py-24 sm:py-32 bg-[#F3F0EA] bg-arch-grid border-y border-[#E6E0D6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <Reveal className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#6DA323]">
                <span className="w-8 h-[1.5px] bg-[#6DA323]" />
                <span>Signature Solutions</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#1C1B19]">
                Engineered for every{' '}
                <span className="font-editorial italic text-[#8B7964]">
                  architectural surface
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#1C1B19] hover:text-[#6DA323] transition-colors group"
              >
                <span>Explore Full Catalogue</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.14}>
            <ProductCarousel onSelectProduct={setSelectedProduct} />
          </Reveal>
        </div>
      </section>

      {/* Section 3: Four Ecological Pillars */}
      <section className="py-24 sm:py-32 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl space-y-4 mb-16">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#6DA323]">
              <span className="w-8 h-[1.5px] bg-[#6DA323]" />
              <span>The Maxeco Difference</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#1C1B19]">
              Where sustainable science meets{' '}
              <span className="font-editorial italic text-[#6DA323]">
                enduring craftsmanship
              </span>
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_PILLARS.map((pillar) => (
              <StaggerItem
                key={pillar.number}
                className="group p-7 rounded-3xl bg-white border border-[#E6E0D6] hover:border-[#6DA323]/60 hover:shadow-[0_20px_50px_-24px_rgba(109,163,35,0.22)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs text-[#8B7964] px-2.5 py-1 rounded-full bg-[#F3F0EA] group-hover:bg-[#E5F2D2] group-hover:text-[#426616] transition-colors">
                      {pillar.number}
                    </span>
                    <Leaf className="w-4 h-4 text-[#D1C7B8] group-hover:text-[#6DA323] transition-colors" />
                  </div>
                  <h3 className="text-lg font-medium text-[#1C1B19] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#56493C] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-6 h-[2px] w-10 bg-[#E6E0D6] group-hover:w-full group-hover:bg-[#6DA323] transition-all duration-500 rounded-full" />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Section 4: High-Purity Industrial Minerals Feature Band */}
      <section className="py-24 sm:py-32 bg-[#1A2017] text-[#FAF9F6] relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-[#6DA323]/10 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <Reveal>
                <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#8BC04A]">
                  <Gem className="w-3.5 h-3.5" />
                  <span>Industrial Minerals Division</span>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-light leading-[1.15]">
                  Responsibly mined{' '}
                  <span className="font-editorial italic text-[#CCE5AA]">
                    Dolomite, Calcite, Feldspar &amp; Clay
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.14}>
                <p className="text-[15px] text-[#D1C7B8] leading-relaxed">
                  {COMPANY_INFO.mineralsParagraph}
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {['Dolomite', 'Calcite', 'Feldspar', 'Natural Clay'].map((mineral) => (
                    <div
                      key={mineral}
                      className="px-4 py-3 rounded-xl bg-white/6 backdrop-blur-md border border-white/12 text-center"
                    >
                      <p className="text-sm font-medium text-[#FAF9F6]">{mineral}</p>
                      <p className="text-[10px] font-mono uppercase text-[#8BC04A] mt-0.5">
                        High Purity
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="pt-3">
                  <Link
                    href="/products?category=Industrial%20Minerals"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6DA323] hover:bg-[#558418] text-white text-sm font-medium transition-colors"
                  >
                    <span>Explore Mineral Specifications</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal direction="left" delay={0.14}>
                <ParallaxImage
                  src="/images/prod-minerals.jpg"
                  alt="High-Purity Dolomite, Calcite, Feldspar, and Natural Clay"
                  className="rounded-3xl aspect-[4/3] border border-white/10 shadow-2xl"
                />
              </Reveal>
            </div>
          </div>

          {/* Industries Served Sub-Row */}
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 pt-14 border-t border-white/10">
            {INDUSTRIES_SERVED.map((sector) => (
              <StaggerItem
                key={sector.id}
                className="p-6 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-[#8BC04A]/40 transition-colors"
              >
                <div className="flex items-center gap-2.5 text-[#8BC04A] text-xs font-mono uppercase tracking-wider mb-3">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>{sector.subtitle}</span>
                </div>
                <h3 className="text-xl font-medium text-white mb-2">{sector.title}</h3>
                <p className="text-sm text-[#B8B2A6] leading-relaxed">
                  {sector.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Section 5: Architectural CTA Banner */}
      <section className="py-24 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="rounded-[32px] p-10 sm:p-14 lg:p-16 bg-gradient-to-br from-[#F3F0EA] via-[#FAF9F6] to-[#E5F2D2]/50 border border-[#E6E0D6] flex flex-col lg:flex-row lg:items-center justify-between gap-10">
              <div className="max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E6E0D6] text-xs font-mono uppercase tracking-wider text-[#6DA323]">
                  <Award className="w-3.5 h-3.5" />
                  <span>Trusted Project Partner</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-light text-[#1C1B19] leading-tight">
                  Ready to specify{' '}
                  <span className="font-editorial italic text-[#6DA323]">
                    Maxeco solutions
                  </span>{' '}
                  for your next project?
                </h2>
                <p className="text-sm sm:text-base text-[#56493C] leading-relaxed">
                  Request tailored architectural samples, bulk mineral pricing, or technical
                  specifications directly from our engineering and sales advisors.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1C1B19] hover:bg-[#6DA323] text-white text-sm font-medium transition-colors duration-300"
                >
                  <span>Contact Our Team</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/brochures"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:border-[#6DA323] border border-[#D1C7B8] text-[#1C1B19] text-sm font-medium transition-colors"
                >
                  <span>View Brochures</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </PageTransition>
  );
};
