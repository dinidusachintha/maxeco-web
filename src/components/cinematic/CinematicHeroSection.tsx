'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { smoothScrollTo } from '@/components/SmoothScrollProvider';
import { PRODUCTS } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

export const CinematicHeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const scrollDimRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const maskCurtainRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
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
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setSkipVideo(true);
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    // Enforce attributes required by iOS Safari & mobile Chrome for inline muted autoplay
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', 'true');
    video.setAttribute('autoplay', '');

    const attemptPlay = () => {
      if (!video || !video.paused) return;
      video.muted = true;
      const promise = video.play();
      if (promise !== undefined) {
        promise.catch(() => {});
      }
    };

    attemptPlay();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        attemptPlay();
      }
    };

    // Fallback unlock if iOS Low Power Mode or strict mobile policy pauses initial autoplay
    const unlockOnGesture = () => {
      attemptPlay();
      if (!video.paused) {
        window.removeEventListener('touchstart', unlockOnGesture);
        window.removeEventListener('pointerdown', unlockOnGesture);
      }
    };

    video.addEventListener('loadedmetadata', attemptPlay);
    video.addEventListener('canplay', attemptPlay);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('touchstart', unlockOnGesture, { passive: true });
    window.addEventListener('pointerdown', unlockOnGesture, { passive: true });

    return () => {
      video.removeEventListener('loadedmetadata', attemptPlay);
      video.removeEventListener('canplay', attemptPlay);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('touchstart', unlockOnGesture);
      window.removeEventListener('pointerdown', unlockOnGesture);
    };
  }, []);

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

        // Unified 3D Perspective Entrance across Desktop, Tablet, and Mobile
        gsap.from('.hero-3d-line', {
          yPercent: 105,
          rotateX: mobile ? -16 : tablet ? -24 : -32,
          opacity: 0,
          transformOrigin: '50% 100%',
          duration: mobile ? 0.85 : 1.05,
          stagger: mobile ? 0.09 : 0.11,
          ease: 'power4.out',
          clearProps: 'transform',
        });

        gsap.from('.hero-meta-fade', {
          y: mobile ? 18 : 24,
          opacity: 0,
          duration: 0.78,
          delay: 0.3,
          stagger: 0.07,
          ease: 'power3.out',
        });

        // Unified Scroll-Controlled Camera Zoom + 3D Lift + Mask Curtain Shift
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          videoWrapRef.current,
          {
            scale: mobile ? 1.12 : tablet ? 1.18 : 1.24,
            yPercent: mobile ? 5 : 8,
            ease: 'none',
          },
          0
        )
          .to(
            scrollDimRef.current,
            {
              opacity: mobile ? 0.35 : 0.45,
              ease: 'none',
            },
            0
          )
          .to(
            contentRef.current,
            {
              yPercent: mobile ? -18 : tablet ? -22 : -26,
              rotateX: mobile ? 4 : tablet ? 6 : 8,
              opacity: 0,
              ease: 'none',
            },
            0
          )
          .fromTo(
            maskCurtainRef.current,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: mobile ? 'inset(62% 0% 0% 0%)' : 'inset(52% 0% 0% 0%)', ease: 'none' },
            0.22
          );
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Cinematic Architectural Construction Hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#080808] text-white perspective-stage"
    >
      {/* LAYER 0: Full-Screen Architectural Video with Unified Scroll Camera Zoom */}
      <div
        ref={videoWrapRef}
        className="absolute -inset-[2%] z-0 will-change-transform origin-center overflow-hidden"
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
            poster="/images/hero-site-bg.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            controls={false}
            disablePictureInPicture
            disableRemotePlayback
            className="hero-bg-video absolute inset-0 z-10 w-full h-full object-cover object-center pointer-events-none select-none"
          >
            <source src="/videos/luxury-villa-architecture.mp4" type="video/mp4" />
          </video>
        )}

        {/* Lightweight Cinematic Edge Scrims — Keeps Hero Video Crisp & Clearly Visible */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-b from-[#080808]/58 via-[#080808]/12 to-[#080808]/78"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-r from-[#080808]/52 via-transparent to-[#080808]/18"
        />
        <div
          ref={scrollDimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-[#080808] opacity-0 will-change-[opacity]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[6%] w-[260px] sm:w-[460px] lg:w-[540px] h-[260px] sm:h-[460px] lg:h-[540px] rounded-full blur-[95px] md:blur-[140px] opacity-18 z-20"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 214, 0, 0.36) 0%, rgba(255, 107, 0, 0.22) 45%, transparent 72%)',
          }}
        />
      </div>

      {/* LAYER 1: Foreground 3D Perspective Monumental Editorial Stage */}
      <div
        ref={contentRef}
        className="relative z-20 flex-1 w-full max-w-[1440px] min-w-0 mx-auto px-4 sm:px-8 lg:px-14 pt-20 sm:pt-32 lg:pt-36 pb-4 sm:pb-12 flex flex-col justify-between will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Top Swiss Technical Bar */}
        <div className="hero-meta-fade flex items-center justify-between gap-3 border-b border-white/15 pb-2.5 sm:pb-4">
          <div className="inline-flex items-center gap-2 font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.24em] text-[#FFD600] min-w-0 drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#FF6B00] shadow-[0_0_10px_#FF6B00] shrink-0" />
            <span className="truncate">ARCHITECTURAL CONSTRUCTION &amp; SURFACES</span>
          </div>
          <span className="hidden md:inline font-mono text-[11px] uppercase tracking-[0.2em] text-white/80 shrink-0 drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
            SRI LANKA · EST. PRECISION
          </span>
        </div>

        {/* Center Fluid Monumental Headline */}
        <div className="my-auto py-5 sm:py-12 space-y-4 sm:space-y-8">
          <h1 className="font-monument uppercase text-fluid-hero text-white break-words drop-shadow-[0_6px_26px_rgba(0,0,0,0.72)]">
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

          <div className="hero-meta-fade grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-end pt-0.5">
            <p className="lg:col-span-6 text-[12.5px] sm:text-base lg:text-[17px] text-white/88 sm:text-[#D0D0D0] leading-relaxed max-w-xl font-light drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              From structural concrete engineering to precision large-format tile systems,
              skim coats, and luxury residential builds—executed with disciplined craft.
            </p>

            <div className="lg:col-span-6 flex flex-row flex-wrap items-center lg:justify-end gap-2.5 sm:gap-3">
              <Link
                href="/contact"
                className="min-h-[38px] sm:min-h-[48px] inline-flex items-center justify-center gap-2 sm:gap-3 px-4 py-2 sm:px-7 sm:py-3.5 bg-[#FFD600] hover:bg-[#FF6B00] active:scale-[0.98] text-[#080808] hover:text-white text-xs sm:text-sm font-semibold tracking-tight transition-all duration-250 glow-yellow-btn group"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/products"
                className="min-h-[38px] sm:min-h-[48px] inline-flex items-center justify-center gap-2 sm:gap-3 px-4 py-2 sm:px-6 sm:py-3.5 bg-[#080808]/45 hover:bg-white/[0.16] active:scale-[0.98] backdrop-blur-md border border-white/25 text-white text-xs sm:text-sm font-medium transition-colors"
              >
                <span>Explore Materials</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="hero-meta-fade flex items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-2 sm:gap-3 font-mono text-[9.5px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.22em] text-white/80 drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
            <span className="w-5 sm:w-8 h-px bg-[#FFD600] shrink-0" />
            <span>Scroll to explore</span>
          </div>
          <a
            href="#about-cinema"
            onClick={(e) => {
              e.preventDefault();
              smoothScrollTo('#about-cinema');
            }}
            aria-label="Scroll to About section"
            className="w-9 h-9 sm:w-11 sm:h-11 border border-white/25 hover:border-[#FFD600] active:scale-95 bg-[#080808]/55 backdrop-blur-md text-white hover:text-[#FFD600] flex items-center justify-center transition-colors shrink-0"
          >
            <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </a>
        </div>
      </div>

      {/* Unified Scroll-Driven Mask Transition Curtain Bridging Into About (All Screens) */}
      <div
        ref={maskCurtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[25] bg-gradient-to-t from-[#080808] via-[#080808]/85 to-transparent"
        style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      />

      {/* Bottom Live Capability Ticker */}
      <div className="relative z-30 w-full max-w-full min-w-0 border-t border-white/10 bg-[#080808]/94 py-3 sm:py-3.5 overflow-hidden">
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
