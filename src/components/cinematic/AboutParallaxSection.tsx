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
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Slower multi-plane background parallax drift
      gsap.fromTo(
        bgParallaxRef.current,
        { yPercent: -10 },
        {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Expanding Image Mask + Subtle 3D Perspective Rotation connecting out of Hero
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.fromTo(
          maskFrameRef.current,
          {
            clipPath: 'inset(14% 10% 14% 10%)',
            rotateY: -8,
            rotateX: 5,
            scale: 0.94,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              end: 'center center',
              scrub: 0.8,
            },
          }
        );

        gsap.fromTo(
          maskImgRef.current,
          { scale: 1.18, yPercent: -6 },
          {
            scale: 1.02,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      mm.add('(max-width: 1023px)', () => {
        gsap.fromTo(
          maskFrameRef.current,
          { clipPath: 'inset(8% 4% 8% 4%)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: maskFrameRef.current,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      // Left & Right Split Text Reveal
      gsap.from(leftTextRef.current, {
        x: -44,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 74%',
          once: true,
        },
      });

      gsap.from(rightTextRef.current, {
        x: 44,
        opacity: 0,
        duration: 0.95,
        delay: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 74%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about-cinema"
      ref={sectionRef}
      aria-label="About Our Architectural Craft"
      className="relative z-10 min-h-[92svh] bg-[#080808] text-white overflow-hidden border-t border-white/10"
    >
      {/* Multi-Speed Dark Architectural Background Texture */}
      <div
        ref={bgParallaxRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-16 inset-x-0 z-0 opacity-[0.14] will-change-transform"
      >
        <img
          src="/images/hero-site-bg.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center grayscale-[0.4]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-[#080808]/65 to-[#080808]" />
      </div>

      {/* Subtle Warm Orange/Yellow Radial Depth Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-[-8%] w-[460px] h-[460px] rounded-full blur-[130px] opacity-20 z-0"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 107, 0, 0.5) 0%, rgba(255, 214, 0, 0.2) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 py-20 sm:py-28 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Editorial Statement Sliding From Left */}
          <div ref={leftTextRef} className="lg:col-span-6 space-y-8">
            <div className="inline-flex items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#FFD600]">
              <span>/// 01</span>
              <span className="w-8 h-px bg-[#FF6B00]" />
              <span>ARCHITECTURAL PRECISION</span>
            </div>

            <h2 className="text-[36px] sm:text-5xl xl:text-[60px] font-normal tracking-[-0.035em] leading-[1.05] text-white">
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

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/company"
                className="inline-flex items-center justify-between gap-7 px-5 py-3.5 bg-[#151515] hover:bg-[#1E1E1E] border border-white/12 hover:border-[#FFD600]/60 text-white text-sm font-medium transition-all duration-250 group"
              >
                <span>About Our Company</span>
                <span className="w-7 h-7 border border-[#FFD600]/80 group-hover:bg-[#FFD600] text-[#FFD600] group-hover:text-[#080808] flex items-center justify-center transition-colors">
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-250 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </div>
          </div>

          {/* RIGHT: Expanding Clip-Path Masked Image + 3D Perspective Rotation */}
          <div ref={rightTextRef} className="lg:col-span-6 perspective-stage">
            <div
              ref={maskFrameRef}
              className="relative overflow-hidden border border-white/12 bg-[#151515] shadow-[0_36px_90px_-24px_rgba(0,0,0,0.92)] will-change-transform"
            >
              <div className="aspect-[4/4.2] sm:aspect-[16/12] overflow-hidden">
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
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080808]/90 via-[#080808]/30 to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-5 flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#FFD600]">
                  /// ZERO-LIPPAGE APPLICATION
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/75">
                  HIGHBOND &amp; TILEFIX
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Metric Hairline Strip */}
        <div className="mt-16 sm:mt-20 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10 bg-[#111111]/60 backdrop-blur-sm">
          {KEY_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className="px-5 sm:px-8 py-7 sm:py-9 hover:bg-white/[0.03] transition-colors"
            >
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#FF6B00] block mb-2">
                0{idx + 1}
              </span>
              <div className="text-3xl sm:text-4xl font-light text-white tracking-tight">
                <AnimatedCounter target={metric.value} suffix={metric.suffix} />
              </div>
              <p className="mt-1.5 text-xs sm:text-sm text-[#A5A5A5] font-normal">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
