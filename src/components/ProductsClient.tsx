'use client';

import React, { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileText, Leaf, Package, Search, SlidersHorizontal, X } from 'lucide-react';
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
      {/* Header Band — Refined Pale Sage */}
      <section className="pt-28 sm:pt-36 lg:pt-40 pb-12 sm:pb-16 bg-[#E9F3EC] border-b border-[#D3E5D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <LandingCurtainReveal className="max-w-3xl space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#D8E6DC] text-xs font-mono uppercase tracking-[0.18em] text-[#0E3B25]">
              <span className="w-2 h-2 rounded-full bg-[#3FA34D]" />
              <span>Product Portfolio</span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#0E3B25] leading-[1.08]">
              Architectural finishes &amp;{' '}
              <span className="font-editorial italic text-[#3FA34D]">
                high-purity minerals
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#4A6155] leading-relaxed max-w-2xl">
              Explore Maxeco&apos;s range of tile adhesives, skim coats, ready-mix wall
              plasters, mason mortars, titanium cement, and high-purity industrial
              minerals.
            </p>
          </LandingCurtainReveal>
        </div>
      </section>

      {/* Sticky Glass Filter & Search Bar */}
      {PRODUCTS.length > 0 && (
        <section className="sticky top-[68px] sm:top-[84px] z-30 glass-subbar border-b border-[#D8E6DC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 sm:py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-0.5 lg:pb-0 snap-x">
              <SlidersHorizontal className="w-4 h-4 text-[#3FA34D] shrink-0 mr-1" />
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
                        : 'text-[#0E3B25] hover:bg-[#EAF5EC] bg-[#F6F9F6]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="product-filter-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#0E3B25] -z-10"
                      />
                    )}
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#3FA34D] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products or codes..."
                aria-label="Search products"
                className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white border border-[#D8E6DC] text-base sm:text-sm text-[#0E3B25] placeholder:text-[#4A6155] focus:outline-none focus:border-[#3FA34D] transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4A6155] hover:text-[#0E3B25] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Product Grid — Crisp Botanical Off-White so White Cards Pop */}
      <section className="py-12 sm:py-20 bg-[#F4F8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          {PRODUCTS.length === 0 ? (
            <ElasticPopReveal>
              <div className="py-20 px-6 sm:px-12 text-center rounded-3xl bg-[#F6F9F6] border border-[#D8E6DC] max-w-3xl mx-auto space-y-5">
                <div className="w-14 h-14 rounded-2xl bg-[#EAF5EC] text-[#3FA34D] flex items-center justify-center mx-auto">
                  <Package className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#3FA34D]">
                    Catalogue Updating
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-light text-[#0E3B25]">
                    Our official product lineup is{' '}
                    <span className="font-editorial italic text-[#3FA34D]">
                      coming soon
                    </span>
                  </h2>
                  <p className="text-sm sm:text-base text-[#4A6155] max-w-xl mx-auto leading-relaxed">
                    We are curating our updated architectural coatings and industrial
                    mineral catalogue. Reach out to our team for current product
                    availability, technical specifications, or tailored quotations.
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0E3B25] hover:bg-[#3FA34D] text-white text-sm font-medium transition-colors"
                  >
                    <span>Contact Sales Team</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/brochures"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#D8E6DC] text-[#0E3B25] text-sm font-medium transition-colors"
                  >
                    <FileText className="w-4 h-4 text-[#3FA34D]" />
                    <span>View Brochures</span>
                  </Link>
                </div>
              </div>
            </ElasticPopReveal>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-6 sm:mb-8 text-xs font-mono text-[#4A6155]">
                <span>
                  Showing {filteredProducts.length} of {PRODUCTS.length} solutions
                </span>
                <span>Tap any card for technical specifications</span>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="py-20 text-center rounded-3xl bg-[#F6F9F6] border border-[#D8E6DC] space-y-4">
                  <p className="text-lg font-medium text-[#0E3B25]">
                    No matching products found
                  </p>
                  <p className="text-sm text-[#4A6155]">
                    Try clearing your search or selecting another product category.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      handleCategoryChange('All');
                    }}
                    className="px-5 py-2.5 rounded-full bg-[#0E3B25] text-white text-sm font-medium cursor-pointer"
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
                          duration: 0.5,
                          delay: (idx % 3) * 0.06,
                          ease: ARCHITECTURAL_EASE,
                        }}
                        onClick={() => setActiveProduct(product)}
                        className="group rounded-3xl overflow-hidden bg-white border border-[#D8E6DC] hover:border-[#3FA34D] hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col cursor-pointer"
                      >
                        {/* Image Frame */}
                        <div className="relative aspect-[4/3] overflow-hidden bg-[#F6F9F6]">
                          <OptimizedImage
                            src={product.image}
                            alt={product.name}
                            priority={idx < 3}
                            wrapperClassName="w-full h-full"
                            className="w-full h-full object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                            <span className="px-3 py-1 rounded-full bg-white border border-[#D8E6DC] font-mono text-[11px] font-medium text-[#0E3B25]">
                              {product.code}
                            </span>
                            {product.isEcoCertified && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#3FA34D] text-white text-[11px] font-medium">
                                <Leaf className="w-3 h-3" />
                                Eco
                              </span>
                            )}
                          </div>
                          {product.availableColors && product.availableColors.length > 0 && (
                            <div className="absolute bottom-3 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#D8E6DC] text-[11px] font-medium text-[#0E3B25]">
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
                            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3FA34D]">
                              {product.category}
                            </p>
                            <h2 className="text-xl font-medium text-[#0E3B25] group-hover:text-[#3FA34D] transition-colors">
                              {product.name}
                            </h2>
                            <p className="text-sm text-[#4A6155] line-clamp-3 leading-relaxed">
                              {product.description}
                            </p>
                            {product.highlightsImage && (
                              <div className="pt-2">
                                <div className="rounded-xl overflow-hidden border border-[#D8E6DC] bg-white p-1.5">
                                  <img
                                    src={product.highlightsImage}
                                    alt={`${product.name} product highlights`}
                                    className="w-full h-auto object-contain"
                                  />
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Preview Specs */}
                          <div className="pt-4 border-t border-[#D8E6DC] flex items-center justify-between">
                            <div>
                              <p className="font-mono text-[10px] uppercase text-[#4A6155]">
                                {product.specs[2]?.label || 'Packaging'}
                              </p>
                              <p className="text-xs font-medium text-[#0E3B25]">
                                {product.specs[2]?.value || 'Commercial & Retail'}
                              </p>
                            </div>

                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0E3B25] group-hover:text-[#3FA34D] transition-colors">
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

          {/* Custom Spec / Bulk Order Callout — Deep Executive Forest Green */}
          <ElasticPopReveal className="mt-14 sm:mt-20">
            <div className="rounded-3xl p-6 sm:p-10 bg-[#0A2E1D] text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#6BD078]">
                  Custom Formulations &amp; Bulk Supply
                </p>
                <h3 className="text-xl sm:text-2xl font-light">
                  Need custom mineral mesh grading or project-specific batch pricing?
                </h3>
                <p className="text-sm text-white/75">
                  We partner directly with contractors, architects, animal feed producers,
                  and industrial buyers to supply tailored packaging and specifications.
                </p>
              </div>
              <Link
                href="/contact"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#3FA34D] hover:bg-white hover:text-[#0E3B25] text-white text-sm font-medium transition-colors shrink-0"
              >
                <span>Request Custom Specification</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </ElasticPopReveal>
        </div>
      </section>

      <ProductModal
        product={activeProduct}
        onClose={handleCloseModal}
      />
    </PageTransition>
  );
};
