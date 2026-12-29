'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  FlaskConical,
  Leaf,
  Mountain,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { Tilt3DCard } from '@/components/cinematic/Tilt3DCard';
import {
  COMPANY_INFO,
  CORE_PILLARS,
  INDUSTRIES_SERVED,
} from '@/data/company';

gsap.registerPlugin(ScrollTrigger);

const PROCESS_STEPS = [
  {
    step: '01',
    icon: Mountain,
    title: 'Responsible Extraction',
    description:
      'Selective, low-impact sourcing of high-purity dolomite, calcite, feldspar, and clay prioritizing ecological balance and land stewardship.',
  },
  {
    step: '02',
    icon: FlaskConical,
    title: 'Advanced Formulation',
    description:
      'Precision micronizing, polymer enhancement, and dry-mix blending powered by modern technology and experienced materials specialists.',
  },
  {
    step: '03',
    icon: ShieldCheck,
    title: 'Laboratory Verification',
    description:
      'Rigorous consistency checks for compressive strength, whiteness, bond adhesion, and particle gradation on every production batch.',
  },
  {
    step: '04',
    icon: Truck,
    title: 'Tailored Delivery',
    description:
      'Moisture-protected retail bags and commercial bulk supply delivered reliably to construction projects, feed producers, and factories.',
  },
];

