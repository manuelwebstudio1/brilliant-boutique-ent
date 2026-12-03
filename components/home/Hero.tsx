"use client";

import { HeroIntro } from "@/components/hero/HeroIntro";
import { HeroSlider } from "@/components/hero/HeroSlider";

export function Hero() {
  return (
    <section className="relative h-[100svh] overflow-hidden bg-ink">
      <HeroSlider />
      <HeroIntro />
    </section>
  );
}
