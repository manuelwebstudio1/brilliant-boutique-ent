"use client";

import Link from "next/link";

export function HeroIntro() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
      <div className="relative max-w-4xl">
        <p className="animate-rise relative text-[11px] uppercase tracking-[0.42em] text-flame">
          Brilliant Boutique Enterprise
        </p>
        <h1 className="font-display relative mt-6 text-[12vw] leading-[0.82] tracking-[-0.07em] text-paper drop-shadow-[0_18px_40px_rgba(0,0,0,0.72)] md:text-8xl lg:text-9xl">
          <span className="hero-line block">BRILLIANT</span>
          <span className="hero-line block text-mist" style={{ animationDelay: "0.12s" }}>
            BEYOND ORDINARY.
          </span>
        </h1>
        <p
          className="font-serif animate-rise relative mt-8 text-2xl italic text-paper/90"
          style={{ animationDelay: "0.2s" }}
        >
          Style is an attitude.
        </p>
        <p
          className="animate-rise relative mx-auto mt-4 max-w-md text-sm leading-relaxed text-mist"
          style={{ animationDelay: "0.32s" }}
        >
          Discover your style. Express your identity. Stand out with Brilliant Boutique Enterprise.
        </p>
        <div className="pointer-events-auto relative mt-10">
          <Link
            href="/shop"
            className="animate-rise inline-block bg-flame px-8 py-4 text-[11px] uppercase tracking-[0.28em] text-ink hover:bg-flame-hot"
          >
            Enter Experience
          </Link>
        </div>
      </div>
    </div>
  );
}
