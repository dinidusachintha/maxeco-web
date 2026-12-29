'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { AnimatedCounter } from '@/components/MotionPrimitives';
import { COMPANY_INFO, KEY_METRICS } from '@/data/company';

gsap.registerPlugin(ScrollTrigger);

export const AboutParallaxSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const maskFrameRef = useRef<HTMLDivElement>(null);
  const maskImgRef = useRef<HTMLImageElement>(null);
  const leftTextRef = useRef<HTMLDivElement>(null);
  const rightTextRef = useRef<HTMLDivElement>(null);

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

        // Unified multi-speed background parallax across all screen sizes
        const bgShift = mobile ? 5 : tablet ? 8 : 11;
        gsap.fromTo(
          bgParallaxRef.current,
          { yPercent: -bgShift },
          {
            yPercent: bgShift,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          }
        );

        // Unified Expanding Clip-Path Image Mask + 3D Perspective Rotation
        gsap.fromTo(
          maskFrameRef.current,
          {
            clipPath: mobile ? 'inset(10% 6% 10% 6%)' : 'inset(14% 10% 14% 10%)',
            rotateY: mobile ? -3.5 : tablet ? -6 : -8,
            rotateX: mobile ? 2.5 : tablet ? 4 : 5,
            scale: mobile ? 0.96 : 0.93,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: maskFrameRef.current,
              start: 'top 90%',
              end: mobile ? 'center 62%' : 'center center',
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          }
        );

        // Unified Inner Image Parallax Zoom
        gsap.fromTo(
          maskImgRef.current,
          { scale: mobile ? 1.12 : 1.18, yPercent: mobile ? -4 : -6 },
          {
            scale: 1.01,
            yPercent: mobile ? 4 : 6,
            ease: 'none',
            scrollTrigger: {
              trigger: maskFrameRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          }
        );

        // Unified Opposing Left & Right Split Text Reveal
        const xOffset = mobile ? 24 : tablet ? 34 : 44;
        gsap.from(leftTextRef.current, {
          x: -xOffset,
          opacity: 0,
          duration: mobile ? 0.78 : 0.95,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: leftTextRef.current,
            start: 'top 84%',
            once: true,
          },
        });

        gsap.from(rightTextRef.current, {
          x: xOffset,
          opacity: 0,
          duration: mobile ? 0.78 : 0.95,
          delay: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: rightTextRef.current,
            start: 'top 84%',
            once: true,
          },
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="about-cinema"
      ref={sectionRef}
      aria-label="About Our Architectural Craft"
      className="relative z-10 bg-[#080808] text-white overflow-hidden border-t border-white/10"
    >
      {/* Multi-Speed Dark Architectural Background Texture */}
      <div
        ref={bgParallaxRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-16 inset-x-0 z-0 opacity-[0.12] will-change-transform"
      >
        <img
          src="/images/hero-site-bg.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center grayscale-[0.4]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-[#080808]/68 to-[#080808]" />
      </div>

      {/* Subtle Warm Radial Atmospheric Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-[-8%] w-[280px] md:w-[460px] h-[280px] md:h-[460px] rounded-full blur-[90px] md:blur-[130px] opacity-18 z-0"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 107, 0, 0.5) 0%, rgba(255, 214, 0, 0.2) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 py-16 sm:py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* LEFT: Editorial Statement */}
          <div ref={leftTextRef} className="lg:col-span-6 space-y-6 sm:space-y-8">
            <div className="inline-flex items-center gap-2.5 sm:gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#FFD600]">
              <span>/// 01</span>
              <span className="w-6 sm:w-8 h-px bg-[#FF6B00]" />
              <span>ARCHITECTURAL PRECISION</span>
            </div>

            <h2 className="text-fluid-section font-normal text-white">
              <span className="block">Precision-engineered</span>
              <span className="block bg-gradient-to-r from-[#FFD600] to-[#FF6B00] bg-clip-text text-transparent">
                tiling &amp; construction
              </span>
              <span className="block">built to endure.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#A5A5A5] leading-relaxed max-w-xl font-light">
              {COMPANY_INFO.shortAbout} Every structure and architectural surface is
              executed with laboratory-verified dry-mix systems, disciplined site
              engineering, and timeless spatial clarity.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/company"
                className="min-h-[40px] sm:min-h-[48px] inline-flex items-center justify-between gap-4 sm:gap-7 px-4 py-2 sm:px-5 sm:py-3.5 bg-[#151515] hover:bg-[#1E1E1E] active:scale-[0.98] border border-white/12 hover:border-[#FFD600]/60 text-white text-xs sm:text-sm font-medium transition-all duration-250 group"
              >
                <span>About Our Company</span>
                <span className="w-6 h-6 sm:w-7 sm:h-7 border border-[#FFD600]/80 group-hover:bg-[#FFD600] text-[#FFD600] group-hover:text-[#080808] flex items-center justify-center transition-colors shrink-0">
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-250 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </div>
          </div>

          {/* RIGHT: Expanding Clip-Path Masked Image with 3D Perspective Rotation */}
          <div ref={rightTextRef} className="lg:col-span-6 perspective-stage">
            <div
              ref={maskFrameRef}
              className="relative overflow-hidden border border-white/12 bg-[#151515] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.9)] will-change-transform"
            >
              <div className="aspect-[4/3.6] sm:aspect-[16/11] lg:aspect-[16/12] overflow-hidden">
                <img
                  ref={maskImgRef}
                  src="/images/tile-fitting-editorial.jpg"
                  alt="Master craftsman laying large-format marble porcelain slab over combed tile adhesive ridges"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center will-change-transform"
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080808]/92 via-[#080808]/35 to-transparent"
              />
              <div className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-6 sm:bottom-5 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[9.5px] sm:text-[11px] uppercase tracking-[0.18em] text-[#FFD600]">
                  /// ZERO-LIPPAGE APPLICATION
                </span>
                <span className="font-mono text-[9.5px] sm:text-[11px] uppercase tracking-[0.14em] text-white/75">
                  HIGHBOND &amp; TILEFIX
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Architectural Metric Strip */}
        <div className="mt-12 sm:mt-16 lg:mt-20 border border-white/10 grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/10 bg-[#111111]/80">
          {KEY_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className="px-4 sm:px-8 py-6 sm:py-8 hover:bg-white/[0.03] transition-colors"
            >
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#FF6B00] block mb-1.5">
                0{idx + 1}
              </span>
              <div className="text-2xl sm:text-4xl font-light text-white tracking-tight">
                <AnimatedCounter target={metric.value} suffix={metric.suffix} />
              </div>
              <p className="mt-1 text-[11.5px] sm:text-sm text-[#A5A5A5] leading-snug">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
