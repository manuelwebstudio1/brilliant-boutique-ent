"use client";

import { ProductCard } from "@/components/shop/ProductCard";
import { Reveal } from "@/components/motion/Reveal";
import { useCatalog } from "@/context/CatalogContext";
import Link from "next/link";

export function Featured() {
  const { products } = useCatalog();
  const featured = products.filter((product) => product.featured);

  return (
    <section className="bg-paper px-5 py-24 text-ink md:px-8 md:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.28em] text-flame">Featured pieces</p>
            <h2 className="font-display mt-3 max-w-xl text-5xl tracking-[-0.05em] md:text-7xl">
              In the boutique now.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/shop"
              className="text-[11px] uppercase tracking-[0.22em] text-ink/70 hover:text-ink"
            >
              View all pieces →
            </Link>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {featured.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} tone="light" />
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-sm text-ink/60">
          Prices, sizes and stock are confirmed by the boutique. Use WhatsApp to enquire or set
          prices in the admin dashboard when you are ready to publish them.
        </p>
      </div>
    </section>
  );
}
