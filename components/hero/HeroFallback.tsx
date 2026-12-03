"use client";

import { HeroPhotoOrbit } from "./HeroPhotoOrbit";
import { HeroIntro } from "./HeroIntro";

export function HeroFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-ink">
      <HeroPhotoOrbit />
      <HeroIntro />
    </div>
  );
}
