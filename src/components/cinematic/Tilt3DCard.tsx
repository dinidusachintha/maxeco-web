'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export const Tilt3DCard: React.FC<Tilt3DCardProps> = React.memo(({
  children,
  className = '',
  maxTilt = 5,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [canTilt, setCanTilt] = useState(false);
  const [transformStyle, setTransformStyle] = useState(
    'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setCanTilt(finePointer.matches && !reduced.matches && window.innerWidth >= 1024);
    };
    update();
    finePointer.addEventListener('change', update);
    reduced.addEventListener('change', update);
    window.addEventListener('resize', update, { passive: true });
    return () => {
      finePointer.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!canTilt) return;
      const el = cardRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      const rotateY = (px - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - py) * maxTilt * 2;

      setTransformStyle(
        `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01, 1.01, 1.01)`
      );
      setGlare({ x: px * 100, y: py * 100, opacity: 1 });
    },
    [canTilt, maxTilt]
  );

  const handleMouseLeave = useCallback(() => {
    if (!canTilt) return;
    setTransformStyle(
      'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    );
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  }, [canTilt]);

  return (
    <div
      ref={cardRef}
      onMouseMove={canTilt ? handleMouseMove : undefined}
      onMouseLeave={canTilt ? handleMouseLeave : undefined}
      style={
        canTilt
          ? {
              transform: transformStyle,
              transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
              willChange: 'transform',
            }
          : undefined
      }
      className={`relative ${className}`}
    >
      {canTilt && (
        <div
          aria-hidden="true"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(520px circle at ${glare.x}% ${glare.y}%, rgba(255, 214, 0, 0.12), rgba(255, 107, 0, 0.05) 38%, transparent 72%)`,
            transition: 'opacity 300ms ease',
          }}
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
        />
      )}
      {children}
    </div>
  );
});

Tilt3DCard.displayName = 'Tilt3DCard';
