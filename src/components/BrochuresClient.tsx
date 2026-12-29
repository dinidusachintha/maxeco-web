'use client';

import React, { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Download,
  Eye,
  FileText,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ARCHITECTURAL_EASE,
  PageTransition,
} from '@/components/MotionPrimitives';
import { Tilt3DCard } from '@/components/cinematic/Tilt3DCard';
import {
  BROCHURE_CATEGORIES,
  BROCHURES,
  BrochureCategory,
  BrochureItem,
} from '@/data/brochures';

gsap.registerPlugin(ScrollTrigger);

const BrochurePreviewModal = dynamic(
  () =>
    import('@/components/BrochurePreviewModal').then(
      (m) => m.BrochurePreviewModal
    ),
  { ssr: false }
);

export const BrochuresClient: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BrochureCategory>('All');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [previewBrochure, setPreviewBrochure] = useState<BrochureItem | null>(null);
  const handleCloseModal = useCallback(() => setPreviewBrochure(null), []);

  const heroSectionRef = useRef<HTMLElement>(null);
  const heroBgRef = useRef<HTMLImageElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const swatchBannerRef = useRef<HTMLDivElement>(null);
  const swatchBgRef = useRef<HTMLImageElement>(null);

  const filtered = useMemo(() => {
    const trimmed = deferredQuery.trim().toLowerCase();
    return BROCHURES.filter((item) => {
      const catOk =
        selectedCategory === 'All' || item.category === selectedCategory;
      const queryOk =
        !trimmed ||
        item.title.toLowerCase().includes(trimmed) ||
        item.summary.toLowerCase().includes(trimmed) ||
        item.code.toLowerCase().includes(trimmed);
      return catOk && queryOk;
    });
  }, [selectedCategory, deferredQuery]);

  // Unified Cross-Device GSAP Scroll-Shifting Animations (Synced with Homepage)
  useEffect(() => {
    const hero = heroSectionRef.current;
    if (!hero) return;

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

        // 3D Hero Entrance
        gsap.from('.brochure-hero-line', {
          yPercent: 100,
          rotateX: mobile ? -16 : tablet ? -22 : -28,
          transformPerspective: 1200,
          opacity: 0,
          transformOrigin: '50% 100%',
          duration: mobile ? 0.8 : 0.98,
          stagger: 0.09,
          ease: 'power4.out',
          clearProps: 'transform',
        });

        gsap.from('.brochure-hero-meta', {
          y: 20,
          opacity: 0,
          duration: 0.72,
          delay: 0.24,
          stagger: 0.07,
          ease: 'power3.out',
        });

        // Scroll-Controlled Hero Backdrop Zoom + Foreground Lift
        const heroTl = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        if (heroBgRef.current) {
          heroTl.to(
            heroBgRef.current,
            {
              scale: mobile ? 1.12 : tablet ? 1.16 : 1.22,
              yPercent: mobile ? 6 : 10,
              ease: 'none',
            },
            0
          );
        }

        if (heroContentRef.current) {
          heroTl.to(
            heroContentRef.current,
            {
              yPercent: mobile ? -14 : -22,
              opacity: 0.15,
              ease: 'none',
            },
            0
          );
        }

        // Scrubbed Expanding Clip-Path + 3D Shift on Specifier Swatch Banner
        if (swatchBannerRef.current) {
          gsap.fromTo(
            swatchBannerRef.current,
            {
              clipPath: mobile ? 'inset(8% 3% 8% 3%)' : 'inset(12% 6% 12% 6%)',
              transformPerspective: 1200,
              rotateX: mobile ? 4 : tablet ? 6 : 8,
              scale: mobile ? 0.97 : 0.95,
            },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              transformPerspective: 1200,
              rotateX: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: swatchBannerRef.current,
                start: 'top 92%',
                end: mobile ? 'center 68%' : 'center 58%',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        if (swatchBgRef.current && swatchBannerRef.current) {
          gsap.fromTo(
            swatchBgRef.current,
            { scale: mobile ? 1.1 : 1.16, yPercent: -5 },
            {
              scale: 1.0,
              yPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: swatchBannerRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      }
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => window.clearTimeout(id);
  }, [filtered.length]);

  return (
    <PageTransition>
      {/* Cinematic Deep Black Technical Archive Header (Synced with Home Theme) */}
      <section
        ref={heroSectionRef}
        className="relative min-h-[58svh] sm:min-h-[64svh] pt-28 sm:pt-36 lg:pt-40 pb-20 sm:pb-28 bg-[#080808] text-white overflow-hidden flex items-center"
      >
        {/* Scroll-Zoomed Architectural Backdrop */}
        <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
          <img
            ref={heroBgRef}
            src="/images/hero-cinematic-bg.jpg"
            alt=""
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-center brightness-[0.42] contrast-[1.08] will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/84 via-[#080808]/55 to-[#080808]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/88 via-[#080808]/45 to-transparent" />
          <div
            className="pointer-events-none absolute -top-24 right-[8%] w-[320px] sm:w-[480px] h-[320px] sm:h-[480px] rounded-full blur-[110px] opacity-25"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 214, 0, 0.42) 0%, rgba(255, 107, 0, 0.24) 45%, transparent 72%)',
            }}
          />
        </div>

        <div
          ref={heroContentRef}
          className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-14 will-change-transform"
        >
          <div className="max-w-3xl space-y-4 sm:space-y-6">
            <div className="brochure-hero-meta inline-flex items-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#FFD600]">
              <span>BROCHURES &amp; TECHNICAL LIBRARY</span>
            </div>

            <h1 className="font-monument uppercase text-fluid-contact text-white break-words">
              <span className="block overflow-hidden">
                <span className="brochure-hero-line block">TECHNICAL</span>
              </span>
              <span className="block overflow-hidden">
                <span className="brochure-hero-line block bg-gradient-to-r from-[#FFD600] via-[#FF9E00] to-[#FF6B00] bg-clip-text text-transparent">
                  DATA SHEETS.
                </span>
              </span>
            </h1>

            <p className="brochure-hero-meta text-sm sm:text-base lg:text-lg text-[#A5A5A5] leading-relaxed max-w-2xl font-light">
              Access architectural catalogues, application guides, corporate profiles, and
              mineral specification documents curated for architects, engineers, and
              procurement teams.
            </p>
          </div>
        </div>
      </section>

      {/* Main Obsidian Archive Body with Overlapping Glass Filter Dock */}
      <section className="relative z-20 pb-16 sm:pb-24 lg:pb-28 bg-[#080808] text-white border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
          {/* Overlapping Floating Obsidian Glass Filter Strip */}
          <div className="sticky top-[68px] sm:top-[82px] z-30 -mt-9 mb-10 rounded-2xl bg-[#121212]/90 backdrop-blur-xl border border-white/12 p-3 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0 snap-x">
              {BROCHURE_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`relative isolate shrink-0 snap-start px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'text-[#080808] font-semibold'
                        : 'text-white/80 hover:text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/10'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="brochure-filter-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#FFD600] z-0"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#A5A5A5] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search documents..."
                aria-label="Search brochures"
                className="w-full pl-10 pr-9 py-2.5 rounded-full bg-[#1A1A1A] border border-white/12 text-base sm:text-sm text-white placeholder:text-[#787878] focus:outline-none focus:border-[#FFD600] focus:bg-[#202020] transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A5A5A5] hover:text-[#FFD600] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Architectural Binder Spec Cards */}
          {filtered.length === 0 ? (
            <div className="py-16 px-6 text-center bg-[#151515] border border-white/12 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF6B00]">
                NO RESULTS
              </p>
              <p className="text-lg font-normal text-white">
                No matching brochures found
              </p>
              <p className="text-sm text-[#A5A5A5] font-light">
                Try clearing your search or selecting another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All');
                }}
                className="px-5 py-2.5 bg-[#FFD600] hover:bg-[#FF6B00] text-[#080808] hover:text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {filtered.map((doc, idx) => {
                const isYellow = idx % 2 === 0;
                const accentHex = isYellow ? '#FFD600' : '#FF6B00';
                return (
                  <Tilt3DCard key={doc.id} maxTilt={3} className="h-full">
                    <motion.article
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: Math.min(idx, 5) * 0.045,
                        ease: ARCHITECTURAL_EASE,
                      }}
                      className="group relative h-full overflow-hidden p-5 sm:p-8 bg-[#151515] border border-white/12 hover:border-[#FFD600]/60 hover:-translate-y-1 hover:shadow-[0_28px_60px_-24px_rgba(0,0,0,0.9)] transition-all duration-300 flex flex-col justify-between"
                    >
                      {/* Left Binder Spine Accent */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-1 transition-colors"
                        style={{ backgroundColor: accentHex }}
                      />

                      <div className="space-y-4 pl-2.5">
                        <div className="flex items-start justify-between gap-4">
                          <div
                            className="w-11 h-11 bg-[#080808] border border-white/12 flex items-center justify-center transition-colors shrink-0"
                            style={{ color: accentHex }}
                          >
                            <FileText className="w-5 h-5" />
                          </div>
                          <div className="text-right">
                            <span className="inline-block px-2.5 py-1 bg-[#080808] border border-white/12 font-mono text-[10px] tracking-[0.14em] text-white/90">
                              {doc.code}
                            </span>
                            <p className="font-mono text-[10px] text-[#787878] mt-1">
                              {doc.pages} · {doc.fileSize}
                            </p>
                          </div>
                        </div>

                        <div>
                          <p
                            className="font-mono text-[10px] uppercase tracking-[0.18em]"
                            style={{ color: accentHex }}
                          >
                            {doc.category} · {doc.edition}
                          </p>
                          <h2 className="text-lg sm:text-xl font-normal text-white mt-1.5 group-hover:text-[#FFD600] transition-colors">
                            {doc.title}
                          </h2>
                        </div>

                        <p className="text-xs sm:text-sm text-[#A5A5A5] leading-relaxed font-light">
                          {doc.summary}
                        </p>

                        <ul className="space-y-1.5 pt-1">
                          {doc.highlights.map((h) => (
                            <li
                              key={h}
                              className="text-xs text-white/80 flex items-center gap-2 font-light"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full shrink-0"
                                style={{ backgroundColor: accentHex }}
                              />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-5 mt-5 sm:mt-6 pl-2.5 border-t border-white/10 flex flex-row flex-wrap items-center gap-2.5 sm:gap-3">
                        <button
                          type="button"
                          onClick={() => setPreviewBrochure(doc)}
                          className="min-h-[38px] sm:min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 bg-[#FFD600] hover:bg-[#FF6B00] active:scale-[0.98] text-[#080808] hover:text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          <span>Preview Sheet</span>
                        </button>

                        {doc.pdfUrl ? (
                          <a
                            href={doc.pdfUrl}
                            download
                            className="min-h-[38px] sm:min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 bg-[#080808] border border-white/15 hover:border-[#FFD600] text-white text-xs sm:text-sm font-medium transition-colors"
                          >
                            <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFD600]" />
                            <span>Download PDF</span>
                          </a>
                        ) : (
                          <Link
                            href={`/contact?product=${encodeURIComponent(doc.title)}`}
                            className="min-h-[38px] sm:min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 bg-[#080808] border border-white/15 hover:border-[#FFD600] text-white text-xs sm:text-sm font-medium transition-colors"
                          >
                            <span>Request PDF</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#FFD600]" />
                          </Link>
                        )}
                      </div>
                    </motion.article>
                  </Tilt3DCard>
                );
              })}
            </div>
          )}

          {/* Physical Architectural Sample Box Callout (Scrubbed Clip-Path & Parallax Zoom) */}
          <div className="mt-14 sm:mt-20">
            <div
              ref={swatchBannerRef}
              className="relative overflow-hidden p-6 sm:p-12 lg:p-14 bg-[#151515] border border-white/12 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8 will-change-transform"
            >
              <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
                <img
                  ref={swatchBgRef}
                  src="/images/contact-landmark-bg.jpg"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center brightness-[0.35] will-change-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/80 to-[#080808]/55" />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] z-20"
                style={{
                  background: 'linear-gradient(90deg, #FFD600, #FF6B00 60%, transparent)',
                }}
              />

              <div className="relative z-10 space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#FFD600]">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF6B00]" />
                  <span>Architect &amp; Specifier Program</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-normal tracking-tight">
                  Request a Printed Catalogue &amp;{' '}
                  <span className="bg-gradient-to-r from-[#FFD600] to-[#FF6B00] bg-clip-text text-transparent">
                    Physical Finish Swatch Kit
                  </span>
                </h3>
                <p className="text-xs sm:text-sm text-[#A5A5A5] leading-relaxed font-light">
                  Evaluating textures for a residential development, hotel, or commercial
                  project? Our team can arrange printed binders alongside tactile skim
                  coat, titanium cement, and mineral sample packs.
                </p>
              </div>
              <Link
                href="/contact?product=Architectural%20Swatch%20Kit%20%26%20Printed%20Brochures"
                className="relative z-10 self-start lg:self-auto min-h-[40px] sm:min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-7 sm:py-3.5 bg-[#FFD600] hover:bg-[#FF6B00] active:scale-[0.98] text-[#080808] hover:text-white text-xs sm:text-sm font-semibold transition-colors glow-yellow-btn shrink-0"
              >
                <BookOpen className="w-4 h-4" />
                <span>Order Specifier Pack</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BrochurePreviewModal brochure={previewBrochure} onClose={handleCloseModal} />
    </PageTransition>
  );
};
