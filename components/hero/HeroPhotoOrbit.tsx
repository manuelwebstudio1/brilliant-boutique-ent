"use client";

import { showcaseAssets } from "@/lib/showcase-assets";

const heroLooks = showcaseAssets.filter((asset) => asset.screen.inHero);

export function HeroPhotoOrbit() {
  return (
    <div className="hero-photo-stage pointer-events-none absolute inset-0 z-10 overflow-hidden">
      <div className="hero-stage-glow" />
      {heroLooks.map((asset, index) => {
        const { left, right, top, bottom, width, maxWidth, rotate, hideOnMobile } = asset.screen;
        return (
          <figure
            key={asset.id}
            className={`hero-photo-card${hideOnMobile ? " hero-photo-desktop" : ""}`}
            style={{
              left,
              right,
              top,
              bottom,
              width,
              maxWidth,
              zIndex: 2 + index,
              animationDelay: `${0.12 + index * 0.12}s`,
            }}
          >
            <div
              className="hero-photo-inner"
              style={{ rotate: `${rotate}deg`, animationDelay: `${index * 0.55}s` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset.src} alt={asset.caption} />
            </div>
          </figure>
        );
      })}
    </div>
  );
}
