'use client';

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;
let scrollLockCount = 0;

/**
 * Reference-counted scroll lock that safely pauses both Lenis (desktop)
 * and native body scrolling (mobile/tablet) while modals or drawers are open.
 */
export function lockSmoothScroll(): void {
  if (typeof document === 'undefined') return;
  scrollLockCount += 1;
  if (scrollLockCount === 1) {
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('lenis-stopped');
    activeLenis?.stop();
  }
}

export function unlockSmoothScroll(): void {
  if (typeof document === 'undefined') return;
  scrollLockCount = Math.max(0, scrollLockCount - 1);
  if (scrollLockCount === 0) {
    document.body.style.overflow = '';
    document.documentElement.classList.remove('lenis-stopped');
    activeLenis?.start();
  }
}

/**
 * Scroll smoothly to a numeric Y offset, selector string, or HTMLElement,
 * delegating to Lenis when active and native scrollTo on touch/reduced-motion.
 */
export function smoothScrollTo(
  target: number | string | HTMLElement,
  options?: { immediate?: boolean; offset?: number }
): void {
  if (typeof window === 'undefined') return;

  if (activeLenis) {
    activeLenis.scrollTo(target, {
      immediate: options?.immediate ?? false,
      offset: options?.offset ?? 0,
    });
    return;
  }

  let top = 0;
  if (typeof target === 'number') {
    top = target;
  } else {
    const el =
      typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
    if (!el) return;
    top = el.getBoundingClientRect().top + window.scrollY;
  }

  top += options?.offset ?? 0;

  window.scrollTo({
    top: Math.max(0, top),
    behavior: options?.immediate ? 'auto' : 'smooth',
  });
}

export const SmoothScrollProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const pathname = usePathname();

  useEffect(() => {
    // Prevent iOS Safari / Android Chrome dynamic URL bar resize from jarring ScrollTrigger pins
    ScrollTrigger.config({
      ignoreMobileResize: true,
      limitCallbacks: true,
    });

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // On coarse touch devices (phones/tablets), let native OS momentum scrolling shine
    // while keeping GSAP ScrollTrigger synced cleanly with zero scroll-lock risk.
    const isTouchPrimary = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

    if (prefersReducedMotion || isTouchPrimary) {
      let resizeTimer: number | undefined;
      const handleRefresh = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
      };
      window.addEventListener('orientationchange', handleRefresh);
      window.addEventListener('load', handleRefresh);
      document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => {});

      const initTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
      return () => {
        window.clearTimeout(initTimer);
        window.clearTimeout(resizeTimer);
        window.removeEventListener('orientationchange', handleRefresh);
        window.removeEventListener('load', handleRefresh);
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    activeLenis = lenis;
    if (scrollLockCount > 0) {
      lenis.stop();
    }

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let resizeTimer: number | undefined;
    const handleRefresh = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 160);
    };

    window.addEventListener('load', handleRefresh);
    window.addEventListener('resize', handleRefresh, { passive: true });
    document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => {});

    const initialRefreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 320);

    return () => {
      window.clearTimeout(initialRefreshTimer);
      window.clearTimeout(resizeTimer);
      window.removeEventListener('load', handleRefresh);
      window.removeEventListener('resize', handleRefresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, []);

  useEffect(() => {
    // Ensure any stale modal scroll lock is released on route navigation
    if (scrollLockCount > 0) {
      scrollLockCount = 0;
      document.body.style.overflow = '';
      document.documentElement.classList.remove('lenis-stopped');
      activeLenis?.start();
    }

    smoothScrollTo(0, { immediate: true });
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 140);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return <>{children}</>;
};
