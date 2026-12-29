'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';

gsap.registerPlugin(ScrollTrigger);

export const CinematicContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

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

        // Unified Scrubbed Architectural Background Zoom across All Screen Sizes
        gsap.fromTo(
          bgImgRef.current,
          { scale: mobile ? 1.09 : tablet ? 1.12 : 1.15 },
          {
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          }
        );

        // Unified Staggered Upward Cinematic Reveal
        gsap.from(section.querySelectorAll('.contact-reveal'), {
          y: mobile ? 26 : 38,
          opacity: 0,
          duration: mobile ? 0.72 : 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: contentRef.current,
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
      id="contact-cinema"
      ref={sectionRef}
      aria-label="Start Your Architectural Project"
      className="relative z-30 min-h-[80svh] sm:min-h-[86svh] flex items-center overflow-hidden bg-[#080808] text-white border-t border-white/10"
    >
      {/* Full-Screen Architectural Background with Unified Scroll Zoom */}
      <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
        <img
          ref={bgImgRef}
          src="/images/aidesk-headquarters.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center brightness-[0.32] contrast-[1.1] will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-[#080808]/66 to-[#080808]" />
      </div>

      {/* Unified Glowing Yellow & Orange Architectural Light Beams */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[340px] sm:w-[600px] lg:w-[780px] h-[240px] sm:h-[360px] lg:h-[420px] rounded-full blur-[95px] md:blur-[150px] opacity-28 z-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255, 214, 0, 0.45) 0%, rgba(255, 107, 0, 0.35) 45%, transparent 74%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[6%] w-[260px] md:w-[460px] h-[200px] md:h-[320px] rounded-full blur-[90px] md:blur-[130px] opacity-24 z-0"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 107, 0, 0.5) 0%, transparent 72%)',
        }}
      />

      {/* Main Content */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-14 py-16 sm:py-24 lg:py-32"
      >
        <div className="max-w-4xl space-y-6 sm:space-y-7">
          <div className="contact-reveal inline-flex items-center gap-2.5 sm:gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#FFD600]">
            <span>/// 06</span>
            <span className="w-6 sm:w-8 h-px bg-[#FF6B00]" />
            <span>START A CONVERSATION</span>
          </div>

          <h2 className="contact-reveal font-monument uppercase text-fluid-contact text-white break-words">
            LET&apos;S BUILD YOUR{' '}
            <span className="block bg-gradient-to-r from-[#FFD600] via-[#FF9E00] to-[#FF6B00] bg-clip-text text-transparent">
              NEXT LANDMARK.
            </span>
          </h2>

          <p className="contact-reveal text-sm sm:text-base lg:text-lg text-[#A5A5A5] leading-relaxed max-w-2xl font-light">
            Partner with {COMPANY_INFO.contact.addressLine1} &amp;{' '}
            {COMPANY_INFO.legalName} for architectural consultations, sample kits, bulk
            mineral pricing, and turnkey building material supply.
          </p>

          <div className="contact-reveal flex flex-row flex-wrap items-center gap-2.5 sm:gap-3.5 pt-1">
            <Link
              href="/contact"
              className="min-h-[40px] sm:min-h-[50px] inline-flex items-center justify-center gap-2 sm:gap-3 px-4 py-2.5 sm:px-8 sm:py-4 bg-[#FFD600] hover:bg-[#FF6B00] active:scale-[0.98] text-[#080808] hover:text-white text-xs sm:text-sm font-semibold tracking-tight transition-all duration-300 glow-yellow-btn group"
            >
              <span>Schedule a Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/brochures"
              className="min-h-[40px] sm:min-h-[50px] inline-flex items-center justify-center gap-2 sm:gap-2.5 px-4 py-2.5 sm:px-6 sm:py-4 bg-white/[0.06] hover:bg-white/[0.14] active:scale-[0.98] backdrop-blur-md border border-white/15 text-white text-xs sm:text-sm font-medium transition-colors group"
            >
              <span>Technical Brochures</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFD600] transition-transform duration-250 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Direct Architectural Concierge Contact Strip */}
        <div className="contact-reveal mt-12 sm:mt-16 lg:mt-20 pt-8 border-t border-white/12 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 min-w-[44px] min-h-[44px] bg-white/[0.05] border border-white/12 text-[#FFD600] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A5A5]">
                Head Office &amp; Plant
              </span>
              <p className="text-sm text-white mt-1 leading-snug">
                {COMPANY_INFO.contact.addressLine1}, {COMPANY_INFO.contact.addressLine2}
              </p>
            </div>
          </div>

          <a
            href={`tel:${COMPANY_INFO.contact.phone.replace(/\s+/g, '')}`}
            className="flex items-start gap-3.5 group active:opacity-80"
          >
            <div className="w-11 h-11 min-w-[44px] min-h-[44px] bg-white/[0.05] border border-white/12 group-hover:border-[#FF6B00] text-[#FF6B00] flex items-center justify-center shrink-0 transition-colors">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A5A5]">
                Sales Hotline
              </span>
              <span className="block text-sm text-white group-hover:text-[#FFD600] transition-colors mt-1">
                {COMPANY_INFO.contact.phone}
              </span>
            </div>
          </a>

          <a
            href={`mailto:${COMPANY_INFO.contact.email}`}
            className="flex items-start gap-3.5 group active:opacity-80 min-w-0"
          >
            <div className="w-11 h-11 min-w-[44px] min-h-[44px] bg-white/[0.05] border border-white/12 group-hover:border-[#FFD600] text-[#FFD600] flex items-center justify-center shrink-0 transition-colors">
              <Mail className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A5A5]">
                Direct Email
              </span>
              <span className="block text-sm text-white group-hover:text-[#FFD600] transition-colors mt-1 truncate">
                {COMPANY_INFO.contact.email}
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
