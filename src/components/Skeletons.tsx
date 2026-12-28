import React from 'react';

export const SkeletonBox: React.FC<{ className?: string; dark?: boolean }> = ({
  className = '',
  dark = false,
}) => (
  <div
    aria-hidden="true"
    className={`${dark ? 'skeleton-dark' : 'skeleton'} ${className}`}
  />
);

export const PageHeaderSkeleton: React.FC = () => (
  <section className="pt-28 sm:pt-36 lg:pt-40 pb-12 sm:pb-16 bg-[#E9F3EC] border-b border-[#D3E5D8]">
    <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-5 max-w-3xl">
      <SkeletonBox className="h-7 w-44 rounded-full" />
      <div className="space-y-3">
        <SkeletonBox className="h-10 sm:h-14 w-4/5 rounded-2xl" />
        <SkeletonBox className="h-10 sm:h-14 w-3/5 rounded-2xl" />
      </div>
      <div className="space-y-2 pt-1">
        <SkeletonBox className="h-4 w-full max-w-xl rounded-lg" />
        <SkeletonBox className="h-4 w-5/6 max-w-lg rounded-lg" />
      </div>
    </div>
  </section>
);

export const ProductCardSkeleton: React.FC = () => (
  <div className="rounded-3xl overflow-hidden bg-white border border-[#D8E6DC] flex flex-col">
    <SkeletonBox className="aspect-[4/3] w-full" />
    <div className="p-5 sm:p-6 space-y-4">
      <div className="space-y-2.5">
        <SkeletonBox className="h-3.5 w-28 rounded-full" />
        <SkeletonBox className="h-6 w-3/4 rounded-lg" />
        <SkeletonBox className="h-4 w-full rounded-lg" />
        <SkeletonBox className="h-4 w-5/6 rounded-lg" />
      </div>
      <div className="pt-4 border-t border-[#D8E6DC] flex items-center justify-between">
        <div className="space-y-1.5">
          <SkeletonBox className="h-3 w-16 rounded" />
          <SkeletonBox className="h-4 w-24 rounded" />
        </div>
        <SkeletonBox className="h-4 w-24 rounded-full" />
      </div>
    </div>
  </div>
);

export const HomeSkeleton: React.FC = () => (
  <div aria-busy="true" aria-label="Loading Home">
    {/* Hero Skeleton */}
    <section className="min-h-[92vh] pt-28 sm:pt-36 pb-16 bg-[#181A16] flex items-center">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 space-y-6">
        <SkeletonBox dark className="h-7 w-56 rounded-full" />
        <div className="space-y-3 max-w-2xl">
          <SkeletonBox dark className="h-12 sm:h-16 w-4/5 rounded-2xl" />
          <SkeletonBox dark className="h-12 sm:h-16 w-3/5 rounded-2xl" />
        </div>
        <div className="space-y-2 max-w-xl">
          <SkeletonBox dark className="h-4 w-full rounded-lg" />
          <SkeletonBox dark className="h-4 w-4/5 rounded-lg" />
        </div>
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <SkeletonBox dark className="h-12 w-full sm:w-44 rounded-full" />
          <SkeletonBox dark className="h-12 w-full sm:w-40 rounded-full" />
        </div>
      </div>
    </section>

    {/* Overview Split Skeleton */}
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <SkeletonBox className="h-7 w-36 rounded-full" />
          <SkeletonBox className="h-10 w-4/5 rounded-xl" />
          <SkeletonBox className="h-4 w-full rounded-lg" />
          <SkeletonBox className="h-4 w-11/12 rounded-lg" />
          <SkeletonBox className="h-4 w-4/5 rounded-lg" />
          <SkeletonBox className="h-11 w-44 rounded-full mt-2" />
        </div>
        <div className="lg:col-span-6">
          <SkeletonBox className="aspect-[4/3] w-full rounded-3xl" />
        </div>
      </div>
    </section>

    {/* Signature Solutions Skeleton */}
    <section className="py-16 sm:py-24 bg-[#E9F3EC] border-y border-[#D3E5D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <SkeletonBox className="h-12 w-full sm:w-96 rounded-2xl" />
          <div className="flex gap-2">
            <SkeletonBox className="h-10 w-24 rounded-full" />
            <SkeletonBox className="h-10 w-10 rounded-full" />
            <SkeletonBox className="h-10 w-10 rounded-full" />
          </div>
        </div>
        <div className="rounded-3xl overflow-hidden bg-white border border-[#D3E5D8] grid grid-cols-1 lg:grid-cols-12">
          <SkeletonBox className="lg:col-span-6 min-h-[340px]" />
          <div className="lg:col-span-6 p-8 space-y-4">
            <SkeletonBox className="h-4 w-32 rounded-full" />
            <SkeletonBox className="h-8 w-3/4 rounded-xl" />
            <SkeletonBox className="h-4 w-full rounded-lg" />
            <SkeletonBox className="h-4 w-5/6 rounded-lg" />
            <SkeletonBox className="h-11 w-44 rounded-full mt-6" />
          </div>
        </div>
      </div>
    </section>
  </div>
);

