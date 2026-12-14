'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Leaf, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  ARCHITECTURAL_EASE,
  PageTransition,
  Reveal,
} from '@/components/MotionPrimitives';
import { ProductModal } from '@/components/ProductModal';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  ProductCategory,
  ProductItem,
} from '@/data/products';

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
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);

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
    const trimmed = query.trim().toLowerCase();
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
  }, [selectedCategory, query]);

  return (
    <PageTransition>
      {/* Header Band */}
      <section className="pt-36 sm:pt-40 pb-16 bg-[#F3F0EA] bg-arch-grid border-b border-[#E6E0D6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#6DA323]">
              <span className="w-8 h-[1.5px] bg-[#6DA323]" />
              <span>Product Portfolio</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#1C1B19] leading-[1.08]">
              Architectural finishes &amp;{' '}
              <span className="font-editorial italic text-[#6DA323]">
                high-purity minerals
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#56493C] leading-relaxed max-w-2xl">
              Explore Maxeco&apos;s range of ready-mix wall plasters, skim coats, tile
              mortars, titanium cement, waterproofing solutions, and sustainably processed
              minerals.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="sticky top-[82px] sm:top-[88px] z-30 bg-[#FAF9F6]/85 backdrop-blur-xl border-b border-[#E6E0D6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            <SlidersHorizontal className="w-4 h-4 text-[#8B7964] shrink-0 mr-1" />
            {PRODUCT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'text-[#FAF9F6]'
                      : 'text-[#56493C] hover:text-[#1C1B19] bg-[#F3F0EA]/80'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="product-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#1C1B19] -z-10"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#8B7964] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products or codes..."
              aria-label="Search products"
              className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white border border-[#D1C7B8] text-sm text-[#1C1B19] placeholder:text-[#8B7964] focus:outline-none focus:border-[#6DA323] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B7964] hover:text-[#1C1B19] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 sm:py-24 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between mb-8 text-xs font-mono text-[#8B7964]">
            <span>
              Showing {filteredProducts.length} of {PRODUCTS.length} solutions
            </span>
            <span>Click any card for technical specifications</span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center rounded-3xl bg-[#F3F0EA] border border-[#E6E0D6] space-y-4">
              <p className="text-lg font-medium text-[#1C1B19]">
                No matching products found
              </p>
              <p className="text-sm text-[#56493C]">
                Try clearing your search or selecting another product category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  handleCategoryChange('All');
                }}
                className="px-5 py-2.5 rounded-full bg-[#1C1B19] text-white text-sm font-medium cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.article
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                    onClick={() => setActiveProduct(product)}
                    className="group rounded-3xl overflow-hidden bg-white border border-[#E6E0D6] hover:border-[#6DA323]/60 hover:shadow-[0_24px_60px_-24px_rgba(28,27,25,0.16)] transition-all duration-300 flex flex-col cursor-pointer"
                  >
                    {/* Image Frame */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#1C1B19]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md font-mono text-[11px] font-medium text-[#1C1B19]">
                          {product.code}
                        </span>
                        {product.isEcoCertified && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#6DA323]/92 text-white text-[11px] font-medium">
                            <Leaf className="w-3 h-3" />
                            Eco
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-2.5">
                        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6DA323]">
                          {product.category}
                        </p>
                        <h2 className="text-xl font-medium text-[#1C1B19] group-hover:text-[#426616] transition-colors">
                          {product.name}
                        </h2>
                        <p className="text-sm text-[#56493C] line-clamp-3 leading-relaxed">
                          {product.description}
                        </p>
                      </div>

                      {/* Preview Specs */}
                      <div className="pt-4 border-t border-[#E6E0D6] flex items-center justify-between">
                        <div>
                          <p className="font-mono text-[10px] uppercase text-[#8B7964]">
                            {product.specs[2]?.label || 'Packaging'}
                          </p>
                          <p className="text-xs font-medium text-[#352E27]">
                            {product.specs[2]?.value || 'Commercial & Retail'}
                          </p>
                        </div>

                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1C1B19] group-hover:text-[#6DA323] transition-colors">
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

          {/* Custom Spec / Bulk Order Callout */}
          <Reveal className="mt-20">
            <div className="rounded-3xl p-8 sm:p-10 bg-[#1A2017] text-[#FAF9F6] flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8BC04A]">
                  Custom Formulations &amp; Bulk Supply
                </p>
                <h3 className="text-2xl font-light">
                  Need custom mineral mesh grading or project-specific batch pricing?
                </h3>
                <p className="text-sm text-[#B8B2A6]">
                  We partner directly with contractors, architects, animal feed producers,
                  and industrial buyers to supply tailored packaging and specifications.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6DA323] hover:bg-[#558418] text-white text-sm font-medium transition-colors shrink-0 self-start md:self-center"
              >
                <span>Request Custom Specification</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </PageTransition>
  );
};
