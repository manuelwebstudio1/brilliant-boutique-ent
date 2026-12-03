"use client";

import { useState } from "react";
import { useCatalog } from "@/context/CatalogContext";
import { availabilityLabel, type Availability } from "@/lib/products";

export default function AdminPage() {
  const { products, updateProduct, resetCatalog } = useCatalog();
  const [saved, setSaved] = useState<string | null>(null);

  return (
    <main id="main" className="bg-ink px-5 pb-24 pt-32 text-paper md:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-[11px] uppercase tracking-[0.28em] text-flame">Boutique dashboard</p>
        <h1 className="font-display mt-3 text-4xl md:text-6xl">Update pieces</h1>
        <p className="mt-4 max-w-2xl text-sm text-mist">
          Set prices in Ghana cedis, availability and size lists. Changes save in this browser so
          you can publish real numbers without inventing them on the public site first. This page
          is not a secure staff login — treat it as an on-site editing tool.
        </p>
        <button
          type="button"
          onClick={resetCatalog}
          className="mt-6 text-[11px] uppercase tracking-[0.2em] text-silver hover:text-flame"
        >
          Reset to original catalogue
        </button>
        <div className="mt-12 space-y-10">
          {products.map((product) => (
            <form
              key={product.id}
              className="border border-line p-6"
              onSubmit={(event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                const priceRaw = String(data.get("price") || "").trim();
                const sizes = String(data.get("sizes") || "")
                  .split(",")
                  .map((item) => item.trim())
                  .filter(Boolean);
                updateProduct(product.id, {
                  name: String(data.get("name") || product.name),
                  priceGhs: priceRaw === "" ? null : Number(priceRaw),
                  availability: String(data.get("availability")) as Availability,
                  sizes,
                  excerpt: String(data.get("excerpt") || product.excerpt),
                  description: String(data.get("description") || product.description),
                });
                setSaved(product.id);
              }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-display text-2xl">{product.name}</h2>
                <p className="text-xs text-silver">{availabilityLabel(product.availability)}</p>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <label className="block text-xs uppercase tracking-[0.16em] text-silver">
                  Name
                  <input
                    name="name"
                    defaultValue={product.name}
                    className="mt-2 w-full border border-line bg-transparent px-3 py-2 text-sm text-paper"
                  />
                </label>
                <label className="block text-xs uppercase tracking-[0.16em] text-silver">
                  Price (GHS) — leave empty for request
                  <input
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    defaultValue={product.priceGhs ?? ""}
                    className="mt-2 w-full border border-line bg-transparent px-3 py-2 text-sm text-paper"
                  />
                </label>
                <label className="block text-xs uppercase tracking-[0.16em] text-silver">
                  Availability
                  <select
                    name="availability"
                    defaultValue={product.availability}
                    className="mt-2 w-full border border-line bg-ink px-3 py-2 text-sm text-paper"
                  >
                    <option value="in-store">Available in store</option>
                    <option value="limited">Limited</option>
                    <option value="sold-out">Sold out</option>
                  </select>
                </label>
                <label className="block text-xs uppercase tracking-[0.16em] text-silver">
                  Sizes (comma separated)
                  <input
                    name="sizes"
                    defaultValue={product.sizes.join(", ")}
                    className="mt-2 w-full border border-line bg-transparent px-3 py-2 text-sm text-paper"
                  />
                </label>
              </div>
              <label className="mt-4 block text-xs uppercase tracking-[0.16em] text-silver">
                Short line
                <input
                  name="excerpt"
                  defaultValue={product.excerpt}
                  className="mt-2 w-full border border-line bg-transparent px-3 py-2 text-sm text-paper"
                />
              </label>
              <label className="mt-4 block text-xs uppercase tracking-[0.16em] text-silver">
                Description
                <textarea
                  name="description"
                  defaultValue={product.description}
                  rows={4}
                  className="mt-2 w-full border border-line bg-transparent px-3 py-2 text-sm text-paper"
                />
              </label>
              <button
                type="submit"
                className="mt-6 bg-flame px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-ink"
              >
                {saved === product.id ? "Saved on this device" : "Save piece"}
              </button>
            </form>
          ))}
        </div>
      </div>
    </main>
  );
}
