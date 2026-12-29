'use client';

import React, { useCallback, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageTransition } from '@/components/MotionPrimitives';
import { ProductCarousel } from '@/components/ProductCarousel';
import { CinematicHeroSection } from '@/components/cinematic/CinematicHeroSection';
import { AboutParallaxSection } from '@/components/cinematic/AboutParallaxSection';
import { ServicesStackSection } from '@/components/cinematic/ServicesStackSection';
import { HorizontalProjectsSection } from '@/components/cinematic/HorizontalProjectsSection';
import { ConstructionProcessSection } from '@/components/cinematic/ConstructionProcessSection';
import { ArchitecturalGallerySection } from '@/components/cinematic/ArchitecturalGallerySection';
import { CinematicContactSection } from '@/components/cinematic/CinematicContactSection';
import { PRODUCTS, ProductItem } from '@/data/products';

const ProductModal = dynamic(
  () => import('@/components/ProductModal').then((m) => m.ProductModal),
  { ssr: false }
);

export const HomeClient: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const hasFeaturedProducts = useMemo(() => PRODUCTS.some((p) => p.featured), []);
  const handleCloseModal = useCallback(() => setSelectedProduct(null), []);

  return (
    <PageTransition>
      {/* A. Full-Screen Architectural Video Hero with Scroll-Controlled Camera Zoom & Curtain Shift */}
      <CinematicHeroSection />

      {/* B. About Section — Multi-Speed Parallax, Expanding Clip-Path Mask & 3D Shift */}
      <AboutParallaxSection />

      {/* C. Services Section — Sticky 3D Stacking Cards with Mouse Tilt */}
      <ServicesStackSection />

      {/* D. Projects Section — Unified Pinned Horizontal Scroll Gallery (Desktop, Tablet & Mobile) */}
      <HorizontalProjectsSection />

      {/* E. Construction Process — 4-Stage Sticky Storytelling (Foundation → Completed Modern House) */}
      <ConstructionProcessSection />

      {/* Signature Solutions — Full-Width Floating Glassmorphism Product Presentation */}
      {hasFeaturedProducts && (
        <section
          id="signature-solutions"
          className="relative z-30 pt-16 sm:pt-24 lg:pt-28 bg-[#080808] text-white border-t border-white/10 overflow-hidden"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 mb-8 sm:mb-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2.5 sm:gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#FFD600]">
                  <span>/// MATERIALS</span>
                  <span className="w-6 sm:w-8 h-px bg-[#FF6B00]" />
                  <span>SIGNATURE SOLUTIONS</span>
                </div>
                <h2 className="text-fluid-section font-normal text-white">
                  Engineered for every{' '}
                  <span className="block text-[#FFD600]">
                    architectural surface.
                  </span>
                </h2>
              </div>

              <Link
                href="/products"
                className="min-h-[40px] sm:min-h-[48px] self-start sm:self-auto inline-flex items-center justify-between gap-4 sm:gap-7 px-4 py-2 sm:px-5 sm:py-3 bg-[#151515] hover:bg-[#1E1E1E] active:scale-[0.98] border border-white/12 hover:border-[#FFD600]/60 text-white text-xs sm:text-sm font-medium transition-all duration-250 group"
              >
                <span>Explore Catalogue</span>
                <span className="w-6 h-6 sm:w-7 sm:h-7 border border-[#FFD600]/80 group-hover:bg-[#FFD600] text-[#FFD600] group-hover:text-[#080808] flex items-center justify-center transition-colors shrink-0">
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-250 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </div>
          </div>

          <ProductCarousel onSelectProduct={setSelectedProduct} />
        </section>
      )}

      {/* F. Architectural Gallery — Asymmetrical Clip-Path Reveals & 3D Depth */}
      <ArchitecturalGallerySection />

      {/* G. Contact Section — Full-Screen Cinematic Ending & Footer Transition */}
      <CinematicContactSection />

      <ProductModal product={selectedProduct} onClose={handleCloseModal} />
    </PageTransition>
  );
};
