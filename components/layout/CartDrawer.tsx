"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useCatalog } from "@/context/CatalogContext";
import { useUI } from "@/context/UIContext";
import { formatGhs } from "@/lib/brand";
import { cartOrderMessage, waLink } from "@/lib/whatsapp";
import { PriceTag } from "@/components/ui/PriceTag";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function CartDrawer() {
  const { cartOpen, setCartOpen } = useUI();
  const { items, setQuantity, removeItem } = useCart();
  const { products } = useCatalog();

  const lines = items
    .map((item) => {
      const product = products.find((entry) => entry.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter(Boolean);

  const priced = lines.filter((line) => line && line.product.priceGhs !== null);
  const subtotal = priced.reduce(
    (sum, line) => sum + (line!.product.priceGhs || 0) * line!.quantity,
    0,
  );
  const hasUnpriced = lines.some((line) => line && line.product.priceGhs === null);

  const message = cartOrderMessage(
    lines.map((line) => ({
      name: line!.product.name,
      quantity: line!.quantity,
      size: line!.size,
    })),
  );

  if (!cartOpen) return null;

  return (
        <>
          <button
            type="button"
            aria-label="Close bag"
            className="animate-fade-in fixed inset-0 z-[70] bg-black/55"
            onClick={() => setCartOpen(false)}
          />
          <aside className="animate-drawer-in fixed right-0 top-0 z-[80] flex h-full w-full max-w-md flex-col bg-ink-soft text-paper">
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-flame">Bag</p>
                <h2 className="font-display text-2xl">Your selection</h2>
              </div>
              <button type="button" aria-label="Close bag" onClick={() => setCartOpen(false)}>
                <X />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-display text-3xl">Your bag is empty</p>
                  <p className="mt-3 max-w-xs text-sm text-mist">
                    Add a piece from the shop, then confirm your order on WhatsApp.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setCartOpen(false)}
                    className="mt-8 border border-paper px-6 py-3 text-[11px] uppercase tracking-[0.22em]"
                  >
                    Explore collection
                  </Link>
                </div>
              ) : (
                <ul className="space-y-6">
                  {lines.map((line) => (
                    <li key={`${line!.productId}-${line!.size || "na"}`} className="flex gap-4">
                      <div className="relative size-24 shrink-0 bg-ink">
                        <Image
                          src={line!.product.images[0]}
                          alt={line!.product.name}
                          fill
                          className="object-contain p-1"
                          sizes="96px"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm">{line!.product.name}</p>
                            {line!.size && (
                              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-silver">
                                Size {line!.size}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            className="text-silver hover:text-paper"
                            onClick={() => removeItem(line!.productId, line!.size)}
                            aria-label={`Remove ${line!.product.name}`}
                          >
                            <X className="size-4" />
                          </button>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center border border-line">
                            <button
                              type="button"
                              className="grid size-8 place-items-center"
                              onClick={() =>
                                setQuantity(line!.productId, line!.size, line!.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                            >
                              <Minus className="size-3" />
                            </button>
                            <span className="w-6 text-center text-sm">{line!.quantity}</span>
                            <button
                              type="button"
                              className="grid size-8 place-items-center"
                              onClick={() =>
                                setQuantity(line!.productId, line!.size, line!.quantity + 1)
                              }
                              aria-label="Increase quantity"
                            >
                              <Plus className="size-3" />
                            </button>
                          </div>
                          <PriceTag priceGhs={line!.product.priceGhs} className="text-sm" />
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-line px-6 py-5">
                <div className="mb-4 flex items-end justify-between">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-silver">
                    Subtotal
                  </span>
                  <span className="font-display text-2xl">
                    {hasUnpriced && priced.length === 0
                      ? "Confirm on WhatsApp"
                      : formatGhs(subtotal)}
                  </span>
                </div>
                {hasUnpriced && (
                  <p className="mb-4 text-xs text-mist">
                    Some pieces are priced on request. WhatsApp the boutique to confirm totals
                    before visiting.
                  </p>
                )}
                <WhatsAppButton href={waLink(message)} className="w-full">
                  Confirm order on WhatsApp
                </WhatsAppButton>
                <p className="mt-3 text-center text-[11px] text-silver">
                  No online payment yet. Pay in store or as arranged with the boutique.
                </p>
              </div>
            )}
          </aside>
        </>
  );
}
