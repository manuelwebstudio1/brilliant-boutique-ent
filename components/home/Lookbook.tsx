"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { showcaseAssets } from "@/lib/showcase-assets";

export function Lookbook() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} className="overflow-hidden bg-ink">
      <div className="px-5 pt-20 md:px-8">
        <p className="text-[11px] uppercase tracking-[0.28em] text-flame">Lookbook</p>
        <h2 className="font-display mt-3 text-4xl md:text-6xl">Twelve frames. One house.</h2>
      </div>
      <div ref={trackRef} className="flex w-max gap-6 px-5 py-16 md:px-8">
        {showcaseAssets.map((slide) => (
          <figure
            key={slide.id}
            className="relative h-[62vh] w-[78vw] max-w-[720px] shrink-0 bg-[#12110f] md:w-[38vw]"
          >
            <Image
              src={slide.src}
              alt={slide.caption}
              fill
              className="object-contain p-4"
              sizes="70vw"
            />
            <figcaption className="absolute bottom-5 left-5 text-[11px] uppercase tracking-[0.22em]">
              {slide.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
