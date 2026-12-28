'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BlurScaleReveal } from '@/components/MotionPrimitives';

export const ArchitecturalVideoSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;

    const attemptPlay = () => {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay fallback handled silently; muted + playsInline satisfies browser policies
        });
      }
    };

    if (video.readyState >= 2) {
      setIsReady(true);
      attemptPlay();
    } else {
      attemptPlay();
    }
  }, []);

  return (
    <section
      aria-label="Architectural Villa Showcase"
      className="relative w-full bg-[#070B10] border-t border-white/10 overflow-hidden"
    >
      <div className="relative w-full h-[58vh] min-h-[380px] sm:h-[68vh] sm:min-h-[500px] lg:h-[82vh] lg:min-h-[620px] max-h-[860px] overflow-hidden bg-[#070B10]">
        {/* Shimmer skeleton until video frames are ready */}
        {!isReady && (
          <div
            aria-hidden="true"
            className="absolute inset-0 z-10 skeleton-dark"
          />
        )}

        {/* Auto-playing continuous architectural film — strictly no pause/playback controls */}
        <video
          ref={videoRef}
          src="/videos/luxury-villa-architecture.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          controls={false}
          controlsList="nodownload noplaybackrate nofullscreen"
          onLoadedData={() => setIsReady(true)}
          onCanPlay={() => setIsReady(true)}
          className={`w-full h-full object-cover object-center pointer-events-none select-none transition-opacity duration-700 ${
            isReady ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Subtle edge-only vignettes so the villa architecture remains crisp and unobstructed */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0B0F14]/80 via-[#0B0F14]/25 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#070B10]/90 via-[#070B10]/35 to-transparent"
        />

        {/* Minimal editorial bottom bar */}
        <div className="absolute inset-x-0 bottom-0 z-20">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 pb-7 sm:pb-10 lg:pb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <BlurScaleReveal>
              <div className="space-y-2 max-w-xl">
                <div className="inline-flex items-center gap-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#22C55E]">
                  <span>///</span>
                  <span>ARCHITECTURAL SHOWCASE</span>
                </div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-[-0.02em] text-white leading-tight">
                  Designed for{' '}
                  <span className="font-editorial italic text-white/95">
                    contemporary luxury architecture
                  </span>
                </h3>
              </div>
            </BlurScaleReveal>

            <BlurScaleReveal delay={0.12}>
              <Link
                href="/products"
                className="inline-flex items-center justify-between gap-6 px-5 py-3 bg-[#070B10]/65 backdrop-blur-md hover:bg-white/[0.12] border border-white/15 text-white text-sm font-medium transition-all duration-250 group self-start sm:self-auto"
              >
                <span>View Surface Systems</span>
                <span className="w-7 h-7 border border-[#22C55E]/80 group-hover:bg-[#22C55E] text-[#22C55E] group-hover:text-[#040E1A] flex items-center justify-center transition-colors">
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-250 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </BlurScaleReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
