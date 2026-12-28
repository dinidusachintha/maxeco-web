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
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-2.5 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0E3B25]/60 backdrop-blur-sm"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.32, ease: ARCHITECTURAL_EASE }}
            className="relative z-10 w-full max-w-4xl max-h-[92dvh] sm:max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#D8E6DC] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="sticky sm:absolute top-3 right-3 sm:top-4 sm:right-4 float-right sm:float-none mr-3 mt-3 sm:m-0 z-20 w-10 h-10 rounded-full bg-white hover:bg-[#0E3B25] hover:text-white text-[#0E3B25] border border-[#D8E6DC] shadow-sm flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 clear-both sm:clear-none">
              {/* Image Panel */}
              <div className="md:col-span-5 relative min-h-[240px] md:min-h-full bg-[#F6F9F6] flex flex-col items-center justify-center p-5 sm:p-6">
                <OptimizedImage
                  src={product.image}
                  alt={product.name}
                  priority
                  wrapperClassName="w-full h-[250px] sm:h-[340px] rounded-2xl flex items-center justify-center"
                  className="w-full h-full object-contain"
                />
                <div className="w-full mt-5 pt-4 border-t border-[#D8E6DC] flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-block px-3 py-1 rounded-full bg-white border border-[#D8E6DC] text-[#0E3B25] font-mono text-[11px] font-medium">
                    {product.code}
                  </span>
                  <div className="flex items-center gap-1.5 text-[#0E3B25] text-xs font-medium">
                    <Leaf className="w-3.5 h-3.5 text-[#3FA34D]" />
                    <span>Ecological Building Formulation</span>
                  </div>
                </div>
                {product.availableColors && product.availableColors.length > 0 && (
                  <div className="w-full mt-3 flex items-center gap-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4A6155]">
                      Colours:
                    </span>
                    <div className="flex items-center gap-2">
                      {product.availableColors.map((color) => (
                        <span
                          key={color.name}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#D8E6DC] text-xs font-medium text-[#0E3B25]"
                        >
                          <span
                            style={{ backgroundColor: color.hex }}
                            className="w-3 h-3 rounded-full border border-black/20"
                          />
                          {color.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Specifications Panel */}
              <div className="md:col-span-7 p-5 sm:p-8 space-y-5 sm:space-y-6 bg-white">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#3FA34D]">
                    {product.category}
                  </p>
                  <h2 className="text-xl sm:text-3xl font-medium text-[#0E3B25] mt-1">
                    {product.name}
                  </h2>
                  <p className="font-editorial italic text-base sm:text-lg text-[#3FA34D] mt-0.5">
                    {product.tagline}
                  </p>
                </div>

                <p className="text-sm text-[#4A6155] leading-relaxed">
                  {product.description}
                </p>

                {/* Technical Specs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-[#F6F9F6] border border-[#D8E6DC]">
                  {product.specs.map((spec) => (
                    <div key={spec.label}>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4A6155]">
                        {spec.label}
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-[#0E3B25] mt-0.5">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Highlights Icon Strip */}
                {product.highlightsImage && (
                  <div className="rounded-2xl overflow-hidden bg-white border border-[#D8E6DC] p-2.5">
                    <img
                      src={product.highlightsImage}
                      alt={`${product.name} key feature badges`}
                      className="w-full h-auto object-contain"
                    />
                  </div>
                )}

                {/* Benefits */}
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#4A6155] mb-3">
                    Product Highlights
                  </h3>
                  <ul className="space-y-2">
                    {product.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-[#0E3B25]">
                        <CheckCircle2 className="w-4 h-4 text-[#3FA34D] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Achievable Finishes (optional) */}
                {product.achievableFinishes && product.achievableFinishes.length > 0 && (
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#4A6155] mb-2.5">
                      Achievable Finishes
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {product.achievableFinishes.map((finish) => (
                        <span
                          key={finish}
                          className="px-3 py-1 rounded-full bg-[#EAF5EC] border border-[#D8E6DC] text-xs font-medium text-[#0E3B25]"
                        >
                          {finish}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Application Methods (optional) */}
                {product.applicationMethods && (
                  <div className="p-4 rounded-2xl bg-[#F6F9F6] border border-[#D8E6DC]">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4A6155]">
                      Application Methods
                    </p>
                    <p className="text-sm font-medium text-[#0E3B25] mt-1">
                      {product.applicationMethods}
                    </p>
                  </div>
                )}

                {/* Applications */}
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#4A6155] mb-2.5 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#3FA34D]" />
                    Ideal Applications
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.applications.map((app) => (
                      <span
                        key={app}
                        className="px-3 py-1 rounded-full bg-white border border-[#D8E6DC] text-xs text-[#0E3B25]"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-[#D8E6DC] flex flex-col sm:flex-row sm:flex-wrap gap-3">
                  <Link
                    href={`/contact?product=${encodeURIComponent(product.name)}`}
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full bg-[#3FA34D] hover:bg-[#0E3B25] text-white text-sm font-medium transition-colors"
                  >
                    <span>Request Quote / Sample</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/brochures"
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full bg-white border border-[#D8E6DC] hover:border-[#0E3B25] text-[#0E3B25] text-sm font-medium transition-colors"
                  >
                    <FileText className="w-4 h-4" />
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
