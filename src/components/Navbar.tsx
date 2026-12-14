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

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 px-3 sm:px-6 ${
          scrolled ? 'top-2.5 sm:top-3.5' : 'top-3.5 sm:top-5'
        }`}
      >
        <div
          className={`relative max-w-7xl mx-auto rounded-[28px] lg:rounded-full border transition-all duration-500 ${
            scrolled
              ? 'glass-nav-capsule-scrolled border-white/75 py-2 px-4 sm:px-5'
              : 'glass-nav-capsule border-white/60 py-2.5 px-4 sm:px-6'
          }`}
        >
          {/* Specular Top Light Catch */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/95 to-transparent"
          />

          {/* Subtle Eco Glass Refraction Glow */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-16 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#6DA323]/30 to-transparent"
          />

          <div className="relative flex items-center justify-between gap-4">
            {/* Brand Logo */}
            <Link
              href="/"
              className="flex items-center shrink-0 rounded-2xl px-1.5 py-0.5 transition-transform duration-300 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6DA323]"
              aria-label="Maxeco — Home"
            >
              <img
                src={COMPANY_INFO.logoPath}
                alt="Maxeco — Luxurious ecological building solutions"
                className={`w-auto object-contain drop-shadow-[0_1px_1px_rgba(255,255,255,0.65)] transition-all duration-300 ${
                  scrolled ? 'h-9 sm:h-10' : 'h-10 sm:h-11'
                }`}
              />
            </Link>

            {/* Center Frosted Glass Navigation Dock */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-0.5 p-1.5 rounded-full border border-white/70 glass-dock-track"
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
                    className={`relative px-4 xl:px-5 py-2 rounded-full text-[13px] tracking-[0.04em] uppercase font-medium transition-colors duration-250 select-none ${
                      isActive
                        ? 'text-[#FAF9F6]'
                        : 'text-[#352E27]/85 hover:text-[#181A16] hover:bg-white/55'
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
                        className="absolute inset-0 rounded-full bg-gradient-to-b from-[#232720] to-[#141712] shadow-[0_6px_18px_-5px_rgba(20,23,18,0.6),inset_0_1px_0_rgba(255,255,255,0.18)] -z-10"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8BC04A] shadow-[0_0_8px_#8BC04A]" />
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
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#77B128] to-[#5F921C] hover:from-[#6DA323] hover:to-[#4F7B15] text-white text-[13px] font-medium tracking-[0.02em] shadow-[0_10px_24px_-8px_rgba(109,163,35,0.65),inset_0_1px_0_rgba(255,255,255,0.35)] border border-[#8BC04A]/40 transition-all duration-300 group"
              >
                <span>Inquire Now</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden w-10 h-10 rounded-full bg-white/60 hover:bg-white/85 border border-white/75 text-[#1C1B19] hover:text-[#6DA323] shadow-sm flex items-center justify-center transition-all cursor-pointer"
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
              className="fixed inset-0 z-40 lg:hidden bg-[#141612]/35 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.98 }}
              transition={{ duration: 0.32, ease: ARCHITECTURAL_EASE }}
              className="fixed inset-x-3 sm:inset-x-6 top-[84px] z-50 lg:hidden rounded-3xl glass-panel border border-white/75 overflow-hidden"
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
                        delay: idx * 0.045,
                        ease: ARCHITECTURAL_EASE,
                      }}
                    >
                      <Link
                        href={link.path}
                        className={`flex items-center justify-between py-3.5 px-4 rounded-2xl text-[15px] font-medium transition-all ${
                          isActive
                            ? 'bg-[#181A16] text-[#FAF9F6] shadow-md'
                            : 'text-[#352E27] hover:bg-white/70'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          {isActive && (
                            <span className="w-2 h-2 rounded-full bg-[#8BC04A]" />
                          )}
                          {link.label}
                        </span>
                        <span
                          className={`font-mono text-xs ${
                            isActive ? 'text-[#8BC04A]' : 'text-[#8B7964]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}

                <div className="pt-3 mt-2 border-t border-[#D1C7B8]/50">
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-gradient-to-r from-[#77B128] to-[#5F921C] text-white text-sm font-medium shadow-[0_10px_24px_-8px_rgba(109,163,35,0.6)]"
                  >
                    <span>Request Consultation & Samples</span>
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
