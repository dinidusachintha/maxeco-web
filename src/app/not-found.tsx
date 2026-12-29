import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="min-h-[78svh] pt-32 pb-20 bg-[#080808] text-white flex items-center relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[320px] rounded-full blur-[120px] opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 214, 0, 0.45) 0%, rgba(255, 107, 0, 0.25) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-xl mx-auto px-4 sm:px-8 text-center space-y-5">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#151515] border border-white/12 font-mono text-xs uppercase tracking-[0.18em] text-[#FFD600]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]" />
          404 · Page Not Found
        </span>
        <h1 className="font-monument uppercase text-3xl sm:text-5xl text-white tracking-tight">
          Page not{' '}
          <span className="bg-gradient-to-r from-[#FFD600] to-[#FF6B00] bg-clip-text text-transparent">
            found.
          </span>
        </h1>
        <p className="text-sm sm:text-base text-[#A5A5A5] font-light leading-relaxed">
          The page you are looking for may have moved or does not exist. Return home
          or explore our architectural product systems.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFD600] hover:bg-[#FF6B00] text-[#080808] hover:text-white text-xs sm:text-sm font-semibold transition-colors glow-yellow-btn"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/products"
            className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#151515] hover:bg-white/[0.1] border border-white/15 text-white text-xs sm:text-sm font-medium transition-colors"
          >
            <span>Explore Products</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#FFD600]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
