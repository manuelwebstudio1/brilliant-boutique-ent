"use client";

import { useMemo, useState } from "react";
import { categories, type CategorySlug } from "@/lib/products";
import { useCatalog } from "@/context/CatalogContext";
import { ProductCard } from "./ProductCard";
import { cn } from "@/lib/cn";

export function ProductBrowser({
  initialCategory,
  tone = "dark",
}: {
  initialCategory?: CategorySlug;
  tone?: "dark" | "light";
}) {
  const { products } = useCatalog();
  const [category, setCategory] = useState<CategorySlug | "all">(initialCategory || "all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = category === "all" || product.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery = !q
        ? true
        : [product.name, product.excerpt, product.category].join(" ").toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [products, category, query]);

  const light = tone === "light";

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <FilterChip active={category === "all"} onClick={() => setCategory("all")} light={light}>
            All
          </FilterChip>
          {categories.map((item) => (
            <FilterChip
              key={item.slug}
              active={category === item.slug}
              onClick={() => setCategory(item.slug)}
              light={light}
            >
              {item.title}
            </FilterChip>
          ))}
        </div>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search the collection"
          className={cn(
            "w-full max-w-xs border-b bg-transparent py-2 text-sm outline-none",
            light
              ? "border-ink/20 text-ink placeholder:text-ink/40"
              : "border-line text-paper placeholder:text-silver",
          )}
        />
      </div>
      <div className="mt-12 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} tone={tone} />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className={cn("py-20 text-center", light ? "text-ink/50" : "text-mist")}>
          No pieces match those filters. Try another category or WhatsApp the boutique.
        </p>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
  light,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  light: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "px-4 py-2 text-[10px] uppercase tracking-[0.18em] transition-colors",
        active
          ? "bg-flame text-ink"
          : light
            ? "border border-ink/15 text-ink/70 hover:border-ink"
            : "border border-line text-mist hover:border-paper hover:text-paper",
      )}
    >
      {children}
    </button>
  );
}
