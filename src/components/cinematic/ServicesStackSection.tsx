'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Tilt3DCard } from './Tilt3DCard';

gsap.registerPlugin(ScrollTrigger);

interface ServiceCardData {
  number: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  accent: 'yellow' | 'orange';
  highlights: string[];
  href: string;
  ctaLabel: string;
}

const SERVICES: ServiceCardData[] = [
  {
    number: '01',
    tag: 'STRUCTURAL & MASONRY',
    title: 'Architectural Construction & Structural Systems',
    description:
      'High-strength concrete masonry, BlockWork polymer-modified bonding mortars, and PlastMix 40 ready-mix wall plastering engineered for rapid, crack-resistant structural builds.',
    image: '/images/hero-site-bg.jpg',
    imageAlt: 'Floodlit modern architectural concrete structure under construction',
    accent: 'yellow',
    highlights: [
      '2x faster structural wall plastering vs sand-cement',
      'High-adhesion BlockWork masonry across brick & concrete blocks',
      'Water-resistant exterior and interior structural envelope',
    ],
    href: '/products?category=Plasters%20%26%20Finishes',
    ctaLabel: 'Explore Structural Systems',
  },
  {
    number: '02',
    tag: 'TILE & STONE ENGINEERING',
    title: 'Large-Format Porcelain, Marble & Pool Tiling',
    description:
      'Precision installation of porcelain, granite, terracotta, and marble slabs up to 3ft × 6ft using polymer-modified HighBond and TileFix adhesives engineered for thermal shifts and submerged pools.',
    image: '/images/tile-fitting-editorial.jpg',
    imageAlt: 'Precision large-format porcelain slab installation over combed tile adhesive',
    accent: 'orange',
    highlights: [
      'Rated for large-format slabs up to 3ft × 6ft',
      'Submerged swimming pool, bathroom & facade durability',
      'Extended open time in grey and pure white formulations',
    ],
    href: '/products?category=Tile%20Adhesives',
    ctaLabel: 'Explore Tile Adhesives',
  },
  {
    number: '03',
    tag: 'LUXURY ARCHITECTURAL SURFACES',
    title: 'Skim Coats, Titanium Floors & Monolithic Finishes',
    description:
      'Gallery-grade Paint Guard Premio & Toro-Exo skim coats paired with crack-free Glory Tita-Cement in 12 architectural shades for seamless floors, sculptural staircases, and mirror-smooth soffits.',
    image: '/images/prod-titanium.jpg',
    imageAlt: 'Sculptural double-height monolithic titanium cement staircase and floor',
    accent: 'yellow',
    highlights: [
      'Guards paint coats from inside with ultra-low absorbance',
      'Crack-free titanium-cement systems in 12 curated tones',
      'Machine-sandable ultra-smooth brighter white surfaces',
    ],
    href: '/products?category=Titanium%20Systems',
    ctaLabel: 'Explore Finishing Systems',
  },
  {
    number: '04',
    tag: 'RAW MINERAL DIVISION',
    title: 'High-Purity Industrial Minerals & Bulk Supply',
    description:
      'Responsibly extracted and micronized Dolomite 30, Industrial Calcium Carbonate, and Animal Feed Grade Calcite processed under strict laboratory quality assurance for regional supply.',
    image: '/images/company-facility.jpg',
    imageAlt: 'Modern laboratory and mineral formulation testing facility',
    accent: 'orange',
    highlights: [
      'Laboratory-verified chemical purity & controlled mesh sizing',
      'Dedicated supply for coatings, plastics, paper & agriculture',
      'Batch-tracked 25 kg & 50 kg commercial packaging',
    ],
    href: '/products?category=Industrial%20Minerals',
    ctaLabel: 'Explore Industrial Minerals',
  },
];

