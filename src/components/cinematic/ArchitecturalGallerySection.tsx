'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface GalleryFrame {
  id: string;
  src: string;
  alt: string;
  spanClass: string;
  aspectClass: string;
  parallaxY: number;
}

const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: 'travertine-bath',
    src: '/images/prod-tilemortar.jpg',
    alt: 'Floor-to-ceiling large-format honed travertine porcelain wall and bath suite',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[4/3] sm:aspect-[16/11]',
    parallaxY: -22,
  },
  {
    id: 'spiral-titanium',
    src: '/images/prod-titanium.jpg',
    alt: 'Sculptural double-height spiral staircase in monolithic titanium cement',
    spanClass: 'md:col-span-5 md:mt-10',
    aspectClass: 'aspect-[4/3.4] md:aspect-[4/4.2]',
    parallaxY: 26,
  },
];

export const ArchitecturalGallerySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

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

        const cards = section.querySelectorAll<HTMLElement>('.gallery-frame');
        const depthScale = mobile ? 0.42 : tablet ? 0.68 : 1;
        const rotAngle = mobile ? 1.5 : tablet ? 2.2 : 3;
        const zoomStart = mobile ? 1.12 : tablet ? 1.15 : 1.18;

        cards.forEach((card, idx) => {
          if (mobile && idx > 0) return;
          const img = card.querySelector<HTMLImageElement>('.gallery-img');
          const depth = (GALLERY_FRAMES[idx]?.parallaxY ?? 0) * depthScale;

          // Unified Clip-Path Aperture Reveal across All Screens
          gsap.fromTo(
            card,
            {
              clipPath: mobile ? 'inset(10% 0% 10% 0%)' : 'inset(14% 0% 14% 0%)',
              opacity: 0.35,
            },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              duration: mobile ? 0.78 : 0.95,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                once: true,
              },
            }
          );

          // Unified Scroll-Triggered Zoom across All Screens
          if (img) {
            gsap.fromTo(
              img,
              { scale: zoomStart },
              {
                scale: 1.0,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.7,
                  invalidateOnRefresh: true,
                },
              }
            );
          }

          // Unified Responsive 3D Depth Parallax across All Screens
          gsap.fromTo(
            card,
            {
              transformPerspective: 1200,
              y: depth,
              rotateX: depth > 0 ? rotAngle : -rotAngle,
            },
            {
              transformPerspective: 1200,
              y: -depth,
              rotateX: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="architectural-gallery"
      ref={sectionRef}
      aria-label="Architectural Gallery"
      className="relative z-30 bg-[#0D0D0D] text-white border-t border-white/10 py-16 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
        {/* Clean Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-16 lg:mb-20">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 sm:gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#FFD600]">
              <span>///</span>
              <span className="w-6 sm:w-8 h-px bg-[#FF6B00]" />
              <span>ARCHITECTURAL GALLERY</span>
            </div>
            <h2 className="text-fluid-section font-normal text-white">
              Light, shadow &amp;{' '}
              <span className="text-[#FFD600]">material purity.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-[#A5A5A5] max-w-md leading-relaxed font-light">
            Unobstructed architectural compositions capturing the tactile permanence of
            stone, monolithic titanium cement, and mirror-smooth plasterwork.
          </p>
        </div>

        {/* Responsive Grid — 1 Featured Image on Mobile, 2 Asymmetrical Images on Tablet & Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 lg:gap-9 items-start perspective-stage">
          {GALLERY_FRAMES.map((frame, idx) => (
            <figure
              key={frame.id}
              className={`gallery-frame ${frame.spanClass} ${
                idx > 0 ? 'hidden md:block' : ''
              } relative overflow-hidden bg-[#151515] border border-white/10 will-change-transform`}
            >
              <div className={`${frame.aspectClass} w-full overflow-hidden`}>
                <img
                  src={frame.src}
                  alt={frame.alt}
                  loading="lazy"
                  decoding="async"
                  className="gallery-img w-full h-full object-cover object-center will-change-transform"
                />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
