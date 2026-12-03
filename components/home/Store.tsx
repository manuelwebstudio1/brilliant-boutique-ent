"use client";

import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { brand } from "@/lib/brand";
import { ClipReveal, Reveal } from "@/components/motion/Reveal";
import { generalMessage, waLink } from "@/lib/whatsapp";

const frames = [
  {
    src: "/images/store/entrance.png",
    alt: "Glass storefront of Brilliant Boutique Enterprise with a red coat in the window",
    className: "md:col-span-2 md:row-span-2 min-h-[420px]",
  },
  {
    src: "/images/store/interior-mannequin.png",
    alt: "Chrome mannequin styled in a white tee, blue trousers and LA cap inside the boutique",
    className: "min-h-[280px]",
  },
  {
    src: "/images/store/sneaker-wall.png",
    alt: "Wall of sneakers on orange shelves at Brilliant Boutique Enterprise",
    className: "min-h-[280px]",
  },
];

export function Store() {
  return (
    <section className="bg-ink px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.28em] text-flame">Store experience</p>
            <h2 className="font-display mt-4 text-5xl tracking-[-0.05em] md:text-6xl">
              Your next favourite look starts here.
            </h2>
            <p className="mt-6 max-w-md text-lg text-mist">
              Visit Brilliant Boutique Enterprise at Nsuta Road, Tarkwa, and explore our fashion
              collections in person.
            </p>
            <div className="mt-8 space-y-3 text-sm">
              <p className="flex items-start gap-3 text-paper">
                <MapPin className="mt-0.5 size-4 text-flame" />
                {brand.address.line}
              </p>
              <a href={`tel:${brand.phoneTel}`} className="flex items-center gap-3 hover:text-flame">
                <Phone className="size-4 text-flame" />
                {brand.phoneDisplay}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={brand.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-flame px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-ink"
              >
                Get directions
              </a>
              <a
                href={waLink(generalMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-line px-6 py-3 text-[11px] uppercase tracking-[0.22em]"
              >
                WhatsApp us
              </a>
            </div>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {frames.map((frame, index) => (
              <ClipReveal key={frame.src} delay={index * 0.08} className={frame.className}>
                <div className="image-frame relative h-full min-h-[260px] overflow-hidden">
                  <Image
                    src={frame.src}
                    alt={frame.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>
              </ClipReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
