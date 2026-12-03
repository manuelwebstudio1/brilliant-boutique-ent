"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/products";
import { ClipReveal, Reveal } from "@/components/motion/Reveal";

export function Categories() {
  return (
    <section className="bg-ink px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.28em] text-flame">Shop by category</p>
          <h2 className="font-display mt-4 max-w-3xl text-5xl tracking-[-0.05em] md:text-7xl">
            Choose the lane.
            <span className="text-mist"> Wear the moment.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-4 md:grid-cols-6 md:grid-rows-2">
          {categories.map((category, index) => {
            const featured = index < 2;
            return (
              <Link
                key={category.slug}
                href={`/collections/${category.slug}`}
                className={`group relative min-h-[340px] overflow-hidden bg-ink-soft ${
                  featured ? "md:col-span-3 md:min-h-[520px]" : "md:col-span-2"
                }`}
              >
                <ClipReveal className="absolute inset-0" delay={index * 0.05}>
                  <div className="image-frame absolute inset-0">
                    <Image
                      src={category.image}
                      alt={category.alt}
                      fill
                      className={` ${
                        category.slug === "womens" ||
                        category.slug === "hoodies" ||
                        category.slug === "shorts" ||
                        category.slug === "accessories"
                          ? "object-contain bg-[#1a1714] p-6"
                          : "object-cover"
                      }`}
                      sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </ClipReveal>
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-flame">
                    {category.kicker}
                  </p>
                  <h3 className="font-display mt-2 text-3xl tracking-[-0.04em] md:text-4xl">
                    {category.title}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-paper/75">{category.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-paper">
                    Discover collection
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
