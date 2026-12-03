import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { defaultProducts, getDefaultProduct } from "@/lib/products";
import { ProductPageClient } from "./ProductPageClient";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return defaultProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getDefaultProduct(slug);
  if (!product) return { title: "Piece not found" };
  return {
    title: product.name,
    description: product.excerpt,
    openGraph: {
      title: product.name,
      description: product.excerpt,
      images: product.images.map((url) => ({ url, alt: product.name })),
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getDefaultProduct(slug);
  if (!product) notFound();

  return (
    <main id="main" className="bg-ink px-5 pb-24 pt-32 md:px-8 md:pb-32">
      <div className="mx-auto max-w-[1600px]">
        <ProductPageClient slug={slug} />
      </div>
    </main>
  );
}
