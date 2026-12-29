'use client';

import React, { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  FileText,
  Leaf,
  Package,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  ARCHITECTURAL_EASE,
  PageTransition,
} from '@/components/MotionPrimitives';
import { OptimizedImage } from '@/components/OptimizedImage';
import { Tilt3DCard } from '@/components/cinematic/Tilt3DCard';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  ProductCategory,
  ProductItem,
} from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

const ProductModal = dynamic(
  () => import('@/components/ProductModal').then((m) => m.ProductModal),
  { ssr: false }
);

function getCutoutSrc(imagePath: string): string {
  const match = imagePath.match(/^\/images\/products\/([^/]+)\.(jpg|jpeg|png)$/i);
  if (!match) return imagePath;
  return `/images/products/cutouts/${match[1]}.webp`;
}

export const ProductsClient: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCategory = searchParams.get('category') as
    | 'All'
    | ProductCategory
    | null;

  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>(
    initialCategory && PRODUCT_CATEGORIES.includes(initialCategory)
      ? initialCategory
      : 'All'
  );
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const handleCloseModal = useCallback(() => setActiveProduct(null), []);

  const catalogueSectionRef = useRef<HTMLElement>(null);
  const ctaBannerRef = useRef<HTMLDivElement>(null);
  const ctaBgImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const paramCat = searchParams.get('category') as 'All' | ProductCategory | null;
    if (paramCat && PRODUCT_CATEGORIES.includes(paramCat)) {
      setSelectedCategory(paramCat);
    } else if (!paramCat) {
      setSelectedCategory('All');
    }
  }, [searchParams]);

  const handleCategoryChange = useCallback(
    (category: 'All' | ProductCategory) => {
      setSelectedCategory(category);
      if (category === 'All') {
        router.replace('/products', { scroll: false });
      } else {
        router.replace(`/products?category=${encodeURIComponent(category)}`, {
          scroll: false,
        });
      }
    },
    [router]
  );

  const filteredProducts = useMemo(() => {
    const trimmed = deferredQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCat =
        selectedCategory === 'All' || p.category === selectedCategory;
      const matchesQuery =
        !trimmed ||
        p.name.toLowerCase().includes(trimmed) ||
        p.tagline.toLowerCase().includes(trimmed) ||
        p.description.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.code.toLowerCase().includes(trimmed);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, deferredQuery]);

  // Unified GSAP ScrollTrigger scroll-shifting animations for catalogue body & CTA banner
  useEffect(() => {
    const section = catalogueSectionRef.current;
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

        // Opposing editorial header reveal
        gsap.from(section.querySelectorAll('.cat-intro-left'), {
          x: mobile ? -20 : -36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section.querySelector('.cat-intro-row'),
            start: 'top 86%',
            once: true,
          },
        });

        gsap.from(section.querySelectorAll('.cat-intro-right'), {
          x: mobile ? 20 : 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section.querySelector('.cat-intro-row'),
            start: 'top 86%',
            once: true,
          },
        });

        // Scrubbed expanding clip-path + 3D perspective lift on Custom Spec Banner
        if (ctaBannerRef.current) {
          gsap.fromTo(
            ctaBannerRef.current,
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
                trigger: ctaBannerRef.current,
                start: 'top 92%',
                end: mobile ? 'center 68%' : 'center 58%',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        if (ctaBgImgRef.current && ctaBannerRef.current) {
          gsap.fromTo(
            ctaBgImgRef.current,
            { scale: mobile ? 1.1 : 1.16, yPercent: -5 },
            {
              scale: 1.0,
              yPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: ctaBannerRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      },
      catalogueSectionRef
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => window.clearTimeout(id);
  }, [filteredProducts.length]);

  return (
    <PageTransition>
      {/* Monumental Depth-Layered Products Hero (Synced with Home Hero) */}
      <section className="relative min-h-[82svh] sm:min-h-[88vh] pt-24 sm:pt-28 pb-16 sm:pb-20 flex items-center justify-center overflow-hidden bg-[#060B11] text-white">
        <h1 className="sr-only">
          Maxeco Products — Architectural Finishes &amp; High-Purity Minerals
        </h1>

        {/* Layer 0 (z-0): Darkened Floodlit Twilight Site Backdrop */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-site-bg.jpg"
            alt="Twilight architectural construction site backdrop"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-center brightness-[0.52] contrast-[1.08]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#060B11]/82 via-[#060B11]/48 to-[#0B0F14]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#060B11]/65 via-[#060B11]/20 to-[#060B11]/65"
          />
        </div>

        {/* Layer 1 (z-15): Subtle Volumetric Ground Mist Behind Products */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] z-[15] overflow-hidden"
        >
          <div
            className="absolute inset-x-0 bottom-[14%] mx-auto w-[80%] max-w-[900px] h-[58%] rounded-full blur-3xl opacity-22"
            style={{
              background:
                'radial-gradient(ellipse at 50% 60%, rgba(242, 184, 102, 0.28) 0%, rgba(180, 110, 44, 0.1) 48%, transparent 78%)',
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-[72%] opacity-25 mix-blend-screen">
            <div className="flex w-[200%] h-full animate-mist-slow">
              <img
                src="/images/hero-mist.png"
                alt=""
                decoding="async"
                className="w-1/2 h-full object-cover object-bottom"
              />
              <img
                src="/images/hero-mist.png"
                alt=""
                decoding="async"
                className="w-1/2 h-full object-cover object-bottom"
              />
            </div>
          </div>
        </div>

        {/* Layer 2 (z-20): Enlarged Centered Product Centerpiece */}
        <div className="relative z-20 w-full max-w-[1440px] mx-auto px-4 sm:px-8 flex items-center justify-center translate-y-[6%] sm:translate-y-[8%]">
          <div className="relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-10 w-[62%] max-w-[580px] h-40 rounded-full blur-3xl opacity-30"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(255, 224, 178, 0.28) 0%, rgba(16, 28, 42, 0.08) 60%, transparent 80%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 w-[72%] max-w-[660px] h-12 rounded-full bg-black/95 blur-xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 w-[84%] max-w-[780px] h-16 rounded-full bg-[#04080E]/90 blur-2xl"
            />
            <motion.img
              src="/images/hero-products-cutout.webp"
              alt="Maxeco architectural coatings, tile adhesives, and industrial mineral products"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              initial={{ opacity: 0, y: 34, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.14, ease: ARCHITECTURAL_EASE }}
              className="relative z-10 w-[94vw] sm:w-[78vw] md:w-[68vw] lg:w-[58vw] max-w-[880px] h-auto object-contain brightness-[1.03] contrast-[1.08] saturate-[1.04] drop-shadow-[0_30px_44px_rgba(0,0,0,0.96)]"
            />
          </div>
        </div>

        {/* Layer 2.5 (z-25): Delicate Low-Lying Ground Mist Veil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%] z-[25] overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 48%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage:
              'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 48%, rgba(0,0,0,0) 100%)',
          }}
        >
          <div className="flex w-[200%] h-full animate-mist-reverse opacity-26 mix-blend-screen">
            <img
              src="/images/hero-mist.png"
              alt=""
              decoding="async"
              className="w-1/2 h-full object-cover object-bottom"
            />
            <img
              src="/images/hero-mist.png"
              alt=""
              decoding="async"
              className="w-1/2 h-full object-cover object-bottom"
            />
          </div>
        </div>

        {/* Layer 3 (z-30): Giant Edge-to-Edge PRODUCTS Typography FORWARD in Front */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 z-30 flex items-center justify-center overflow-hidden px-2 -translate-y-[8%] sm:-translate-y-[10%]"
        >
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: ARCHITECTURAL_EASE }}
            className="font-monument uppercase text-[16vw] sm:text-[15.5vw] lg:text-[14.5vw] xl:text-[215px] leading-[0.84] tracking-[-0.04em] bg-gradient-to-b from-[#F5EFE6] via-[#E8DFD1]/92 to-[#C8B9A6]/40 bg-clip-text text-transparent drop-shadow-[0_14px_38px_rgba(4,10,18,0.7)]"
          >
            PRODUCTS
          </motion.span>
        </div>
      </section>

      {/* Main Deep Black Architectural Official Catalogue Canvas (Synced with Home Theme) */}
      <section
        ref={catalogueSectionRef}
        className="relative z-20 pb-16 sm:pb-24 lg:pb-28 bg-[#080808] text-white border-t border-white/10"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
          {/* Overlapping Floating Obsidian Glass Filter & Search Bar */}
          {PRODUCTS.length > 0 && (
            <div className="sticky top-[68px] sm:top-[82px] z-30 -mt-9 mb-10 rounded-2xl bg-[#121212]/90 backdrop-blur-xl border border-white/12 p-3 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
              {/* Category Pills */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0 snap-x">
                <SlidersHorizontal className="w-4 h-4 text-[#FFD600] shrink-0 mr-1" />
                {PRODUCT_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => handleCategoryChange(category)}
                      aria-pressed={active}
                      className={`relative isolate shrink-0 snap-start px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'text-[#080808] font-semibold'
                          : 'text-white/80 hover:text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/10'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="product-filter-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[#FFD600] z-0"
                        />
                      )}
                      <span className="relative z-10">{category}</span>
                    </button>
                  );
                })}
              </div>

              {/* Rounded Search Input */}
              <div className="relative w-full lg:w-72">
                <Search className="w-4 h-4 text-[#A5A5A5] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products or codes..."
                  aria-label="Search products"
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
          )}

          {/* Editorial Section Intro */}
          <div className="cat-intro-row flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
            <div className="cat-intro-left space-y-3 max-w-2xl">
              <div className="inline-flex items-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#FFD600]">
                <span>OFFICIAL CATALOGUE</span>
              </div>
              <h2 className="text-fluid-section font-normal text-white">
                Architectural finishes &amp;{' '}
                <span className="bg-gradient-to-r from-[#FFD600] to-[#FF6B00] bg-clip-text text-transparent">
                  mineral systems.
                </span>
              </h2>
            </div>

            <div className="cat-intro-right font-mono text-xs text-[#A5A5A5] tracking-[0.16em]">
              Showing <span className="text-[#FFD600] font-medium">{filteredProducts.length}</span> of{' '}
              <span className="text-white">{PRODUCTS.length}</span> solutions
            </div>
          </div>

          {PRODUCTS.length === 0 ? (
            <div className="py-20 px-6 sm:px-12 text-center bg-[#151515] border border-white/12 max-w-3xl mx-auto space-y-5">
              <div className="w-14 h-14 bg-[#FFD600]/12 border border-[#FFD600]/35 text-[#FFD600] flex items-center justify-center mx-auto">
                <Package className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FFD600]">
                  CATALOGUE UPDATING
                </p>
                <h2 className="text-2xl sm:text-3xl font-normal text-white">
                  Our official product lineup is coming soon
                </h2>
              </div>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFD600] hover:bg-[#FF6B00] text-[#080808] hover:text-white text-xs sm:text-sm font-semibold transition-colors glow-yellow-btn"
                >
                  <span>Contact Sales Team</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/brochures"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#080808] border border-white/15 text-white text-xs sm:text-sm font-medium transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#FFD600]" />
                  <span>View Brochures</span>
                </Link>
              </div>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-20 px-6 text-center bg-[#151515] border border-white/12 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF6B00]">
                NO RESULTS
              </p>
              <p className="text-xl font-normal text-white">
                No matching products found
              </p>
              <p className="text-sm text-[#A5A5A5] max-w-md mx-auto font-light">
                Try clearing your search term or switching back to all product categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  handleCategoryChange('All');
                }}
                className="mt-2 inline-flex items-center gap-3 px-5 py-2.5 bg-[#FFD600] hover:bg-[#FF6B00] text-[#080808] hover:text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filteredProducts.map((product, idx) => {
                const cutoutSrc = getCutoutSrc(product.image);
                return (
                  <Tilt3DCard key={product.id} maxTilt={3.5} className="h-full">
                    <motion.article
                      layout="position"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.34,
                        delay: Math.min(idx, 5) * 0.035,
                        ease: ARCHITECTURAL_EASE,
                      }}
                      role="button"
                      tabIndex={0}
                      onClick={() => setActiveProduct(product)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveProduct(product);
                        }
                      }}
                      aria-label={`View specifications for ${product.name}`}
                      className="group relative h-full overflow-hidden bg-[#151515] border border-white/12 hover:border-[#FFD600]/65 hover:-translate-y-1 hover:shadow-[0_28px_60px_-24px_rgba(0,0,0,0.9)] transition-all duration-300 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFD600]"
                    >
                      {/* Top Accent Hairline on Hover */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{
                          background: 'linear-gradient(90deg, #FFD600, #FF6B00 65%, transparent)',
                        }}
                      />

                      {/* Dark Architectural Studio Plinth with Floating Cutout */}
                      <div className="relative aspect-[4/3.3] overflow-hidden bg-gradient-to-b from-[#1D1D1D] via-[#141414] to-[#0C0C0C] flex items-center justify-center p-6">
                        {/* Subtle Warm Studio Rim Glow */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute w-[70%] h-[70%] rounded-full blur-2xl opacity-35 group-hover:opacity-55 transition-opacity duration-500"
                          style={{
                            background:
                              'radial-gradient(circle at center, rgba(255, 214, 0, 0.14) 0%, rgba(255, 107, 0, 0.06) 50%, transparent 74%)',
                          }}
                        />
                        {/* Soft Floor Contact Shadow */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-5 w-[50%] h-4 rounded-full bg-black/85 blur-md"
                        />

                        <OptimizedImage
                          src={cutoutSrc}
                          alt={product.name}
                          priority={idx < 3}
                          darkSkeleton
                          wrapperClassName="relative z-10 w-full h-full flex items-center justify-center"
                          className="w-full h-full object-contain drop-shadow-[0_20px_28px_rgba(0,0,0,0.8)] transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-translate-y-1"
                        />

                        {/* Top Corner Stamps */}
                        <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 bg-[#080808]/85 border border-white/12 font-mono text-[10px] tracking-[0.16em] text-white/90">
                            {product.code}
                          </span>
                          {product.isEcoCertified && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#FFD600]/12 border border-[#FFD600]/35 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FFD600]">
                              <Leaf className="w-3 h-3 text-[#FF6B00]" />
                              Eco
                            </span>
                          )}
                        </div>

                        {/* Available Colour Swatches */}
                        {product.availableColors && product.availableColors.length > 0 && (
                          <div className="absolute bottom-3 left-3.5 z-20 inline-flex items-center gap-2 px-2.5 py-1 bg-[#080808]/85 backdrop-blur-sm border border-white/12 text-[10px] font-mono text-white/85">
                            <span className="flex items-center gap-1">
                              {product.availableColors.slice(0, 4).map((c) => (
                                <span
                                  key={c.name}
                                  title={c.name}
                                  style={{ backgroundColor: c.hex }}
                                  className="w-2.5 h-2.5 rounded-full border border-white/30"
                                />
                              ))}
                            </span>
                            <span className="truncate max-w-[140px]">
                              {product.availableColors.map((c) => c.name).join(' / ')}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Dark Charcoal Specification Details */}
                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5 border-t border-white/10 bg-[#151515]">
                        <div className="space-y-2.5">
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFD600]">
                            {product.category}
                          </p>
                          <h3 className="text-lg sm:text-xl font-normal tracking-[-0.015em] text-white group-hover:text-[#FFD600] transition-colors">
                            {product.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#A5A5A5] line-clamp-3 leading-relaxed font-light">
                            {product.description}
                          </p>
                        </div>

                        {/* Card Footer Spec + Yellow/Orange Square Arrow */}
                        <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                          <div className="min-w-0">
                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#787878] truncate">
                              {product.specs[2]?.label || product.specs[0]?.label || 'Packaging'}
                            </p>
                            <p className="text-xs font-medium text-white/90 truncate mt-0.5">
                              {product.specs[2]?.value ||
                                product.specs[0]?.value ||
                                'Commercial Pack'}
                            </p>
                          </div>

                          <span className="w-8 h-8 shrink-0 border border-[#FFD600]/80 group-hover:bg-[#FFD600] text-[#FFD600] group-hover:text-[#080808] flex items-center justify-center transition-colors duration-250">
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </div>
                    </motion.article>
                  </Tilt3DCard>
                );
              })}
            </div>
          )}

          {/* Custom Spec / Bulk Order Cinematic Callout (Scrubbed Clip-Path & Parallax Zoom) */}
          <div className="mt-16 sm:mt-20">
            <div
              ref={ctaBannerRef}
              className="relative overflow-hidden bg-[#151515] border border-white/12 p-6 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-end justify-between gap-7 sm:gap-8 will-change-transform"
            >
              {/* Scrubbed Architectural Background */}
              <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
                <img
                  ref={ctaBgImgRef}
                  src="/images/contact-landmark-bg.jpg"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center brightness-[0.35] will-change-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/80 to-[#080808]/55" />
              </div>

              {/* Top Accent Hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] z-20"
                style={{
                  background: 'linear-gradient(90deg, #FFD600, #FF6B00 55%, transparent)',
                }}
              />

              <div className="relative z-10 space-y-3.5 sm:space-y-4 max-w-2xl">
                <div className="inline-flex items-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#FFD600]">
                  <span>CUSTOM FORMULATIONS &amp; BULK SUPPLY</span>
                </div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-normal tracking-[-0.025em] text-white leading-tight">
                  Need custom mineral grading or{' '}
                  <span className="bg-gradient-to-r from-[#FFD600] to-[#FF6B00] bg-clip-text text-transparent">
                    project batch pricing?
                  </span>
                </h3>
                <p className="text-xs sm:text-[15px] text-[#A5A5A5] leading-relaxed font-light">
                  We partner directly with contractors, architects, animal feed producers,
                  and industrial buyers to supply tailored packaging and specifications.
                </p>
              </div>

              <Link
                href="/contact"
                className="relative z-10 min-h-[40px] sm:min-h-[48px] inline-flex items-center justify-between gap-4 sm:gap-7 px-4 py-2.5 sm:px-6 sm:py-3.5 bg-[#FFD600] hover:bg-[#FF6B00] active:scale-[0.98] text-[#080808] hover:text-white text-xs sm:text-sm font-semibold transition-all duration-250 glow-yellow-btn group shrink-0 self-start lg:self-auto"
              >
                <span>Request Custom Specification</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProductModal product={activeProduct} onClose={handleCloseModal} />
    </PageTransition>
  );
};
