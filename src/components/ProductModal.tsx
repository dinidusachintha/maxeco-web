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
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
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
            className="absolute inset-0 bg-[#141612]/70 backdrop-blur-sm"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF9F6] border border-[#E6E0D6] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-[#1C1B19] hover:text-white text-[#1C1B19] shadow-md flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Image Panel */}
              <div className="md:col-span-5 relative min-h-[240px] md:min-h-full bg-[#1C1B19]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15" />
                <div className="absolute bottom-5 left-5 right-5 space-y-2">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/90 text-[#1C1B19] font-mono text-[11px] font-medium">
                    {product.code}
                  </span>
                  <div className="flex items-center gap-1.5 text-[#CCE5AA] text-xs font-medium">
                    <Leaf className="w-3.5 h-3.5" />
                    <span>Ecological Building Formulation</span>
                  </div>
                </div>
              </div>

              {/* Specifications Panel */}
              <div className="md:col-span-7 p-6 sm:p-8 space-y-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#6DA323]">
                    {product.category}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-medium text-[#1C1B19] mt-1">
                    {product.name}
                  </h2>
                  <p className="font-editorial italic text-lg text-[#8B7964] mt-0.5">
                    {product.tagline}
                  </p>
                </div>

                <p className="text-sm text-[#56493C] leading-relaxed">
                  {product.description}
                </p>

                {/* Technical Specs Grid */}
                <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-[#F3F0EA] border border-[#E6E0D6]">
                  {product.specs.map((spec) => (
                    <div key={spec.label}>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8B7964]">
                        {spec.label}
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-[#1C1B19] mt-0.5">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Benefits */}
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#8B7964] mb-3">
                    Key Advantages
                  </h3>
                  <ul className="space-y-2">
                    {product.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-[#352E27]">
                        <CheckCircle2 className="w-4 h-4 text-[#6DA323] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Applications */}
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#8B7964] mb-2.5 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#6DA323]" />
                    Ideal Applications
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.applications.map((app) => (
                      <span
                        key={app}
                        className="px-3 py-1 rounded-full bg-white border border-[#E6E0D6] text-xs text-[#56493C]"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-[#E6E0D6] flex flex-wrap gap-3">
                  <Link
                    href={`/contact?product=${encodeURIComponent(product.name)}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6DA323] hover:bg-[#558418] text-white text-sm font-medium transition-colors"
                  >
                    <span>Request Quote / Sample</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/brochures"
                    onClick={onClose}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D1C7B8] hover:border-[#1C1B19] text-[#1C1B19] text-sm font-medium transition-colors"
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
