'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Layers,
  Leaf,
  X,
} from 'lucide-react';
import { ProductItem } from '@/data/products';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';
import { OptimizedImage } from './OptimizedImage';
import { lockSmoothScroll, unlockSmoothScroll } from './SmoothScrollProvider';

function getCutoutSrc(imagePath: string): string {
  const match = imagePath.match(/^\/images\/products\/([^/]+)\.(jpg|jpeg|png)$/i);
  if (!match) return imagePath;
  return `/images/products/cutouts/${match[1]}.png`;
}

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    lockSmoothScroll();
    window.addEventListener('keydown', onKeyDown);
    return () => {
      unlockSmoothScroll();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  const cutoutSrc = product ? getCutoutSrc(product.image) : '';

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-2.5 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#040A12]/82 backdrop-blur-md"
          />

          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
            className="relative z-10 w-full max-w-5xl bg-[#151515] text-white border border-white/15 shadow-[0_36px_90px_rgba(0,0,0,0.88)] overflow-hidden"
          >
            {/* Persistent Close Button Anchored Outside the Scrollable Inner Body */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-3.5 right-3.5 z-30 w-11 h-11 min-w-[44px] min-h-[44px] bg-[#080808]/90 hover:bg-[#FFD600] text-white hover:text-[#080808] border border-white/15 hover:border-[#FFD600] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div
              data-lenis-prevent
              className="max-h-[90dvh] overflow-y-auto grid grid-cols-1 md:grid-cols-12"
            >
              {/* Dark Studio Floating Cutout Stage */}
              <div className="md:col-span-5 relative min-h-[280px] md:min-h-full bg-gradient-to-b from-[#1B1B1B] via-[#121212] to-[#080808] flex flex-col items-center justify-between p-6 sm:p-8 md:border-r border-white/10">
                <div className="w-full flex items-center justify-between gap-2">
                  <span className="px-3 py-1 bg-white/[0.06] border border-white/12 font-mono text-[11px] tracking-[0.16em] text-white/90">
                    {product.code}
                  </span>
                  {product.isEcoCertified && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FFD600]/12 border border-[#FFD600]/35 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FFD600]">
                      <Leaf className="w-3 h-3" />
                      Eco-Engineered
                    </span>
                  )}
                </div>

                <div className="relative w-full flex-1 flex items-center justify-center my-6">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute w-[76%] h-[72%] rounded-full blur-3xl opacity-50"
                    style={{
                      background:
                        'radial-gradient(circle at center, rgba(255, 214, 0, 0.16) 0%, rgba(255, 107, 0, 0.08) 48%, transparent 74%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-1 w-[56%] h-6 rounded-full bg-black/85 blur-xl"
                  />
                  <OptimizedImage
                    src={cutoutSrc}
                    alt={product.name}
                    priority
                    darkSkeleton
                    wrapperClassName="relative z-10 w-full h-[240px] sm:h-[320px] flex items-center justify-center"
                    className="w-full h-full object-contain drop-shadow-[0_26px_36px_rgba(0,0,0,0.8)]"
                  />
                </div>

                <div className="w-full pt-4 border-t border-white/10 space-y-3">
                  <div className="flex items-center gap-2 text-white/75 text-xs font-light">
                    <Leaf className="w-3.5 h-3.5 text-[#FFD600] shrink-0" />
                    <span>Ecological Building Formulation</span>
                  </div>

                  {product.availableColors && product.availableColors.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                        Shades:
                      </span>
                      {product.availableColors.map((color) => (
                        <span
                          key={color.name}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/[0.05] border border-white/12 text-xs text-white/85"
                        >
                          <span
                            style={{ backgroundColor: color.hex }}
                            className="w-2.5 h-2.5 rounded-full border border-white/30"
                          />
                          {color.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Dark Editorial Specifications Panel */}
              <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 space-y-6 bg-[#151515]">
                <div className="pr-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FFD600]">
                    /// {product.category}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-white mt-2">
                    {product.name}
                  </h2>
                  <p className="font-editorial italic text-lg sm:text-xl text-white/60 mt-1">
                    {product.tagline}
                  </p>
                </div>

                <p className="text-sm text-white/70 leading-relaxed font-light">
                  {product.description}
                </p>

                {/* Technical Specs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 sm:p-5 bg-white/[0.03] border border-white/10">
                  {product.specs.map((spec) => (
                    <div key={spec.label}>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                        {spec.label}
                      </p>
                      <p className="text-xs sm:text-sm font-normal text-white/95 mt-0.5">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>

                {product.highlightsImage && (
                  <div className="overflow-hidden bg-white border border-white/15 p-2">
                    <img
                      src={product.highlightsImage}
                      alt={`${product.name} key feature badges`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                )}

                <div>
                  <h3 className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/45 mb-3">
                    Product Highlights
                  </h3>
                  <ul className="space-y-2.5">
                    {product.benefits.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm text-white/85 font-light"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#FFD600] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {product.achievableFinishes && product.achievableFinishes.length > 0 && (
                  <div>
                    <h3 className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/45 mb-2.5">
                      Achievable Finishes
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {product.achievableFinishes.map((finish) => (
                        <span
                          key={finish}
                          className="px-3 py-1 bg-[#FFD600]/10 border border-[#FFD600]/30 text-xs text-white/90"
                        >
                          {finish}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {product.applicationMethods && (
                  <div className="p-4 bg-white/[0.03] border border-white/10">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                      Application Methods
                    </p>
                    <p className="text-sm font-normal text-white/90 mt-1">
                      {product.applicationMethods}
                    </p>
                  </div>
                )}

                <div>
                  <h3 className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/45 mb-2.5 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#FF6B00]" />
                    Ideal Applications
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.applications.map((app) => (
                      <span
                        key={app}
                        className="px-3 py-1 bg-white/[0.04] border border-white/12 text-xs text-white/80"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                  <Link
                    href={`/contact?product=${encodeURIComponent(product.name)}`}
                    onClick={onClose}
                    className="inline-flex items-center justify-between gap-6 px-5 py-3 bg-[#FFD600] hover:bg-[#FF6B00] text-[#080808] hover:text-white text-sm font-semibold transition-all duration-250 group"
                  >
                    <span>Request Quote / Sample</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/brochures"
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-transparent hover:bg-white/[0.06] border border-white/12 text-white/85 hover:text-white text-sm font-medium transition-colors"
                  >
                    <FileText className="w-4 h-4 text-[#FFD600]" />
                    <span>Technical Brochure</span>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
