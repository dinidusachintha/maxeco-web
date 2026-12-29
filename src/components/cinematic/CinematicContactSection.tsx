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
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Smooth architectural background zoom on scroll
      gsap.fromTo(
        bgImgRef.current,
        { scale: 1.15 },
        {
          scale: 1.0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Smooth upward editorial heading reveal
      gsap.from(section.querySelectorAll('.contact-reveal'), {
        y: 38,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact-cinema"
      ref={sectionRef}
      aria-label="Start Your Architectural Project"
      className="relative z-30 min-h-[86svh] flex items-center overflow-hidden bg-[#080808] text-white border-t border-white/10"
    >
      {/* Full-Screen Architectural Background with Scroll Zoom */}
      <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
        <img
          ref={bgImgRef}
          src="/images/aidesk-headquarters.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center brightness-[0.34] contrast-[1.1] will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-[#080808]/62 to-[#080808]" />
      </div>

      {/* Glowing Construction Orange & Electric Yellow Atmospheric Light Beams */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full blur-[150px] opacity-30 z-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255, 214, 0, 0.45) 0%, rgba(255, 107, 0, 0.35) 45%, transparent 74%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[8%] w-[460px] h-[320px] rounded-full blur-[130px] opacity-25 z-0"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 107, 0, 0.5) 0%, transparent 72%)',
        }}
      />

      {/* Main Content */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 lg:px-14 py-20 sm:py-28 lg:py-32"
      >
        <div className="max-w-4xl space-y-7">
          <div className="contact-reveal inline-flex items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#FFD600]">
            <span>/// 06</span>
            <span className="w-8 h-px bg-[#FF6B00]" />
            <span>START A CONVERSATION</span>
          </div>

          <h2 className="contact-reveal font-monument uppercase tracking-[-0.03em] leading-[0.95] text-[10.5vw] sm:text-6xl lg:text-[84px] text-white">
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

          <div className="contact-reveal flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#FFD600] hover:bg-[#FF6B00] text-[#080808] hover:text-white text-sm font-semibold tracking-tight transition-all duration-300 glow-yellow-btn group"
            >
              <span>Schedule a Consultation</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/brochures"
              className="inline-flex items-center gap-2.5 px-6 py-4 bg-white/[0.06] hover:bg-white/[0.14] backdrop-blur-md border border-white/15 text-white text-sm font-medium transition-colors group"
            >
              <span>Technical Brochures</span>
              <ArrowRight className="w-4 h-4 text-[#FFD600] transition-transform duration-250 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Direct Architectural Concierge Contact Strip */}
        <div className="contact-reveal mt-16 sm:mt-20 pt-8 border-t border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 bg-white/[0.05] border border-white/12 text-[#FFD600] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A5A5]">
                Head Office &amp; Plant
              </span>
              <p className="text-sm text-white mt-1">
                {COMPANY_INFO.contact.addressLine1}, {COMPANY_INFO.contact.addressLine2}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 bg-white/[0.05] border border-white/12 text-[#FF6B00] flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A5A5]">
                Sales Hotline
              </span>
              <a
                href={`tel:${COMPANY_INFO.contact.phone.replace(/\s+/g, '')}`}
                className="block text-sm text-white hover:text-[#FFD600] transition-colors mt-1"
              >
                {COMPANY_INFO.contact.phone}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 bg-white/[0.05] border border-white/12 text-[#FFD600] flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A5A5]">
                Direct Email
              </span>
              <a
                href={`mailto:${COMPANY_INFO.contact.email}`}
                className="block text-sm text-white hover:text-[#FFD600] transition-colors mt-1"
              >
                {COMPANY_INFO.contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