export const CompanyBodyClient: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const hqFrameRef = useRef<HTMLDivElement>(null);
  const hqImgRef = useRef<HTMLImageElement>(null);
  const pillarsBandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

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

        // 1. Who We Are — Opposing Split Text Reveal
        const xShift = mobile ? 22 : tablet ? 32 : 42;
        gsap.from(root.querySelectorAll('.company-story-reveal'), {
          x: -xShift,
          opacity: 0,
          duration: mobile ? 0.75 : 0.9,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: root.querySelector('.company-who-section'),
            start: 'top 80%',
            once: true,
          },
        });

        // 2. Scrubbed Expanding Clip-Path Mask + 3D Perspective on HQ Visual
        if (hqFrameRef.current) {
          gsap.fromTo(
            hqFrameRef.current,
            {
              clipPath: mobile ? 'inset(10% 5% 10% 5%)' : 'inset(14% 8% 14% 8%)',
              transformPerspective: 1200,
              rotateY: mobile ? -3 : tablet ? -5 : -7,
              rotateX: mobile ? 2 : 4,
              scale: mobile ? 0.96 : 0.93,
            },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              transformPerspective: 1200,
              rotateY: 0,
              rotateX: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: hqFrameRef.current,
                start: 'top 90%',
                end: mobile ? 'center 62%' : 'center center',
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        if (hqImgRef.current && hqFrameRef.current) {
          gsap.fromTo(
            hqImgRef.current,
            { scale: mobile ? 1.12 : 1.18, yPercent: -5 },
            {
              scale: 1.01,
              yPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: hqFrameRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // 3. 4-Stage Process Cards — Scrubbed 3D Unfold Across All Devices
        root.querySelectorAll<HTMLElement>('.company-process-card').forEach((card) => {
          gsap.fromTo(
            card,
            {
              transformPerspective: 1200,
              y: mobile ? 24 : 38,
              rotateX: mobile ? 5 : tablet ? 7 : 10,
              scale: mobile ? 0.97 : 0.94,
              opacity: 0.45,
            },
            {
              transformPerspective: 1200,
              y: 0,
              rotateX: 0,
              scale: 1,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                end: mobile ? 'top 62%' : 'top 56%',
                scrub: 0.7,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        // 4. Sector Cards — Staggered 3D Perspective Rise
        gsap.from(root.querySelectorAll('.company-sector-card'), {
          y: mobile ? 28 : 42,
          rotateX: mobile ? 5 : 9,
          transformPerspective: 1200,
          opacity: 0,
          duration: mobile ? 0.75 : 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: root.querySelector('.company-sectors-grid'),
            start: 'top 84%',
            once: true,
          },
        });

        // 5. Core Pillars & CTA Band — Scrubbed Clip-Path & Scale Reveal
        if (pillarsBandRef.current) {
          gsap.fromTo(
            pillarsBandRef.current,
            {
              clipPath: mobile ? 'inset(8% 3% 8% 3%)' : 'inset(12% 5% 12% 5%)',
              transformPerspective: 1200,
              rotateX: mobile ? 3 : 6,
              scale: mobile ? 0.97 : 0.95,
            },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              transformPerspective: 1200,
              rotateX: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: pillarsBandRef.current,
                start: 'top 92%',
                end: mobile ? 'center 68%' : 'center 58%',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      },
      containerRef
    );

    return () => mm.revert();
  }, []);

  return (
    <div ref={containerRef}>
      {/* Editorial Story & Headquarters Visual Showcase (Deep Black #080808 + Yellow/Orange) */}
      <section className="company-who-section relative py-16 sm:py-24 lg:py-32 bg-[#080808] text-white border-t border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 left-[-8%] w-[260px] md:w-[440px] h-[260px] md:h-[440px] rounded-full blur-[95px] md:blur-[140px] opacity-18 z-0"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 107, 0, 0.45) 0%, rgba(255, 214, 0, 0.2) 48%, transparent 72%)',
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <div className="company-story-reveal space-y-3">
                <div className="inline-flex items-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#FFD600]">
                  <span>WHO WE ARE</span>
                </div>
                <h2 className="text-fluid-section font-normal text-white">
                  A partner built on{' '}
                  <span className="bg-gradient-to-r from-[#FFD600] to-[#FF6B00] bg-clip-text text-transparent">
                    innovation &amp; trust.
                  </span>
                </h2>
              </div>

              <p className="company-story-reveal text-[14.5px] sm:text-base text-white/85 leading-relaxed font-light">
                {COMPANY_INFO.shortAbout}
              </p>

              <p className="company-story-reveal text-sm sm:text-[15px] text-[#A5A5A5] leading-relaxed font-light">
                {COMPANY_INFO.technologyParagraph}
              </p>

              <p className="company-story-reveal text-sm sm:text-[15px] text-[#A5A5A5] leading-relaxed font-light">
                {COMPANY_INFO.mineralsParagraph}
              </p>

              <p className="company-story-reveal text-sm sm:text-[15px] text-white/85 leading-relaxed font-light p-5 sm:p-6 bg-[#151515] border border-white/10 border-l-2 border-l-[#FFD600]">
                {COMPANY_INFO.partnershipParagraph}
              </p>
            </div>

            <div className="lg:col-span-6 space-y-5 lg:sticky lg:top-28">
              <div
                ref={hqFrameRef}
                className="relative overflow-hidden border border-white/12 bg-[#151515] shadow-[0_28px_80px_-24px_rgba(0,0,0,0.92)] will-change-transform"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    ref={hqImgRef}
                    src="/images/aidesk-headquarters.jpg"
                    alt="AI Desk Private Limited Corporate Reception — Athurugiriya"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center will-change-transform"
                  />
                </div>
                <div className="px-4 sm:px-5 py-3.5 bg-[#080808]/92 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFD600]">
                    HEAD OFFICE
                  </span>
                  <span className="text-xs text-[#A5A5A5]">
                    {COMPANY_INFO.contact.addressLine1} · {COMPANY_INFO.contact.addressLine2}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Tilt3DCard maxTilt={3.5} className="h-full">
                  <div className="h-full p-5 sm:p-6 bg-[#151515] border border-white/10 hover:border-[#FFD600]/45 transition-colors">
                    <div className="w-10 h-10 bg-white/[0.05] border border-white/12 text-[#FFD600] flex items-center justify-center mb-4">
                      <Compass className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-medium text-white mb-2">
                      Our Mission
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A5A5A5] leading-relaxed font-light">
                      Deliver economical, ecological, and luxurious finishing and mineral
                      solutions tailored to every client requirement.
                    </p>
                  </div>
                </Tilt3DCard>

                <Tilt3DCard maxTilt={3.5} className="h-full">
                  <div
                    className="h-full p-5 sm:p-6 border border-white/10 hover:border-[#FF6B00]/50 transition-colors"
                    style={{
                      background:
                        'radial-gradient(120% 100% at 90% 10%, rgba(255, 107, 0, 0.16) 0%, #151515 65%)',
                    }}
                  >
                    <div className="w-10 h-10 bg-[#FF6B00]/12 border border-[#FF6B00]/35 text-[#FF6B00] flex items-center justify-center mb-4">
                      <Leaf className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-medium text-white mb-2">
                      Ecological Pledge
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A5A5A5] leading-relaxed font-light">
                      Minimize environmental impact throughout mining, milling, and
                      coating formulation while upholding top industry standards.
                    </p>
                  </div>
                </Tilt3DCard>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Stage Process Rail on Charcoal Obsidian (#0D0D0D) */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#0D0D0D] text-white border-t border-white/10 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
          <div className="max-w-2xl space-y-3 mb-10 sm:mb-14">
            <div className="inline-flex items-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#FFD600]">
              <span>FROM EARTH TO ARCHITECTURE</span>
            </div>
            <h2 className="text-fluid-section font-normal text-white">
              Disciplined quality across{' '}
              <span className="text-[#FFD600]">every stage.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = item.icon;
              const isYellow = idx % 2 === 0;
              const accentHex = isYellow ? '#FFD600' : '#FF6B00';
              return (
                <div key={item.step} className="company-process-card h-full will-change-transform">
                  <Tilt3DCard maxTilt={4} className="h-full">
                    <div className="relative h-full p-6 sm:p-7 bg-[#151515] border border-white/10 hover:border-[#FFD600]/55 transition-colors flex flex-col justify-between overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                        style={{
                          background: `linear-gradient(90deg, ${accentHex}, transparent 75%)`,
                        }}
                      />
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <div
                            className="w-11 h-11 flex items-center justify-center"
                            style={{
                              backgroundColor: isYellow
                                ? 'rgba(255, 214, 0, 0.12)'
                                : 'rgba(255, 107, 0, 0.12)',
                              border: `1px solid ${
                                isYellow
                                  ? 'rgba(255, 214, 0, 0.35)'
                                  : 'rgba(255, 107, 0, 0.35)'
                              }`,
                              color: accentHex,
                            }}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <span
                            className="font-mono text-[11px] tracking-[0.18em]"
                            style={{ color: accentHex }}
                          >
                            STEP {item.step}
                          </span>
                        </div>
                        <h3 className="text-lg font-medium text-white mb-2.5">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#A5A5A5] leading-relaxed font-light">
                          {item.description}
                        </p>
                      </div>
                      <div className="mt-7 h-[2px] w-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#FFD600] to-[#FF6B00]"
                          style={{ width: `${(idx + 1) * 25}%` }}
                        />
                      </div>
                    </div>
                  </Tilt3DCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries & Core Pillars on Deep Black (#080808) */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#080808] text-white border-t border-white/10 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 space-y-16 sm:space-y-20">
          <div>
            <div className="max-w-2xl space-y-3 mb-10 sm:mb-12">
              <div className="inline-flex items-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#FFD600]">
                <span>SECTORS WE EMPOWER</span>
              </div>
              <h2 className="text-fluid-section font-normal text-white">
                Tailored solutions across{' '}
                <span className="bg-gradient-to-r from-[#FFD600] to-[#FF6B00] bg-clip-text text-transparent">
                  three core industries.
                </span>
              </h2>
            </div>

            <div className="company-sectors-grid grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
              {INDUSTRIES_SERVED.map((sector, idx) => (
                <div
                  key={sector.id}
                  className="company-sector-card h-full will-change-transform"
                >
                  <Tilt3DCard maxTilt={3.5} className="h-full">
                    <div className="h-full p-6 sm:p-8 bg-[#151515] border border-white/10 hover:border-[#FFD600]/55 transition-colors flex flex-col justify-between">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF6B00] mb-2.5">
                          {sector.subtitle}
                        </p>
                        <h3 className="text-xl sm:text-2xl font-normal text-white mb-3 tracking-tight">
                          {sector.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#A5A5A5] leading-relaxed font-light mb-6">
                          {sector.description}
                        </p>
                      </div>
                      <ul className="space-y-2.5 pt-5 border-t border-white/10">
                        {sector.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-center gap-2.5 text-xs sm:text-sm text-white/85 font-light"
                          >
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 ${
                                idx % 2 === 0 ? 'text-[#FFD600]' : 'text-[#FF6B00]'
                              }`}
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Tilt3DCard>
                </div>
              ))}
            </div>
          </div>

          {/* Core Pillars & Partnership CTA Band */}
          <div
            ref={pillarsBandRef}
            className="relative p-6 sm:p-12 lg:p-14 bg-[#151515] border border-white/12 overflow-hidden will-change-transform"
            style={{
              background:
                'radial-gradient(65% 110% at 96% 8%, rgba(255, 107, 0, 0.14) 0%, rgba(21, 21, 21, 0.96) 62%, #151515 100%)',
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
              style={{
                background: 'linear-gradient(90deg, #FFD600, #FF6B00 60%, transparent)',
              }}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {CORE_PILLARS.map((pillar) => (
                <div key={pillar.number} className="space-y-2.5">
                  <span className="font-mono text-xs text-[#FFD600] tracking-[0.16em]">
                    {pillar.number}
                  </span>
                  <h3 className="text-base font-medium text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A5A5A5] leading-relaxed font-light">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 sm:mt-10 pt-7 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
              <p className="text-xs sm:text-base text-white/85 font-light">
                Interested in distributing Maxeco products or sourcing bulk minerals?
              </p>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <Link
                  href="/contact"
                  className="min-h-[40px] sm:min-h-[46px] inline-flex items-center justify-center gap-2.5 sm:gap-3 px-4 py-2 sm:px-6 sm:py-3 bg-[#FFD600] hover:bg-[#FF6B00] active:scale-[0.98] text-[#080808] hover:text-white text-xs sm:text-sm font-semibold transition-all duration-250 glow-yellow-btn group"
                >
                  <span>Partner With Maxeco</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/products"
                  className="min-h-[40px] sm:min-h-[46px] inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-3 bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 text-white text-xs sm:text-sm font-medium transition-colors"
                >
                  <span>View Products</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFD600]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
