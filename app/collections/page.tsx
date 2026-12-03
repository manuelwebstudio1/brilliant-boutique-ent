import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/products";

export const metadata: Metadata = {
  title: "Fashion collections in Tarkwa",
  description:
    "Browse sneakers, men's clothing, women's clothing, hoodies, shorts and accessories at Brilliant Boutique Enterprise, Tarkwa.",
};

export default function CollectionsPage() {
  return (
    <main id="main" className="bg-ink px-5 pb-24 pt-32 md:px-8">
      <div className="mx-auto max-w-[1600px]">
        <p className="text-[11px] uppercase tracking-[0.28em] text-flame">Collections</p>
        <h1 className="font-display mt-4 text-5xl md:text-7xl">Six ways to show up.</h1>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/collections/${category.slug}`}
              className="group relative min-h-[380px] overflow-hidden bg-ink-soft"
            >
              <Image
                src={category.image}
                alt={category.alt}
                fill
                className={`transition-transform duration-700 group-hover:scale-105 ${
                  ["womens", "hoodies", "shorts", "accessories"].includes(category.slug)
                    ? "object-contain p-10"
                    : "object-cover"
                }`}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-0 p-8">
                <p className="text-[11px] tracking-[0.28em] text-flame">{category.kicker}</p>
                <h2 className="font-display mt-2 text-4xl">{category.title}</h2>
                <p className="mt-2 text-sm text-paper/75">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
