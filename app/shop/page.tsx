import type { Metadata } from "next";
import { ProductBrowser } from "@/components/shop/ProductBrowser";

export const metadata: Metadata = {
  title: "Shop streetwear, sneakers and accessories",
  description:
    "Shop clothing, sneakers and accessories at Brilliant Boutique Enterprise in Tarkwa. Enquire on WhatsApp to confirm size, price and availability.",
};

export default function ShopPage() {
  return (
    <main id="main" className="bg-ink px-5 pb-24 pt-32 md:px-8 md:pb-32">
      <div className="mx-auto max-w-[1600px]">
        <p className="text-[11px] uppercase tracking-[0.28em] text-flame">Shop</p>
        <h1 className="font-display mt-4 max-w-3xl text-5xl tracking-[-0.05em] md:text-7xl">
          The collection.
        </h1>
        <p className="mt-6 max-w-xl text-mist">
          Pieces photographed at Brilliant Boutique Enterprise. Prices and sizes are confirmed by
          the boutique — ask on WhatsApp or visit Nsuta Road, Tarkwa.
        </p>
        <div className="mt-14">
          <ProductBrowser />
        </div>
      </div>
    </main>
  );
}
