import type { Metadata } from "next";
import Image from "next/image";
import { brand } from "@/lib/brand";
import { generalMessage, waLink } from "@/lib/whatsapp";
import { Visit } from "@/components/home/Visit";

export const metadata: Metadata = {
  title: "Contact the Tarkwa boutique",
  description:
    "Call, WhatsApp or visit Brilliant Boutique Enterprise at Nsuta Road, Tarkwa, Western Region, Ghana. Phone +233 20 670 6309.",
};

export default function ContactPage() {
  return (
    <main id="main" className="bg-ink pt-24">
      <section className="grid min-h-[70vh] md:grid-cols-2">
        <div className="relative min-h-[50vh]">
          <Image
            src="/images/store/interior-mannequin.png"
            alt="Inside Brilliant Boutique Enterprise, Tarkwa"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>
        <div className="flex flex-col justify-center px-5 py-16 md:px-16">
          <p className="text-[11px] uppercase tracking-[0.28em] text-flame">Contact</p>
          <h1 className="font-display mt-4 text-5xl md:text-6xl">Talk to the boutique.</h1>
          <p className="mt-6 max-w-md text-mist">
            For sizes, prices and what is on the wall today, WhatsApp is the fastest way. You can
            also call or walk into the store on Nsuta Road.
          </p>
          <div className="mt-10 space-y-4 text-lg">
            <p>{brand.name}</p>
            <p className="text-mist">{brand.address.line}</p>
            <a href={`tel:${brand.phoneTel}`} className="block hover:text-flame">
              {brand.phoneDisplay}
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={`tel:${brand.phoneTel}`}
              className="bg-paper px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-ink"
            >
              Call now
            </a>
            <a
              href={waLink(generalMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-ink"
            >
              WhatsApp
            </a>
            <a
              href={brand.mapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-line px-6 py-3 text-[11px] uppercase tracking-[0.22em]"
            >
              Get directions
            </a>
          </div>
        </div>
      </section>
      <Visit />
    </main>
  );
}