export const ServicesStackSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop & Tablet: true 3D sticky stacking scale/rotation/depth recession
      mm.add('(min-width: 768px)', () => {
        cardRefs.current.forEach((card, idx) => {
          const nextCard = cardRefs.current[idx + 1];
          if (!card || !nextCard) return;

          gsap.to(card, {
            scale: 0.91 - idx * 0.012,
            y: -20,
            rotateX: -4,
            filter: 'brightness(0.58)',
            ease: 'none',
            scrollTrigger: {
              trigger: nextCard,
              start: 'top 82%',
              end: 'top 18%',
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        });
      });

      // Mobile: lightweight clean reveal without aggressive 3D scaling
      mm.add('(max-width: 767px)', () => {
        cardRefs.current.forEach((card) => {
          if (!card) return;
          gsap.from(card, {
            y: 36,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services-stack"
      ref={sectionRef}
      aria-label="Core Construction & Surface Services"
      className="relative z-20 bg-[#080808] text-white border-t border-white/10 py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#FFD600]">
              <span>/// 02</span>
              <span className="w-8 h-px bg-[#FF6B00]" />
              <span>CORE CAPABILITIES</span>
            </div>
            <h2 className="text-[36px] sm:text-5xl lg:text-[58px] font-normal tracking-[-0.035em] leading-[1.04] text-white">
              Engineered disciplines,{' '}
              <span className="text-[#FFD600]">stacked for performance.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-[#A5A5A5] max-w-md leading-relaxed font-light">
            Scroll through our four integrated architectural &amp; material pillars—each
            designed to interlock from raw structural concrete to final luxury finish.
          </p>
        </div>

        {/* Sticky 3D Stacking Deck */}
        <div className="space-y-8 md:space-y-16 lg:space-y-24 perspective-stage">
          {SERVICES.map((service, idx) => {
            const isYellow = service.accent === 'yellow';
            const accentHex = isYellow ? '#FFD600' : '#FF6B00';

            return (
              <div
                key={service.number}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{
                  top: `${88 + idx * 20}px`,
                  zIndex: 10 + idx,
                  transformOrigin: '50% 0%',
                }}
                className="md:sticky will-change-transform"
              >
                <Tilt3DCard maxTilt={4}>
                  <article className="relative overflow-hidden bg-[#151515] border border-white/12 shadow-[0_38px_90px_-24px_rgba(0,0,0,0.95)] grid grid-cols-1 lg:grid-cols-12 min-h-[460px] lg:min-h-[520px]">
                    {/* Top Hairline Accent */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] z-20"
                      style={{
                        background: `linear-gradient(90deg, ${accentHex}, transparent 75%)`,
                      }}
                    />

                    {/* Left Content Column */}
                    <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 xl:p-14 flex flex-col justify-between gap-8 order-2 lg:order-1">
                      <div className="space-y-5">
                        <div className="flex items-center justify-between gap-4">
                          <span
                            className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em]"
                            style={{ color: accentHex }}
                          >
                            /// {service.tag}
                          </span>
                          <span className="font-monument text-2xl sm:text-3xl text-white/15">
                            {service.number}
                          </span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl lg:text-[36px] font-normal tracking-[-0.025em] leading-[1.1] text-white">
                          {service.title}
                        </h3>

                        <p className="text-sm sm:text-[15px] text-[#A5A5A5] leading-relaxed font-light">
                          {service.description}
                        </p>

                        <ul className="space-y-2.5 pt-2 border-t border-white/10">
                          {service.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-[13.5px] text-white/85 font-light"
                            >
                              <CheckCircle2
                                className="w-4 h-4 shrink-0 mt-0.5"
                                style={{ color: accentHex }}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-2">
                        <Link
                          href={service.href}
                          className="inline-flex items-center justify-between gap-6 px-5 py-3 bg-[#080808] hover:bg-white/[0.08] border border-white/15 text-white text-sm font-medium transition-all duration-250 group"
                        >
                          <span>{service.ctaLabel}</span>
                          <span
                            className="w-7 h-7 flex items-center justify-center transition-colors"
                            style={{
                              border: `1px solid ${accentHex}`,
                              color: accentHex,
                            }}
                          >
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </Link>
                      </div>
                    </div>

                    {/* Right Architectural Photography Column */}
                    <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] lg:min-h-full overflow-hidden bg-[#0C0C0C] order-1 lg:order-2">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#151515]/55 via-transparent to-transparent hidden lg:block"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151515]/75 via-transparent to-transparent lg:hidden"
                      />
                    </div>
                  </article>
                </Tilt3DCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
