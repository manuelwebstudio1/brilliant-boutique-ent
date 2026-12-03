import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory, type CategorySlug } from "@/lib/products";
import { ProductBrowser } from "@/components/shop/ProductBrowser";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: "Collection" };
  return {
    title: `${category.title} in Tarkwa`,
    description: `${category.description} Shop ${category.title.toLowerCase()} at Brilliant Boutique Enterprise, Nsuta Road, Tarkwa.`,
  };
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <main id="main" className="bg-ink px-5 pb-24 pt-32 md:px-8">
      <div className="mx-auto max-w-[1600px]">
        <p className="text-[11px] uppercase tracking-[0.28em] text-flame">
          Collection {category.kicker}
        </p>
        <h1 className="font-display mt-4 text-5xl md:text-7xl">{category.title}</h1>
        <p className="mt-6 max-w-xl text-mist">{category.description}</p>
        <div className="mt-14">
          <ProductBrowser initialCategory={category.slug as CategorySlug} />
        </div>
      </div>
    </main>
  );
}
