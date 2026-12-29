'use client';

import React, { useEffect, useRef, useState } from 'react';

interface OptimizedImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'loading'> {
  src: string;
  alt: string;
  priority?: boolean;
  darkSkeleton?: boolean;
  wrapperClassName?: string;
}

export const OptimizedImage: React.FC<OptimizedImageProps> = React.memo(({
  src,
  alt,
  priority = false,
  darkSkeleton = false,
  className = '',
  wrapperClassName = 'w-full h-full',
  ...rest
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const prevSrcRef = useRef(src);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (prevSrcRef.current !== src) {
      prevSrcRef.current = src;
      if (img?.complete && img.naturalWidth > 0) {
        setLoaded(true);
      } else {
        setLoaded(false);
      }
      return;
    }

    if (img?.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 z-0 ${darkSkeleton ? 'skeleton-dark' : 'skeleton'}`}
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`relative z-10 transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
        {...rest}
      />
    </div>
  );
});

OptimizedImage.displayName = 'OptimizedImage';
