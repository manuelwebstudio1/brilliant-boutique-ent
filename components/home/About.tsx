"use client";

import Image from "next/image";
import { ClipReveal, Reveal } from "@/components/motion/Reveal";

export function About() {
  return (
    <section className="bg-ink">
      <div className="mx-auto grid max-w-[1600px] md:grid-cols-2">
        <ClipReveal className="relative min-h-[70vh]">
          <Image
            src="/images/store/interior-rail.png"
            alt="Interior of Brilliant Boutique Enterprise with clothing rail, sneakers and yellow display pair"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </ClipReveal>
        <div className="flex flex-col justify-center px-5 py-20 md:px-16 md:py-28">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.28em] text-flame">The house</p>
            <h2 className="font-display mt-4 text-5xl tracking-[-0.05em] md:text-6xl">
              More than fashion. It&apos;s an expression.
            </h2>
            <p className="font-serif mt-8 max-w-lg text-xl leading-relaxed text-mist">
              At Brilliant Boutique Enterprise, style is more than what you wear. It&apos;s how you
              express yourself. Discover fashionable clothing, sneakers and accessories that help you
              make every moment your own.
            </p>
            <p className="mt-8 max-w-lg text-sm leading-relaxed text-silver">
              On Nsuta Road in Tarkwa, the boutique is a room of colour, sneakers and statement
              pieces — built for young adults, streetwear lovers and anyone who wants to walk in
              looking finished.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
