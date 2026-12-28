'use client';

import React, { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, FileText, Leaf, Package, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  ARCHITECTURAL_EASE,
  ElasticPopReveal,
  LandingCurtainReveal,
  PageTransition,
} from '@/components/MotionPrimitives';
import { OptimizedImage } from '@/components/OptimizedImage';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  ProductCategory,
  ProductItem,
} from '@/data/products';

const ProductModal = dynamic(
  () => import('@/components/ProductModal').then((m) => m.ProductModal),
  { ssr: false }
);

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

  useEffect(() => {
    const paramCat = searchParams.get('category') as 'All' | ProductCategory | null;
    if (paramCat && PRODUCT_CATEGORIES.includes(paramCat)) {
      setSelectedCategory(paramCat);
    } else if (!paramCat) {
      setSelectedCategory('All');
    }
  }, [searchParams]);

  const handleCategoryChange = (category: 'All' | ProductCategory) => {
    setSelectedCategory(category);
    if (category === 'All') {
      router.replace('/products', { scroll: false });
    } else {
      router.replace(`/products?category=${encodeURIComponent(category)}`, {
        scroll: false,
      });
    }
  };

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

  return (
    <PageTransition>
      {/* Monumental Depth-Layered Products Hero */}
      <section className="relative min-h-[78svh] sm:min-h-[82vh] pt-24 sm:pt-32 pb-20 sm:pb-24 flex flex-col justify-end overflow-hidden bg-[#040E1A] text-white">
        {/* Layer 0: Twilight Architectural Backdrop */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-cinematic-bg.jpg"
            alt="Architectural dusk showcase backdrop"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#040E1A]/75 via-[#07172B]/35 to-[#040E1A]/95" />
        </div>

        {/* Layer 1: Giant Edge-to-Edge Display Typography BEHIND Products */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-[18%] sm:top-[15%] z-10 flex justify-center overflow-hidden px-2"
        >
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: ARCHITECTURAL_EASE }}
            className="font-monument uppercase text-[15.5vw] sm:text-[15vw] lg:text-[14vw] xl:text-[205px] leading-[0.84] tracking-[-0.04em] bg-gradient-to-b from-[#F5F7F2] via-[#E5ECE7]/85 to-[#CBD5E1]/20 bg-clip-text text-transparent"
          >
            PRODUCTS
          </motion.span>
        </div>

        {/* Layer 2: Foreground Product Centerpiece Overlapping Giant Letters */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-8 flex flex-col items-center">
          <div className="relative flex justify-center mt-14 sm:mt-20 mb-6 sm:mb-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 w-[74%] max-w-[540px] h-10 rounded-full bg-black/80 blur-2xl"
            />
            <motion.img
              src="/images/hero-products-cutout.png"
              alt="Maxeco architectural coatings, tile adhesives, and industrial mineral products"
              loading="eager"
              decoding="async"
              initial={{ opacity: 0, y: 34, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.14, ease: ARCHITECTURAL_EASE }}
              className="relative z-10 w-[84vw] sm:w-[60vw] md:w-[48vw] lg:w-[38vw] max-w-[560px] h-auto object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.85)]"
            />
          </div>

          {/* Layer 3: Bottom-Left Glass Spec Card + Bottom-Right SKU Counter */}
          <div className="w-full flex flex-col sm:flex-row sm:items-end justify-between gap-5 pt-2">
            <LandingCurtainReveal className="w-full sm:w-[330px] p-5 rounded-2xl bg-[#07172B]/78 backdrop-blur-xl border border-white/15 shadow-2xl space-y-3.5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#4ADE80]">
                  Official Product Portfolio
                </p>
                <h1 className="text-lg sm:text-xl font-medium text-white leading-snug mt-1">
                  Architectural finishes &amp; high-purity minerals.
                </h1>
              </div>
              <Link
                href="/contact"
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-medium transition-colors group"
              >
                <span>Request Bulk Quotation</span>
                <span className="w-6 h-6 rounded border border-white/35 bg-white/10 flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </LandingCurtainReveal>

            {PRODUCTS.length > 0 && (
              <div className="inline-flex items-center gap-4 px-5 py-3.5 rounded-2xl bg-[#07172B]/75 backdrop-blur-xl border border-white/15 self-start sm:self-end">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#4ADE80]">
                    Active SKUs
                  </p>
                  <p className="text-2xl font-light text-white">{PRODUCTS.length}</p>
                </div>
                <span className="w-[1px] h-8 bg-white/15" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#4ADE80]">
                    Divisions
                  </p>
                  <p className="text-2xl font-light text-white">
                    {PRODUCT_CATEGORIES.length - 1}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Catalogue Canvas with Overlapping Floating Filter Dock */}
      <section className="pb-16 sm:pb-24 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          {/* Overlapping Floating Glass Filter & Search Bar */}
          {PRODUCTS.length > 0 && (
            <div className="sticky top-[70px] sm:top-[84px] z-30 -mt-9 mb-10 rounded-2xl glass-subbar border border-[#E2E8F0] p-3 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
              {/* Category Pills */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0 snap-x">
                <SlidersHorizontal className="w-4 h-4 text-[#16A34A] shrink-0 mr-1" />
                {PRODUCT_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => handleCategoryChange(category)}
                      className={`relative shrink-0 snap-start px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'text-white'
                          : 'text-[#07172B] hover:bg-[#E2E8F0]/60 bg-[#F4F7FA]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="product-filter-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[#07172B] -z-10"
                        />
                      )}
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Search Input */}
              <div className="relative w-full lg:w-72">
                <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products or codes..."
                  aria-label="Search products"
                  className="w-full pl-10 pr-9 py-2.5 rounded-full bg-[#F4F7FA] border border-[#CBD5E1] text-base sm:text-sm text-[#07172B] placeholder:text-[#64748B] focus:outline-none focus:border-[#07172B] focus:bg-white transition-colors"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#07172B] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}

          {PRODUCTS.length === 0 ? (
            <div className="pt-12">
              <ElasticPopReveal>
                <div className="py-20 px-6 sm:px-12 text-center rounded-3xl bg-white border border-[#E2E8F0] max-w-3xl mx-auto space-y-5">
                  <div className="w-14 h-14 rounded-2xl bg-[#ECFDF3] text-[#16A34A] flex items-center justify-center mx-auto">
                    <Package className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#16A34A]">
                      Catalogue Updating
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-light text-[#07172B]">
                      Our official product lineup is{' '}
                      <span className="font-editorial italic text-[#16A34A]">
                        coming soon
                      </span>
                    </h2>
                    <p className="text-sm sm:text-base text-[#475569] max-w-xl mx-auto leading-relaxed">
                      We are curating our updated architectural coatings and industrial
                      mineral catalogue. Reach out to our team for current product
                      availability, technical specifications, or tailored quotations.
                    </p>
                  </div>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#07172B] hover:bg-[#16A34A] text-white text-sm font-medium transition-colors"
                    >
                      <span>Contact Sales Team</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/brochures"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F4F7FA] border border-[#CBD5E1] text-[#07172B] text-sm font-medium transition-colors"
                    >
                      <FileText className="w-4 h-4 text-[#16A34A]" />
                      <span>View Brochures</span>
                    </Link>
                  </div>
                </div>
              </ElasticPopReveal>
            </div>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-6 sm:mb-8 text-xs font-mono text-[#64748B]">
                <span>
                  Showing {filteredProducts.length} of {PRODUCTS.length} solutions
                </span>
                <span>Tap any card for full technical specifications</span>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="py-20 text-center rounded-3xl bg-white border border-[#E2E8F0] space-y-4">
                  <p className="text-lg font-medium text-[#07172B]">
                    No matching products found
                  </p>
                  <p className="text-sm text-[#475569]">
                    Try clearing your search or selecting another product category.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      handleCategoryChange('All');
                    }}
                    className="px-5 py-2.5 rounded-full bg-[#07172B] text-white text-sm font-medium cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <motion.div
                  layout
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
                >
                  <AnimatePresence mode="popLayout">
                    {filteredProducts.map((product, idx) => (
                      <motion.article
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 24, scale: 0.96 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{
                          duration: 0.48,
                          delay: (idx % 3) * 0.05,
                          ease: ARCHITECTURAL_EASE,
                        }}
                        onClick={() => setActiveProduct(product)}
                        className="group rounded-3xl overflow-hidden bg-white border border-[#E2E8F0] hover:border-[#07172B] hover:-translate-y-1.5 hover:shadow-[0_26px_54px_-24px_rgba(7,23,43,0.2)] transition-all duration-300 flex flex-col cursor-pointer"
                      >
                        {/* Studio Image Stage */}
                        <div className="relative aspect-[4/3] overflow-hidden bg-[#F4F7FA]">
                          <OptimizedImage
                            src={product.image}
                            alt={product.name}
                            priority={idx < 3}
                            wrapperClassName="w-full h-full"
                            className="w-full h-full object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                            <span className="px-3 py-1 rounded-full bg-[#07172B] font-mono text-[10px] sm:text-[11px] font-medium text-white">
                              {product.code}
                            </span>
                            {product.isEcoCertified && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#16A34A] text-white text-[11px] font-medium">
                                <Leaf className="w-3 h-3" />
                                Eco
                              </span>
                            )}
                          </div>
                          {product.availableColors && product.availableColors.length > 0 && (
                            <div className="absolute bottom-3 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2E8F0] text-[11px] font-medium text-[#07172B]">
                              <span className="flex items-center gap-1">
                                {product.availableColors.map((c) => (
                                  <span
                                    key={c.name}
                                    title={c.name}
                                    style={{ backgroundColor: c.hex }}
                                    className="w-3 h-3 rounded-full border border-black/20"
                                  />
                                ))}
                              </span>
                              <span>
                                {product.availableColors.map((c) => c.name).join(' / ')}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Details */}
                        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5 bg-white">
                          <div className="space-y-2.5">
                            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#16A34A]">
                              {product.category}
                            </p>
                            <h2 className="text-xl font-medium text-[#07172B] group-hover:text-[#16A34A] transition-colors">
                              {product.name}
                            </h2>
                            <p className="text-sm text-[#475569] line-clamp-3 leading-relaxed">
                              {product.description}
                            </p>
                            {product.highlightsImage && (
                              <div className="pt-2">
                                <div className="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] p-1.5">
                                  <img
                                    src={product.highlightsImage}
                                    alt={`${product.name} product highlights`}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-auto object-contain"
                                  />
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Preview Specs */}
                          <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
                            <div>
                              <p className="font-mono text-[10px] uppercase text-[#64748B]">
                                {product.specs[2]?.label || 'Packaging'}
                              </p>
                              <p className="text-xs font-medium text-[#07172B]">
                                {product.specs[2]?.value || 'Commercial & Retail'}
                              </p>
                            </div>

                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#07172B] group-hover:text-[#16A34A] transition-colors">
                              <span>Specifications</span>
                              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </>
          )}

          {/* Custom Spec / Bulk Order Callout */}
          <ElasticPopReveal className="mt-14 sm:mt-20">
            <div className="rounded-3xl p-7 sm:p-10 bg-[#07172B] text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#4ADE80]">
                  Custom Formulations &amp; Bulk Supply
                </p>
                <h3 className="text-xl sm:text-2xl font-light">
                  Need custom mineral mesh grading or project-specific batch pricing?
                </h3>
                <p className="text-sm text-white/70">
                  We partner directly with contractors, architects, animal feed producers,
                  and industrial buyers to supply tailored packaging and specifications.
                </p>
              </div>
              <Link
                href="/contact"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#16A34A] hover:bg-white hover:text-[#07172B] text-white text-sm font-medium transition-colors shrink-0"
              >
                <span>Request Custom Specification</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </ElasticPopReveal>
        </div>
      </section>

      <ProductModal product={activeProduct} onClose={handleCloseModal} />
    </PageTransition>
  );
};
