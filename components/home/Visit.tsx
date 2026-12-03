import { brand } from "@/lib/brand";
import { generalMessage, waLink } from "@/lib/whatsapp";

export function Visit() {
  return (
    <section className="bg-paper px-5 py-24 text-ink md:px-8 md:py-32">
      <div className="mx-auto max-w-[1600px]">
        <p className="text-[11px] uppercase tracking-[0.28em] text-flame">Contact & location</p>
        <h2 className="font-display mt-4 text-5xl tracking-[-0.06em] md:text-8xl">
          Come through.
        </h2>
        <div className="mt-14 grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-ink/50">Boutique</p>
            <p className="mt-3 text-2xl">{brand.name}</p>
            <p className="mt-2 max-w-sm text-ink/70">{brand.address.line}</p>
            <a href={`tel:${brand.phoneTel}`} className="mt-8 block font-display text-4xl md:text-5xl">
              {brand.phoneDisplay}
            </a>
          </div>
          <div className="flex flex-col justify-end gap-4">
            <a
              href={`tel:${brand.phoneTel}`}
              className="bg-ink px-6 py-4 text-center text-[11px] uppercase tracking-[0.22em] text-paper"
            >
              Call now
            </a>
            <a
              href={waLink(generalMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] px-6 py-4 text-center text-[11px] uppercase tracking-[0.22em] text-ink"
            >
              WhatsApp
            </a>
            <a
              href={brand.mapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-ink px-6 py-4 text-center text-[11px] uppercase tracking-[0.22em]"
            >
              Get directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
