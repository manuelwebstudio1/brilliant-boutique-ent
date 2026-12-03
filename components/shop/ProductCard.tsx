"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { availabilityLabel, type Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { useUI } from "@/context/UIContext";
import { PriceTag } from "@/components/ui/PriceTag";
import { cn } from "@/lib/cn";

export function ProductCard({
  product,
  index = 0,
  tone = "dark",
}: {
  product: Product;
  index?: number;
  tone?: "dark" | "light";
}) {
  const { addItem } = useCart();
  const { setCartOpen } = useUI();
  const [added, setAdded] = useState(false);
  const soldOut = product.availability === "sold-out";
  const light = tone === "light";

  return (
    <article
      className="group"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <Link href={`/shop/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-[#161311]">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-contain p-6 transition-transform duration-700 group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <span className="absolute left-4 top-4 text-[10px] uppercase tracking-[0.2em] text-mist">
            {availabilityLabel(product.availability)}
          </span>
        </div>
      </Link>
      <div className="flex items-start justify-between gap-4 pt-4">
        <div>
          <p className={cn("text-[10px] uppercase tracking-[0.22em]", light ? "text-ink/45" : "text-silver")}>
            {product.category}
          </p>
          <Link
            href={`/shop/${product.slug}`}
            className={cn("mt-1 block text-lg", light ? "text-ink" : "text-paper")}
          >
            {product.name}
          </Link>
        </div>
        <PriceTag
          priceGhs={product.priceGhs}
          className={cn("shrink-0 text-sm", light ? "text-ink/60" : "text-mist")}
        />
      </div>
      <div className="mt-4 flex gap-2">
        <Link
          href={`/shop/${product.slug}`}
          className={cn(
            "flex-1 border py-3 text-center text-[10px] uppercase tracking-[0.2em]",
            light ? "border-ink/15 hover:border-ink" : "border-line hover:border-paper",
          )}
        >
          View product
        </Link>
        <button
          type="button"
          disabled={soldOut}
          onClick={() => {
            addItem(product.id);
            setAdded(true);
            setCartOpen(true);
          }}
          className={cn(
            "flex-1 py-3 text-[10px] uppercase tracking-[0.2em]",
            soldOut
              ? "cursor-not-allowed bg-white/10 text-silver"
              : light
                ? "bg-ink text-paper hover:bg-flame hover:text-ink"
                : "bg-paper text-ink hover:bg-flame",
          )}
        >
          {soldOut ? "Sold out" : added ? "Added" : "Add to bag"}
        </button>
      </div>
    </article>
  );
}
