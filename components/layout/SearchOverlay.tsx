"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { useCatalog } from "@/context/CatalogContext";
import { useUI } from "@/context/UIContext";
import { PriceTag } from "@/components/ui/PriceTag";

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useUI();
  const { products } = useCatalog();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((product) =>
      [product.name, product.excerpt, product.category].join(" ").toLowerCase().includes(q),
    );
  }, [products, query]);

  if (!searchOpen) return null;

  return (
        <div className="animate-fade-in fixed inset-0 z-[60] bg-ink/96 backdrop-blur-md">
          <div className="mx-auto max-w-3xl px-5 pt-24 md:pt-32">
            <div className="flex items-center gap-3 border-b border-line pb-4">
              <Search className="size-5 text-mist" />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search sneakers, hoodies, sets..."
                className="w-full bg-transparent font-display text-2xl tracking-[-0.04em] text-paper outline-none placeholder:text-silver md:text-4xl"
              />
              <button
                type="button"
                aria-label="Close search"
                onClick={() => {
                  setSearchOpen(false);
                  setQuery("");
                }}
                className="text-mist hover:text-paper"
              >
                <X />
              </button>
            </div>
            <div className="mt-8 space-y-3">
              {results.map((product) => (
                <Link
                  key={product.id}
                  href={`/shop/${product.slug}`}
                  onClick={() => {
                    setSearchOpen(false);
                    setQuery("");
                  }}
                  className="flex items-center gap-4 border-b border-line py-3 transition-colors hover:border-flame"
                >
                  <div className="relative size-16 overflow-hidden bg-ink-soft">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-contain p-1"
                      sizes="64px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-paper">{product.name}</p>
                    <p className="text-xs uppercase tracking-[0.18em] text-silver">
                      {product.category}
                    </p>
                  </div>
                  <PriceTag priceGhs={product.priceGhs} className="text-sm text-mist" />
                </Link>
              ))}
              {results.length === 0 && (
                <p className="py-10 text-center text-mist">No pieces match that search.</p>
              )}
            </div>
          </div>
        </div>
  );
}
