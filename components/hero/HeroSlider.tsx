"use client";

import { useEffect, useState } from "react";
import { heroSlides } from "@/lib/showcase-assets";
import { usePrefersReducedMotion } from "@/lib/hooks";

export function HeroSlider() {
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return;
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % heroSlides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [reduced, paused]);

  return (
    <div
      className="absolute inset-0 z-0 overflow-hidden bg-ink"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {heroSlides.map((slide, index) => (
        <figure
          key={slide.src}
          className={`hero-slide${index === active ? " is-active" : ""}`}
          aria-hidden={index !== active}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slide.src}
            alt=""
            className={`hero-slide-image${index === active && !reduced ? " is-playing" : ""}`}
          />
        </figure>
      ))}

      <div className="hero-slide-veil" />

      <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            aria-label={slide.caption}
            aria-current={index === active}
            className={`hero-slide-dot${index === active ? " is-active" : ""}`}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </div>
  );
}
