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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#040E1A]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.32, ease: ARCHITECTURAL_EASE }}
            className="relative z-10 w-full max-w-4xl max-h-[92dvh] sm:max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#E2E8F0] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="sticky sm:absolute top-3 right-3 sm:top-4 sm:right-4 float-right sm:float-none mr-3 mt-3 sm:m-0 z-20 w-10 h-10 rounded-full bg-white hover:bg-[#07172B] hover:text-white text-[#07172B] border border-[#E2E8F0] shadow-sm flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 clear-both sm:clear-none">
              {/* Studio Product Stage */}
              <div className="md:col-span-5 relative min-h-[240px] md:min-h-full bg-[#F4F7FA] flex flex-col items-center justify-center p-5 sm:p-6">
                <OptimizedImage
                  src={product.image}
                  alt={product.name}
                  priority
                  wrapperClassName="w-full h-[250px] sm:h-[340px] rounded-2xl flex items-center justify-center"
                  className="w-full h-full object-contain"
                />
                <div className="w-full mt-5 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#07172B] text-white font-mono text-[11px] font-medium">
                    {product.code}
                  </span>
                  <div className="flex items-center gap-1.5 text-[#07172B] text-xs font-medium">
                    <Leaf className="w-3.5 h-3.5 text-[#16A34A]" />
                    <span>Ecological Building Formulation</span>
                  </div>
                </div>
                {product.availableColors && product.availableColors.length > 0 && (
                  <div className="w-full mt-3 flex items-center gap-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
                      Colours:
                    </span>
                    <div className="flex items-center gap-2">
                      {product.availableColors.map((color) => (
                        <span
                          key={color.name}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E2E8F0] text-xs font-medium text-[#07172B]"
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
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#16A34A]">
                    {product.category}
                  </p>
                  <h2 className="text-xl sm:text-3xl font-medium text-[#07172B] mt-1">
                    {product.name}
                  </h2>
                  <p className="font-editorial italic text-lg sm:text-xl text-[#475569] mt-0.5">
                    {product.tagline}
                  </p>
                </div>

                <p className="text-sm text-[#475569] leading-relaxed">
                  {product.description}
                </p>

                {/* Technical Specs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-[#F4F7FA] border border-[#E2E8F0]">
                  {product.specs.map((spec) => (
                    <div key={spec.label}>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
                        {spec.label}
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-[#07172B] mt-0.5">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>

                {product.highlightsImage && (
                  <div className="rounded-2xl overflow-hidden bg-white border border-[#E2E8F0] p-2.5">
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
                  <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#64748B] mb-3">
                    Product Highlights
                  </h3>
                  <ul className="space-y-2">
                    {product.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-[#07172B]">
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {product.achievableFinishes && product.achievableFinishes.length > 0 && (
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#64748B] mb-2.5">
                      Achievable Finishes
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {product.achievableFinishes.map((finish) => (
                        <span
                          key={finish}
                          className="px-3 py-1 rounded-full bg-[#ECFDF3] border border-[#BBF7D0] text-xs font-medium text-[#07172B]"
                        >
                          {finish}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {product.applicationMethods && (
                  <div className="p-4 rounded-2xl bg-[#F4F7FA] border border-[#E2E8F0]">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
                      Application Methods
                    </p>
                    <p className="text-sm font-medium text-[#07172B] mt-1">
                      {product.applicationMethods}
                    </p>
                  </div>
                )}

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#64748B] mb-2.5 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#16A34A]" />
                    Ideal Applications
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.applications.map((app) => (
                      <span
                        key={app}
                        className="px-3 py-1 rounded-full bg-white border border-[#E2E8F0] text-xs text-[#07172B]"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:flex-wrap gap-3">
                  <Link
                    href={`/contact?product=${encodeURIComponent(product.name)}`}
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full bg-[#16A34A] hover:bg-[#07172B] text-white text-sm font-medium transition-colors"
                  >
                    <span>Request Quote / Sample</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/brochures"
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full bg-[#F4F7FA] border border-[#CBD5E1] hover:border-[#07172B] text-[#07172B] text-sm font-medium transition-colors"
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
