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

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: '(min-width: 1024px)',
        tablet: '(min-width: 768px) and (max-width: 1023px)',
        mobile: '(max-width: 767px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { mobile, tablet, reduceMotion } = context.conditions ?? {};
        if (reduceMotion) return;

        // Unified 3D Sticky Stacking Deck across Desktop, Tablet, and Mobile
        // Note: transformPerspective is applied directly on each card instead of a parent
        // `perspective` wrapper so CSS `position: sticky` works reliably in all browsers.
        cardRefs.current.forEach((card, idx) => {
          if (!card) return;

          // Subtle 3D perspective entrance unfold as each card rises into its sticky slot
          gsap.fromTo(
            card,
            {
              transformPerspective: 1200,
              rotateX: mobile ? 5 : tablet ? 7 : 10,
              scale: mobile ? 0.96 : 0.94,
            },
            {
              transformPerspective: 1200,
              rotateX: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                end: mobile ? 'top 38%' : 'top 30%',
                scrub: 0.7,
                invalidateOnRefresh: true,
              },
            }
          );

          // Underlying card smoothly recedes in scale, depth, pitch & compositor dimming
          const nextCard = cardRefs.current[idx + 1];
          if (!nextCard) return;

          const dimOverlay = card.querySelector<HTMLElement>('.service-dim-overlay');
          const recessTrigger = {
            trigger: nextCard,
            start: mobile ? 'top 86%' : 'top 82%',
            end: mobile ? 'top 22%' : 'top 18%',
            scrub: 0.8,
            invalidateOnRefresh: true,
          };

          gsap.to(card, {
            transformPerspective: 1200,
            scale: mobile
              ? 0.94 - idx * 0.01
              : tablet
                ? 0.92 - idx * 0.01
                : 0.9 - idx * 0.012,
            y: mobile ? -10 : tablet ? -14 : -20,
            rotateX: mobile ? -2 : tablet ? -3 : -4,
            ease: 'none',
            scrollTrigger: recessTrigger,
          });

          if (dimOverlay) {
            gsap.to(dimOverlay, {
              opacity: mobile ? 0.32 : 0.42,
              ease: 'none',
              scrollTrigger: recessTrigger,
            });
          }
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="services-stack"
      ref={sectionRef}
      aria-label="Core Construction & Surface Services"
      className="relative z-20 bg-[#080808] text-white border-t border-white/10 py-16 sm:py-24 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-16 lg:mb-20">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 sm:gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#FFD600]">
              <span>///</span>
              <span className="w-6 sm:w-8 h-px bg-[#FF6B00]" />
              <span>CORE CAPABILITIES</span>
            </div>
            <h2 className="text-fluid-section font-normal text-white">
              Engineered disciplines,{' '}
              <span className="text-[#FFD600]">stacked for performance.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-[#A5A5A5] max-w-md leading-relaxed font-light">
            Scroll through our four integrated architectural &amp; material pillars—each
            designed to interlock from raw structural concrete to final luxury finish.
          </p>
        </div>

        {/* Unified Sticky 3D Stacking Deck (Active on Mobile, Tablet & Desktop) */}
        <div className="space-y-10 sm:space-y-14 lg:space-y-24 pb-8 sm:pb-12">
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
                  top: `calc(68px + ${idx * 12}px)`,
                  zIndex: 10 + idx,
                  transformOrigin: '50% 0%',
                }}
                className="sticky will-change-transform"
              >
                <Tilt3DCard maxTilt={4}>
                  <article className="relative overflow-hidden bg-[#151515] border border-white/12 shadow-[0_28px_72px_-20px_rgba(0,0,0,0.94)] grid grid-cols-1 lg:grid-cols-12 grid-rows-[195px_1fr] sm:grid-rows-[260px_1fr] lg:grid-rows-1 h-[495px] sm:h-[600px] lg:h-[520px]">
                    {/* Compositor-only dimming overlay when recessed behind the next stacked card */}
                    <div
                      aria-hidden="true"
                      className="service-dim-overlay pointer-events-none absolute inset-0 z-30 bg-[#080808] opacity-0 will-change-[opacity]"
                    />
                    {/* Top Hairline Accent */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] z-20"
                      style={{
                        background: `linear-gradient(90deg, ${accentHex}, transparent 75%)`,
                      }}
                    />

                    {/* Content Column (Uniform Height Across All 4 Cards) */}
                    <div className="lg:col-span-6 p-4 sm:p-7 lg:p-11 xl:p-12 flex flex-col justify-between gap-3 sm:gap-5 order-2 lg:order-1 min-h-0 overflow-hidden">
                      <div className="space-y-2.5 sm:space-y-4 min-h-0">
                        <div className="flex items-center justify-between gap-4">
                          <span
                            className="font-mono text-[9.5px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em]"
                            style={{ color: accentHex }}
                          >
                            /// {service.tag}
                          </span>
                          <span className="font-monument text-lg sm:text-3xl text-white/18 shrink-0">
                            {service.number}
                          </span>
                        </div>

                        <h3 className="text-lg sm:text-2xl lg:text-[34px] font-normal tracking-[-0.025em] leading-[1.12] text-white line-clamp-2">
                          {service.title}
                        </h3>

                        <p className="text-[12px] sm:text-[14px] lg:text-[15px] text-[#A5A5A5] leading-relaxed font-light line-clamp-3">
                          {service.description}
                        </p>

                        <ul className="space-y-1.5 sm:space-y-2 pt-2.5 border-t border-white/10">
                          {service.highlights.map((item, hIdx) => (
                            <li
                              key={item}
                              className={`items-start gap-2 text-[11.5px] sm:text-[13px] text-white/85 font-light ${
                                hIdx === 2 ? 'hidden sm:flex' : 'flex'
                              }`}
                            >
                              <CheckCircle2
                                className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 mt-0.5"
                                style={{ color: accentHex }}
                              />
                              <span className="line-clamp-1">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-1 shrink-0">
                        <Link
                          href={service.href}
                          className="min-h-[38px] sm:min-h-[48px] inline-flex items-center justify-between gap-3.5 sm:gap-5 px-3.5 py-2 sm:px-5 sm:py-3 bg-[#080808] hover:bg-white/[0.08] active:scale-[0.98] border border-white/15 text-white text-xs sm:text-sm font-medium transition-all duration-250 group"
                        >
                          <span>{service.ctaLabel}</span>
                          <span
                            className="w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center transition-colors shrink-0"
                            style={{
                              border: `1px solid ${accentHex}`,
                              color: accentHex,
                            }}
                          >
                            <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </Link>
                      </div>
                    </div>

                    {/* Architectural Photography Column (Strict Identical Height Across All 4 Cards on Every Viewport) */}
                    <div className="lg:col-span-6 relative w-full h-full overflow-hidden bg-[#0C0C0C] order-1 lg:order-2">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover object-center lg:transition-transform lg:duration-700 lg:hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#151515]/55 via-transparent to-transparent hidden lg:block"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151515]/80 via-transparent to-transparent lg:hidden"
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