export const ProductsSkeleton: React.FC = () => (
  <div aria-busy="true" aria-label="Loading Products">
    <PageHeaderSkeleton />
    <section className="bg-white border-b border-[#D8E6DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-hidden">
          {Array.from({ length: 5 }).map((_, idx) => (
            <SkeletonBox key={idx} className="h-9 w-28 rounded-full shrink-0" />
          ))}
        </div>
        <SkeletonBox className="h-10 w-full lg:w-72 rounded-full" />
      </div>
    </section>
    <section className="py-12 sm:py-20 bg-[#F4F8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {Array.from({ length: 6 }).map((_, idx) => (
            <ProductCardSkeleton key={idx} />
          ))}
        </div>
      </div>
    </section>
  </div>
);

export const BrochuresSkeleton: React.FC = () => (
  <div aria-busy="true" aria-label="Loading Brochures">
    <PageHeaderSkeleton />
    <section className="bg-white border-b border-[#D8E6DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-hidden">
          {Array.from({ length: 4 }).map((_, idx) => (
            <SkeletonBox key={idx} className="h-9 w-32 rounded-full shrink-0" />
          ))}
        </div>
        <SkeletonBox className="h-10 w-full lg:w-72 rounded-full" />
      </div>
    </section>
    <section className="py-12 sm:py-20 bg-[#F4F8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="p-6 sm:p-8 rounded-3xl bg-white border border-[#D8E6DC] space-y-5"
          >
            <div className="flex items-center justify-between">
              <SkeletonBox className="w-12 h-12 rounded-2xl" />
              <SkeletonBox className="h-6 w-28 rounded-full" />
            </div>
            <div className="space-y-2.5">
              <SkeletonBox className="h-3.5 w-40 rounded-full" />
              <SkeletonBox className="h-6 w-4/5 rounded-lg" />
              <SkeletonBox className="h-4 w-full rounded-lg" />
              <SkeletonBox className="h-4 w-5/6 rounded-lg" />
            </div>
            <div className="pt-5 border-t border-[#D8E6DC] flex gap-3">
              <SkeletonBox className="h-10 w-40 rounded-full" />
              <SkeletonBox className="h-10 w-36 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export const CompanySkeleton: React.FC = () => (
  <div aria-busy="true" aria-label="Loading Company">
    <PageHeaderSkeleton />
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 space-y-5">
          <SkeletonBox className="h-9 w-3/4 rounded-xl" />
          <SkeletonBox className="h-4 w-full rounded-lg" />
          <SkeletonBox className="h-4 w-11/12 rounded-lg" />
          <SkeletonBox className="h-4 w-full rounded-lg" />
          <SkeletonBox className="h-28 w-full rounded-2xl" />
        </div>
        <div className="lg:col-span-6 space-y-5">
          <SkeletonBox className="aspect-[4/3] w-full rounded-3xl" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SkeletonBox className="h-40 rounded-2xl" />
            <SkeletonBox className="h-40 rounded-2xl" />
          </div>
        </div>
      </div>
    </section>
  </div>
);

export const ContactSkeleton: React.FC = () => (
  <div aria-busy="true" aria-label="Loading Contact">
    <PageHeaderSkeleton />
    <section className="py-12 sm:py-20 bg-[#F4F8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#D3E5D8] space-y-6">
            <SkeletonBox className="h-6 w-48 rounded-lg" />
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <SkeletonBox className="w-11 h-11 rounded-2xl shrink-0" />
                <div className="flex-1 space-y-2">
                  <SkeletonBox className="h-3 w-24 rounded" />
                  <SkeletonBox className="h-4 w-4/5 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-10 rounded-3xl bg-white border border-[#D8E6DC] space-y-6">
            <SkeletonBox className="h-7 w-52 rounded-xl" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <SkeletonBox className="h-12 rounded-xl" />
              <SkeletonBox className="h-12 rounded-xl" />
              <SkeletonBox className="h-12 rounded-xl" />
              <SkeletonBox className="h-12 rounded-xl" />
            </div>
            <SkeletonBox className="h-28 rounded-xl" />
            <SkeletonBox className="h-12 w-44 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  </div>
);
