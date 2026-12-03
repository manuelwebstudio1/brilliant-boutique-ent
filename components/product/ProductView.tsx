"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { availabilityLabel, type Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { useUI } from "@/context/UIContext";
import { PriceTag } from "@/components/ui/PriceTag";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { productEnquiryMessage, productOrderMessage, waLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { categories } from "@/lib/products";

export function ProductView({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [size, setSize] = useState<string | undefined>(undefined);
  const { addItem } = useCart();
  const { setCartOpen } = useUI();
  const soldOut = product.availability === "sold-out";
  const category = categories.find((item) => item.slug === product.category);

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <div className="relative aspect-[4/5] overflow-hidden bg-[#161311]">
          <Image
            src={product.images[active]}
            alt={product.name}
            fill
            priority
            className="object-contain p-8"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        {product.images.length > 1 && (
          <div className="mt-4 flex gap-3">
            {product.images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActive(index)}
                className={cn(
                  "relative h-20 w-16 overflow-hidden bg-[#161311]",
                  index === active ? "ring-1 ring-flame" : "opacity-70 hover:opacity-100",
                )}
              >
                <Image src={image} alt="" fill className="object-contain p-1" sizes="64px" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <p className="text-[11px] uppercase tracking-[0.24em] text-flame">
          {category?.title || product.category}
        </p>
        <h1 className="font-display mt-3 text-5xl tracking-[-0.05em] md:text-6xl">{product.name}</h1>
        <div className="mt-6 flex items-center gap-4">
          <PriceTag priceGhs={product.priceGhs} className="text-xl" />
          <span className="text-sm text-silver">{availabilityLabel(product.availability)}</span>
        </div>
        <p className="mt-8 max-w-lg text-base leading-relaxed text-mist">{product.description}</p>
        <p className="mt-4 text-sm text-silver">{product.excerpt}</p>

        <div className="mt-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-silver">
            Select size <span className="text-mist">(confirm in store)</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSize(option)}
                className={cn(
                  "min-w-12 px-4 py-3 text-sm",
                  size === option ? "bg-flame text-ink" : "border border-line hover:border-paper",
                )}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            disabled={soldOut}
            onClick={() => {
              addItem(product.id, size);
              setCartOpen(true);
            }}
            className={cn(
              "flex-1 py-4 text-[11px] uppercase tracking-[0.22em]",
              soldOut ? "cursor-not-allowed bg-white/10 text-silver" : "bg-paper text-ink hover:bg-flame",
            )}
          >
            {soldOut ? "Sold out" : "Add to bag"}
          </button>
          <WhatsAppButton
            href={waLink(productEnquiryMessage(product.name, size))}
            variant="ghost"
            className="flex-1"
          >
            Enquire on WhatsApp
          </WhatsAppButton>
        </div>
        <a
          href={waLink(productOrderMessage(product.name, size))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex text-[11px] uppercase tracking-[0.2em] text-flame"
        >
          Order this piece on WhatsApp
        </a>
        <p className="mt-8 text-xs leading-relaxed text-silver">
          Sizes and prices are placeholders until the boutique confirms them. No online payment is
          collected on this site.
        </p>
        <Link
          href="/shop"
          className="mt-10 inline-block text-[11px] uppercase tracking-[0.2em] text-mist hover:text-paper"
        >
          ← Back to shop
        </Link>
      </div>
    </div>
  );
}
