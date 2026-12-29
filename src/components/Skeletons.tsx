import React from 'react';

export const SkeletonBox: React.FC<{ className?: string; dark?: boolean }> = ({
  className = '',
  dark = true,
}) => (
  <div
    aria-hidden="true"
    className={`${dark ? 'skeleton-dark' : 'skeleton'} ${className}`}
  />
);

export const PageHeaderSkeleton: React.FC = () => (
  <section className="pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 bg-[#080808] border-b border-white/10">
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 space-y-5">
      <SkeletonBox dark className="h-5 w-48" />
      <div className="space-y-3 max-w-3xl">
        <SkeletonBox dark className="h-12 sm:h-16 w-4/5" />
        <SkeletonBox dark className="h-12 sm:h-16 w-3/5" />
      </div>
      <div className="space-y-2 pt-1 max-w-xl">
        <SkeletonBox dark className="h-4 w-full" />
        <SkeletonBox dark className="h-4 w-5/6" />
      </div>
    </div>
  </section>
);

export const HomeSkeleton: React.FC = () => (
  <div aria-busy="true" aria-label="Loading Home" className="bg-[#080808]">
    <section className="min-h-[100svh] pt-32 pb-16 bg-[#080808] flex items-center">
      <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-8 lg:px-14 space-y-6">
        <SkeletonBox dark className="h-5 w-64" />
        <div className="space-y-3 max-w-3xl">
          <SkeletonBox dark className="h-14 sm:h-20 w-4/5" />
          <SkeletonBox dark className="h-14 sm:h-20 w-3/4" />
          <SkeletonBox dark className="h-14 sm:h-20 w-2/3" />
        </div>
        <div className="flex flex-wrap gap-3 pt-4">
          <SkeletonBox dark className="h-11 w-36 sm:w-44" />
          <SkeletonBox dark className="h-11 w-36 sm:w-44" />
        </div>
      </div>
    </section>

    <section className="py-20 bg-[#080808] border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <SkeletonBox dark className="h-4 w-44" />
          <SkeletonBox dark className="h-12 w-4/5" />
          <SkeletonBox dark className="h-4 w-full" />
          <SkeletonBox dark className="h-4 w-11/12" />
        </div>
        <div className="lg:col-span-6">
          <SkeletonBox dark className="aspect-[16/12] w-full" />
        </div>
      </div>
    </section>
  </div>
);

export const ProductsSkeleton: React.FC = () => (
  <div aria-busy="true" aria-label="Loading Products" className="bg-[#080808]">
    <PageHeaderSkeleton />
    <section className="pb-16 sm:pb-24 bg-[#080808]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 space-y-10">
        <div className="-mt-9 p-4 bg-[#151515] border border-white/12 flex flex-col lg:flex-row justify-between gap-4">
          <div className="flex items-center gap-2 overflow-hidden">
            {Array.from({ length: 5 }).map((_, idx) => (
              <SkeletonBox key={idx} dark className="h-9 w-28 rounded-full shrink-0" />
            ))}
          </div>
          <SkeletonBox dark className="h-10 w-full lg:w-72 rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="overflow-hidden bg-[#151515] border border-white/10 flex flex-col"
            >
              <SkeletonBox dark className="aspect-[4/3.3] w-full" />
              <div className="p-6 space-y-3.5 border-t border-white/10">
                <SkeletonBox dark className="h-3 w-28" />
                <SkeletonBox dark className="h-6 w-3/4" />
                <SkeletonBox dark className="h-4 w-full" />
                <SkeletonBox dark className="h-4 w-5/6" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export const BrochuresSkeleton: React.FC = () => (
  <div aria-busy="true" aria-label="Loading Brochures" className="bg-[#080808]">
    <PageHeaderSkeleton />
    <section className="py-12 sm:py-20 bg-[#080808]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 grid grid-cols-1 md:grid-cols-2 gap-6">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="p-6 sm:p-8 bg-[#151515] border border-white/10 space-y-5"
          >
            <div className="flex items-center justify-between">
              <SkeletonBox dark className="w-12 h-12" />
              <SkeletonBox dark className="h-6 w-28" />
            </div>
            <div className="space-y-2.5">
              <SkeletonBox dark className="h-3.5 w-40" />
              <SkeletonBox dark className="h-6 w-4/5" />
              <SkeletonBox dark className="h-4 w-full" />
            </div>
            <div className="pt-5 border-t border-white/10 flex gap-3">
              <SkeletonBox dark className="h-10 w-40" />
              <SkeletonBox dark className="h-10 w-36" />
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export const CompanySkeleton: React.FC = () => (
  <div aria-busy="true" aria-label="Loading Company" className="bg-[#080808]">
    <PageHeaderSkeleton />
    <section className="py-16 sm:py-24 bg-[#080808] border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 space-y-5">
          <SkeletonBox dark className="h-9 w-3/4" />
          <SkeletonBox dark className="h-4 w-full" />
          <SkeletonBox dark className="h-4 w-11/12" />
          <SkeletonBox dark className="h-28 w-full" />
        </div>
        <div className="lg:col-span-6 space-y-5">
          <SkeletonBox dark className="aspect-[16/10] w-full" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SkeletonBox dark className="h-40" />
            <SkeletonBox dark className="h-40" />
          </div>
        </div>
      </div>
    </section>
  </div>
);

export const ContactSkeleton: React.FC = () => (
  <div aria-busy="true" aria-label="Loading Contact" className="bg-[#080808]">
    <PageHeaderSkeleton />
    <section className="py-12 sm:py-20 bg-[#080808]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5">
          <SkeletonBox dark className="h-[460px] w-full" />
        </div>
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-10 bg-[#151515] border border-white/10 space-y-6">
            <SkeletonBox dark className="h-7 w-52" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <SkeletonBox dark className="h-12" />
              <SkeletonBox dark className="h-12" />
              <SkeletonBox dark className="h-12" />
              <SkeletonBox dark className="h-12" />
            </div>
            <SkeletonBox dark className="h-28" />
            <SkeletonBox dark className="h-12 w-44" />
          </div>
        </div>
      </div>
    </section>
  </div>
);
