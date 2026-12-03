import { Star } from "lucide-react";
import { brand } from "@/lib/brand";

export function Reviews() {
  return (
    <section className="border-y border-line bg-ink-soft px-5 py-24 md:px-8">
      <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-10 md:flex-row md:items-center">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-flame">Google rating</p>
          <h2 className="font-display mt-4 text-5xl md:text-6xl">Trusted in Tarkwa.</h2>
          <p className="mt-4 max-w-lg text-mist">
            Brilliant Boutique Enterprise currently holds a {brand.rating.value.toFixed(1)}-star
            Google rating from {brand.rating.count} reviews. Individual review text is not published
            here until the boutique supplies it.
          </p>
        </div>
        <div className="border border-line px-10 py-8">
          <p className="font-display text-7xl">{brand.rating.value.toFixed(1)}</p>
          <div className="mt-3 flex gap-1 text-flame">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="size-4 fill-current" />
            ))}
          </div>
          <p className="mt-3 text-sm text-silver">{brand.rating.count} Google reviews</p>
          <a
            href={brand.googleSearch}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex text-[11px] uppercase tracking-[0.2em] text-paper hover:text-flame"
          >
            Leave a Google review
          </a>
        </div>
      </div>
    </section>
  );
}
