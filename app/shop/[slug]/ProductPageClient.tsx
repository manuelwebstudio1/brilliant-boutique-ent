"use client";

import { notFound } from "next/navigation";
import { ProductView } from "@/components/product/ProductView";
import { useCatalog } from "@/context/CatalogContext";

export function ProductPageClient({ slug }: { slug: string }) {
  const { getBySlug } = useCatalog();
  const product = getBySlug(slug);
  if (!product) {
    notFound();
  }
  return <ProductView product={product} />;
}
