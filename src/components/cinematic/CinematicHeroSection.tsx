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
    const ctx = gsap.context(() => {
      // 3D Monumental Entrance Animation
      if (!prefersReduced) {
        gsap.from('.hero-3d-line', {
          yPercent: 110,
          rotateX: -32,
          opacity: 0,
          transformOrigin: '50% 100%',
          duration: 1.05,
          stagger: 0.11,
          ease: 'power4.out',
          clearProps: 'transform',
        });

        gsap.from('.hero-meta-fade', {
          y: 26,
          opacity: 0,
          duration: 0.85,
          delay: 0.35,
          stagger: 0.08,
          ease: 'power3.out',
        });

        // Scroll-Controlled Camera Zoom into Architectural Scene + Foreground Lift + Curtain Shift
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
              yPercent: -28,
              rotateX: 8,
              opacity: 0,
              ease: 'none',
            },
            0
          )
          .fromTo(
            maskCurtainRef.current,
            {
              clipPath: 'inset(100% 0% 0% 0%)',
            },
            {
              clipPath: 'inset(52% 0% 0% 0%)',
              ease: 'none',
            },
            0.25
          );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Cinematic Architectural Construction Hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#080808] text-white perspective-stage"
    >
      {/* LAYER 0: Full-Screen Architectural Video with Scroll-Driven Camera Zoom */}
      <div
        ref={videoWrapRef}
        className="absolute inset-0 z-0 will-change-transform origin-center"
      >
        {/* High-contrast poster fallback while video buffers */}
        <img
          src="/images/hero-site-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center brightness-[0.58]"
        />

        <video
          ref={videoRef}
          src="/videos/luxury-villa-architecture.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          controls={false}
          disablePictureInPicture
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          className={`relative z-10 w-full h-full object-cover object-center pointer-events-none select-none transition-opacity duration-700 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Cinematic Lighting & Electric Yellow / Construction Orange Ambient Glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-b from-[#080808]/80 via-[#080808]/32 to-[#080808]/94"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-r from-[#080808]/78 via-transparent to-[#080808]/50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[10%] w-[520px] h-[520px] rounded-full blur-[140px] opacity-28 z-20"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 214, 0, 0.42) 0%, rgba(255, 107, 0, 0.28) 45%, transparent 72%)',
          }}
        />
      </div>

      {/* LAYER 1: Foreground 3D Perspective Monumental Editorial Stage */}
      <div
        ref={contentRef}
        className="relative z-20 flex-1 w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 pt-32 sm:pt-36 pb-10 sm:pb-14 flex flex-col justify-between will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Top Swiss Technical Bar */}
        <div className="hero-meta-fade flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="inline-flex items-center gap-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#FFD600]">
            <span className="w-2 h-2 rounded-full bg-[#FF6B00] shadow-[0_0_12px_#FF6B00]" />
            <span>ARCHITECTURAL CONSTRUCTION &amp; SURFACE ENGINEERING</span>
          </div>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.2em] text-[#A5A5A5]">
            SRI LANKA · EST. PRECISION
          </span>
        </div>

        {/* Center Monumental 3D Headline */}
        <div className="my-auto py-10 sm:py-14 space-y-6 sm:space-y-8">
          <h1 className="font-monument uppercase tracking-[-0.035em] leading-[0.92] text-[12.5vw] sm:text-[10vw] lg:text-[8.2vw] xl:text-[124px] text-white">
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

          <div className="hero-meta-fade grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-2">
            <p className="lg:col-span-6 text-sm sm:text-base lg:text-[17px] text-[#A5A5A5] leading-relaxed max-w-xl font-light">
              From structural concrete engineering to precision large-format tile systems,
              skim coats, and luxury residential builds—executed with disciplined craft.
            </p>

            <div className="lg:col-span-6 flex flex-wrap items-center lg:justify-end gap-3.5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#FFD600] hover:bg-[#FF6B00] text-[#080808] hover:text-white text-sm font-semibold tracking-tight transition-all duration-300 glow-yellow-btn group"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/products"
                className="inline-flex items-center gap-3 px-6 py-3.5 bg-white/[0.06] hover:bg-white/[0.14] backdrop-blur-md border border-white/15 text-white text-sm font-medium transition-colors"
              >
                <span>Explore Materials</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="hero-meta-fade flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#A5A5A5]">
            <span className="w-8 h-px bg-[#FFD600]" />
            <span>Scroll to shift through our build story</span>
          </div>
          <a
            href="#about-cinema"
            aria-label="Scroll to About section"
            className="w-10 h-10 border border-white/20 hover:border-[#FFD600] bg-[#080808]/60 backdrop-blur-md text-white hover:text-[#FFD600] flex items-center justify-center transition-colors shrink-0"
          >
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>

      {/* Scroll-Driven Mask Transition Curtain Bridging Seamlessly Into Section B */}
      <div
        ref={maskCurtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-25 bg-gradient-to-t from-[#080808] via-[#080808]/85 to-transparent"
        style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      />

      {/* Bottom Live Capability & Material Ticker */}
      <div className="relative z-30 border-t border-white/10 bg-[#080808]/92 backdrop-blur-md py-3.5 overflow-hidden">
        <div className="animate-marquee items-center gap-8 text-[11px] font-mono uppercase tracking-[0.2em] text-[#A5A5A5]">
          {[...marqueeItems, ...marqueeItems].map((name, i) => (
            <span key={`${name}-${i}`} className="inline-flex items-center gap-8 shrink-0">
              <span className="hover:text-[#FFD600] transition-colors">{name}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
