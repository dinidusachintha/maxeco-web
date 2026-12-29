'use client';

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return <>{children}</>;
};
