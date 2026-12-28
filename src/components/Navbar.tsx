'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Company', path: '/company' },
  { label: 'Products', path: '/products' },
  { label: 'Brochures', path: '/brochures' },
  { label: 'Contact', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-300 px-3 sm:px-6 ${
          scrolled ? 'top-2 sm:top-3.5' : 'top-2.5 sm:top-5'
        }`}
      >
        <div
          className={`relative max-w-7xl mx-auto rounded-2xl sm:rounded-[28px] lg:rounded-full border transition-all duration-300 ${
            scrolled
              ? 'glass-nav-capsule-scrolled py-1.5 sm:py-2 px-3.5 sm:px-5'
              : 'glass-nav-capsule py-2 sm:py-2.5 px-3.5 sm:px-6'
          }`}
        >
          <div className="relative flex items-center justify-between gap-4">
            {/* Brand Logo */}
            <Link
              href="/"
              className="flex items-center shrink-0 rounded-xl px-1 py-0.5 transition-transform duration-200 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]"
              aria-label="Home"
            >
              <img
                src={COMPANY_INFO.logoPath}
                alt="Findo360 by AI Desk — Company Logo"
                className={`w-auto object-contain transition-all duration-300 ${
                  scrolled ? 'h-9 sm:h-10' : 'h-10 sm:h-11'
                }`}
              />
            </Link>

            {/* Center Precision Frosted Glass Navigation Dock */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-0.5 p-1.5 rounded-full border glass-dock-track"
            >
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.path === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.path);

                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`relative px-4 xl:px-5 py-2 rounded-full text-[13px] tracking-[0.04em] uppercase font-medium transition-colors duration-200 select-none ${
                      isActive
                        ? 'text-white'
                        : 'text-[#07172B] hover:bg-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="glass-nav-active-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#07172B] shadow-sm -z-10"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                      )}
                      {link.label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Action CTA & Mobile Toggle */}
            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#16A34A] hover:bg-[#07172B] text-white text-[13px] font-medium tracking-[0.02em] shadow-sm transition-colors duration-250 group"
              >
                <span>Inquire Now</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden w-11 h-11 rounded-full bg-white border border-[#E2E8F0] text-[#07172B] hover:border-[#16A34A] hover:text-[#16A34A] shadow-xs flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Toggle Navigation Menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Floating Glass Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 lg:hidden bg-[#040E1A]/45 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
              className="fixed inset-x-3 sm:inset-x-6 top-[74px] sm:top-[86px] z-50 lg:hidden max-h-[calc(100dvh-92px)] overflow-y-auto rounded-3xl glass-panel border border-[#E2E8F0]"
            >
              <nav className="p-4 sm:p-5 flex flex-col gap-1.5" aria-label="Mobile Navigation">
                {NAV_LINKS.map((link, idx) => {
                  const isActive =
                    link.path === '/'
                      ? pathname === '/'
                      : pathname.startsWith(link.path);

                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: idx * 0.04,
                        ease: ARCHITECTURAL_EASE,
                      }}
                    >
                      <Link
                        href={link.path}
                        className={`flex items-center justify-between py-3.5 px-4 rounded-2xl text-[15px] font-medium transition-colors ${
                          isActive
                            ? 'bg-[#07172B] text-white'
                            : 'text-[#07172B] hover:bg-[#F4F7FA]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          {isActive && (
                            <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
                          )}
                          {link.label}
                        </span>
                        <span
                          className={`font-mono text-xs ${
                            isActive ? 'text-[#22C55E]' : 'text-[#64748B]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}

                <div className="pt-3 mt-2 border-t border-[#E2E8F0]">
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#16A34A] hover:bg-[#07172B] text-white text-sm font-medium transition-colors"
                  >
                    <span>Request Consultation &amp; Samples</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
