import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="min-h-[75vh] pt-36 pb-20 bg-[#F4F8F5] flex items-center">
      <div className="max-w-xl mx-auto px-4 sm:px-8 text-center space-y-5">
        <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-[#D3E5D8] font-mono text-xs text-[#3FA34D]">
          404 · Page Not Found
        </span>
        <h1 className="text-3xl sm:text-4xl font-light text-[#0A2E1D]">
          This page could not be{' '}
          <span className="font-editorial italic text-[#3FA34D]">found</span>
        </h1>
        <p className="text-sm sm:text-base text-[#4A6155]">
          The page you are looking for may have moved or does not exist. Return home
          or explore our product portfolio.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A2E1D] hover:bg-[#3FA34D] text-white text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#D3E5D8] hover:border-[#0A2E1D] text-[#0A2E1D] text-sm font-medium transition-colors"
          >
            <span>Explore Products</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
