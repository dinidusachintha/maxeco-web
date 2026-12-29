'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const ARCHITECTURAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Mobile-safe viewport trigger: `amount: 'some'` ensures tall elements on short
 * mobile viewports (e.g. 375x667) ALWAYS animate in and never remain stuck invisible.
 */
const SAFE_VIEWPORT = { once: true, amount: 'some' as const };

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 0.62,
  direction = 'up',
  distance = 24,
}) => {
  const offsets = {
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={SAFE_VIEWPORT}
      transition={{ duration, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* 1. Landing Curtain Reveal — crisp masked clip-path (no blur) */
export const LandingCurtainReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => (
  <motion.div
    initial={{
      opacity: 0,
      y: 22,
      clipPath: 'inset(0% 0% 100% 0%)',
    }}
    animate={{
      opacity: 1,
      y: 0,
      clipPath: 'inset(0% 0% 0% 0%)',
    }}
    transition={{ duration: 0.72, delay, ease: ARCHITECTURAL_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

/* 2. Crisp Scale-Lift Reveal — sharp geometric rise (no blur wash) */
export const BlurScaleReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 22, scale: 0.97 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={SAFE_VIEWPORT}
    transition={{ duration: 0.62, delay, ease: ARCHITECTURAL_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

/* 3. Horizontal Architectural Glide — left or right lateral slide */
export const HorizonSlideReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  from?: 'left' | 'right';
  delay?: number;
}> = ({ children, className = '', from = 'left', delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, x: from === 'left' ? -28 : 28 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={SAFE_VIEWPORT}
    transition={{ duration: 0.66, delay, ease: ARCHITECTURAL_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

/* 4. 3D Perspective Tilt Card Reveal — crisp architectural card unfold */
export const TiltCardReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 26, rotateX: 10, scale: 0.96 }}
    whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
    viewport={SAFE_VIEWPORT}
    transition={{
      duration: 0.64,
      delay,
      ease: ARCHITECTURAL_EASE,
    }}
    style={{ transformPerspective: 1000 }}
    className={className}
  >
    {children}
  </motion.div>
);

/* 5. Aperture Shutter Image Reveal — expanding geometric window mask (preserves crisp edges) */
export const ApertureImageReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => (
  <motion.div
    initial={{
      opacity: 0.15,
      clipPath: 'inset(6% 6% 6% 6%)',
      scale: 0.97,
    }}
    whileInView={{
      opacity: 1,
      clipPath: 'inset(0% 0% 0% 0%)',
      scale: 1,
    }}
    viewport={SAFE_VIEWPORT}
    transition={{ duration: 0.78, delay, ease: ARCHITECTURAL_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

/* 6. Scroll-Linked Elevation Container — crisp scroll scale (always full opacity) */
export const ScrollScaleContainer: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [22, 0]);

  return (
    <motion.div ref={ref} style={{ scale, y }} className={className}>
      {children}
    </motion.div>
  );
};

/* 7. Elastic Spring Pop — lively spring entrance for CTAs & stat tiles */
export const ElasticPopReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.93, y: 18 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    viewport={SAFE_VIEWPORT}
    transition={{
      type: 'spring',
      stiffness: 220,
      damping: 24,
      delay,
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerGroup: React.FC<{
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}> = ({ children, className = '', staggerDelay = 0.07 }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={SAFE_VIEWPORT}
    variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: staggerDelay,
        },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.56, ease: ARCHITECTURAL_EASE },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const DiagonalStaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, x: -18, y: 16, scale: 0.97 },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        transition: { duration: 0.58, ease: ARCHITECTURAL_EASE },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FFD600] to-[#FF6B00] origin-left z-[70] pointer-events-none"
    />
  );
};

export const ParallaxImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  darkSkeleton?: boolean;
}> = ({ src, alt, className = '', imgClassName = '', darkSkeleton = true }) => {
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div ref={ref} className={`overflow-hidden relative ${className}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 z-0 ${darkSkeleton ? 'skeleton-dark' : 'skeleton'}`}
        />
      )}
      <motion.img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        style={{ y, scale: 1.1 }}
        className={`relative z-10 w-full h-full object-cover will-change-transform transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
};

export const AnimatedCounter: React.FC<{
  target: number;
  suffix?: string;
  duration?: number;
}> = ({ target, suffix = '', duration = 1.4 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let startTime: number | null = null;
    let frameId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

/**
 * Opacity-only page transition: intentionally avoids CSS `transform` (`y`) on the
 * page root wrapper because any ancestor transform breaks `position: sticky` and
 * shifts GSAP ScrollTrigger `pin: true` calculations.
 */
export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
  >
    {children}
  </motion.div>
);
