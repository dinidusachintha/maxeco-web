import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="min-h-[75vh] pt-36 pb-20 bg-[#F4F7FA] flex items-center">
      <div className="max-w-xl mx-auto px-4 sm:px-8 text-center space-y-5">
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#07172B] font-mono text-xs text-[#4ADE80]">
          404 · Page Not Found
        </span>
        <h1 className="text-3xl sm:text-4xl font-light text-[#07172B]">
          This page could not be{' '}
          <span className="font-editorial italic text-[#16A34A]">found</span>
        </h1>
        <p className="text-sm sm:text-base text-[#475569]">
          The page you are looking for may have moved or does not exist. Return home
          or explore our product portfolio.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#07172B] hover:bg-[#16A34A] text-white text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#CBD5E1] hover:border-[#07172B] text-[#07172B] text-sm font-medium transition-colors"
          >
            <span>Explore Products</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
