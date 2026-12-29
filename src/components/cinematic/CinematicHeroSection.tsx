'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PRODUCTS } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

export const CinematicHeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const maskCurtainRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [skipVideo, setSkipVideo] = useState(false);

  const marqueeItems =
    PRODUCTS.length > 0
      ? PRODUCTS.map((p) => p.name)
      : [
          'Architectural Construction',
          'Structural Engineering',
          'Precision Tile Systems',
          'Luxury Surface Finishing',
          'Industrial Minerals',
        ];

  useEffect(() => {
    // Respect mobile data-saver / reduced-motion preferences cleanly
    const navConn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lowBandwidth =
      Boolean(navConn?.saveData) ||
      navConn?.effectiveType === '2g' ||
      navConn?.effectiveType === 'slow-2g';

    if (prefersReduced || lowBandwidth) {
      setSkipVideo(true);
      return;
    }

    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      const p = video.play();
      if (p !== undefined) {
        p.catch(() => {});
      }
      if (video.readyState >= 2) {
        setVideoReady(true);
      }
    }
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Entrance animation (crisp 3D on desktop, lightweight upward fade on mobile)
      mm.add('(min-width: 768px)', () => {
        gsap.from('.hero-3d-line', {
          yPercent: 110,
          rotateX: -30,
          opacity: 0,
          transformOrigin: '50% 100%',
          duration: 1.0,
          stagger: 0.11,
          ease: 'power4.out',
          clearProps: 'transform',
        });
      });

      mm.add('(max-width: 767px)', () => {
        gsap.from('.hero-3d-line', {
          y: 28,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      });

      gsap.from('.hero-meta-fade', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        delay: 0.28,
        stagger: 0.07,
        ease: 'power3.out',
      });

      // Desktop (1024px+): Full cinematic camera zoom + 3D perspective lift + shutter mask
      mm.add('(min-width: 1024px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          videoWrapRef.current,
          {
            scale: 1.22,
            yPercent: 8,
            filter: 'brightness(0.55)',
            ease: 'none',
          },
          0
        )
          .to(
            contentRef.current,
            {
              yPercent: -26,
              rotateX: 8,
              opacity: 0,
              ease: 'none',
            },
            0
          )
          .fromTo(
            maskCurtainRef.current,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(52% 0% 0% 0%)', ease: 'none' },
            0.25
          );
      });

      // Mobile & Tablet (<1024px): Lightweight GPU-friendly zoom + clean opacity shift (zero jank)
      mm.add('(max-width: 1023px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        tl.to(
          videoWrapRef.current,
          {
            scale: 1.07,
            ease: 'none',
          },
          0
        ).to(
          contentRef.current,
          {
            yPercent: -12,
            opacity: 0.15,
            ease: 'none',
          },
          0
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Cinematic Architectural Construction Hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#080808] text-white perspective-stage"
    >
      {/* LAYER 0: Full-Screen Architectural Video with Mobile Poster Fallback */}
      <div
        ref={videoWrapRef}
        className="absolute inset-0 z-0 will-change-transform origin-center"
      >
        <img
          src="/images/hero-site-bg.jpg"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center brightness-[0.58]"
        />

        {!skipVideo && (
          <video
            ref={videoRef}
            src="/videos/luxury-villa-architecture.mp4"
            poster="/images/hero-site-bg.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            controls={false}
            disablePictureInPicture
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            className={`relative z-10 w-full h-full object-cover object-center pointer-events-none select-none transition-opacity duration-700 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* High-Contrast Mobile & Desktop Readability Gradients */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-b from-[#080808]/84 via-[#080808]/38 to-[#080808]/95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-r from-[#080808]/80 via-[#080808]/20 to-[#080808]/50"
        />
        {/* Desktop-only large atmospheric glow (skipped on small mobile for 60fps GPU efficiency) */}
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute -top-24 right-[10%] w-[520px] h-[520px] rounded-full blur-[140px] opacity-28 z-20"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 214, 0, 0.42) 0%, rgba(255, 107, 0, 0.28) 45%, transparent 72%)',
          }}
        />
      </div>

      {/* LAYER 1: Foreground Monumental Editorial Stage */}
      <div
        ref={contentRef}
        className="relative z-20 flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 pt-24 sm:pt-32 lg:pt-36 pb-6 sm:pb-12 flex flex-col justify-between will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Top Swiss Technical Bar */}
        <div className="hero-meta-fade flex items-center justify-between gap-3 border-b border-white/10 pb-3.5 sm:pb-4">
          <div className="inline-flex items-center gap-2 font-mono text-[9.5px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[#FFD600] min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#FF6B00] shadow-[0_0_10px_#FF6B00] shrink-0" />
            <span className="truncate">ARCHITECTURAL CONSTRUCTION &amp; SURFACES</span>
          </div>
          <span className="hidden md:inline font-mono text-[11px] uppercase tracking-[0.2em] text-[#A5A5A5] shrink-0">
            SRI LANKA · EST. PRECISION
          </span>
        </div>

        {/* Center Fluid Clamp Monumental Headline (Zero Overflow on 320px+) */}
        <div className="my-auto py-8 sm:py-12 space-y-5 sm:space-y-8">
          <h1 className="font-monument uppercase text-fluid-hero text-white break-words">
            <span className="block overflow-hidden">
              <span className="hero-3d-line block">CRAFTING</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-3d-line block bg-gradient-to-r from-[#FFD600] via-[#FF9E00] to-[#FF6B00] bg-clip-text text-transparent">
                ARCHITECTURAL
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-3d-line block">LANDMARKS.</span>
            </span>
          </h1>

          <div className="hero-meta-fade grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-end pt-1">
            <p className="lg:col-span-6 text-[13.5px] sm:text-base lg:text-[17px] text-[#C2C2C2] sm:text-[#A5A5A5] leading-relaxed max-w-xl font-light">
              From structural concrete engineering to precision large-format tile systems,
              skim coats, and luxury residential builds—executed with disciplined craft.
            </p>

            {/* Mobile-First Touch-Friendly Stacked / Row CTAs (min 48px height) */}
            <div className="lg:col-span-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center lg:justify-end gap-3">
              <Link
                href="/contact"
                className="min-h-[48px] inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-[#FFD600] hover:bg-[#FF6B00] active:scale-[0.98] text-[#080808] hover:text-white text-sm font-semibold tracking-tight transition-all duration-250 glow-yellow-btn group"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/products"
                className="min-h-[48px] inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-white/[0.08] hover:bg-white/[0.15] active:scale-[0.98] backdrop-blur-md border border-white/18 text-white text-sm font-medium transition-colors"
              >
                <span>Explore Materials</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator (44x44px Touch Target) */}
        <div className="hero-meta-fade flex items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2.5 sm:gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#A5A5A5]">
            <span className="w-6 sm:w-8 h-px bg-[#FFD600] shrink-0" />
            <span>Scroll to explore</span>
          </div>
          <a
            href="#about-cinema"
            aria-label="Scroll to About section"
            className="w-11 h-11 min-w-[44px] min-h-[44px] border border-white/20 hover:border-[#FFD600] active:scale-95 bg-[#080808]/65 backdrop-blur-md text-white hover:text-[#FFD600] flex items-center justify-center transition-colors shrink-0"
          >
            <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Scroll-Driven Mask Curtain (Desktop Seamless Transition into Section B) */}
      <div
        ref={maskCurtainRef}
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute inset-0 z-25 bg-gradient-to-t from-[#080808] via-[#080808]/85 to-transparent"
        style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      />

      {/* Bottom Live Capability Ticker */}
      <div className="relative z-30 border-t border-white/10 bg-[#080808]/94 py-3 sm:py-3.5 overflow-hidden">
        <div className="animate-marquee items-center gap-6 sm:gap-8 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#A5A5A5]">
          {[...marqueeItems, ...marqueeItems].map((name, i) => (
            <span key={`${name}-${i}`} className="inline-flex items-center gap-6 sm:gap-8 shrink-0">
              <span className="hover:text-[#FFD600] transition-colors">{name}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
