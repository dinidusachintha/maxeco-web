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
  duration = 0.65,
  direction = 'up',
  distance = 28,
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
      viewport={{ once: true, amount: 0.15 }}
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
      y: 26,
      clipPath: 'inset(0% 0% 100% 0%)',
    }}
    animate={{
      y: 0,
      clipPath: 'inset(0% 0% 0% 0%)',
    }}
    transition={{ duration: 0.78, delay, ease: ARCHITECTURAL_EASE }}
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
    initial={{ opacity: 0, y: 26, scale: 0.96 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.16 }}
    transition={{ duration: 0.68, delay, ease: ARCHITECTURAL_EASE }}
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
    initial={{ opacity: 0, x: from === 'left' ? -48 : 48 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, amount: 0.16 }}
    transition={{ duration: 0.72, delay, ease: ARCHITECTURAL_EASE }}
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
    initial={{ opacity: 0, y: 34, rotateX: 14, scale: 0.95 }}
    whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{
      duration: 0.68,
      delay,
      ease: ARCHITECTURAL_EASE,
    }}
    style={{ transformPerspective: 1000 }}
    className={className}
  >
    {children}
  </motion.div>
);

/* 5. Aperture Shutter Image Reveal — expanding geometric window mask */
export const ApertureImageReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => (
  <motion.div
    initial={{
      clipPath: 'inset(10% 10% 10% 10% round 28px)',
      scale: 0.96,
    }}
    whileInView={{
      clipPath: 'inset(0% 0% 0% 0% round 24px)',
      scale: 1,
    }}
    viewport={{ once: true, amount: 0.18 }}
    transition={{ duration: 0.88, delay, ease: ARCHITECTURAL_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

/* 6. Scroll-Linked Elevation Container — crisp scroll scale (always full opacity, no fade) */
export const ScrollScaleContainer: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [28, 0]);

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
    initial={{ opacity: 0, scale: 0.9, y: 22 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    viewport={{ once: true, amount: 0.18 }}
    transition={{
      type: 'spring',
      stiffness: 210,
      damping: 22,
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
}> = ({ children, className = '', staggerDelay = 0.08 }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.12 }}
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
      hidden: { opacity: 0, y: 22 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: ARCHITECTURAL_EASE },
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
      hidden: { opacity: 0, x: -24, y: 18, scale: 0.96 },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        transition: { duration: 0.64, ease: ARCHITECTURAL_EASE },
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
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#16A34A] origin-left z-[70] pointer-events-none"
    />
  );
};

export const ParallaxImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}> = ({ src, alt, className = '', imgClassName = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div ref={ref} className={`overflow-hidden relative ${className}`}>
      {!loaded && <div aria-hidden="true" className="absolute inset-0 skeleton z-0" />}
      <motion.img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        style={{ y, scale: 1.12 }}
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
  const inView = useInView(ref, { once: true, amount: 0.4 });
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

export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
  >
    {children}
  </motion.div>
);
