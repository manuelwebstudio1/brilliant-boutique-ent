import type { Metadata } from "next";
import Image from "next/image";
import { About } from "@/components/home/About";
import { Store } from "@/components/home/Store";
import { Reviews } from "@/components/home/Reviews";

export const metadata: Metadata = {
  title: "About the boutique",
  description:
    "Brilliant Boutique Enterprise is a fashion boutique on Nsuta Road, Tarkwa, offering streetwear, sneakers and accessories.",
};

export default function AboutPage() {
  return (
    <main id="main" className="bg-ink pt-24">
      <section className="px-5 py-20 md:px-8">
        <div className="mx-auto max-w-[1600px]">
          <p className="text-[11px] uppercase tracking-[0.28em] text-flame">About</p>
          <h1 className="font-display mt-4 max-w-4xl text-5xl md:text-7xl">
            A Tarkwa boutique with international attitude.
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-mist">
            Brilliant Boutique Enterprise is a clothing, sneaker and accessories boutique on Nsuta
            Road. The space is built for people who want fashion that holds its own — from court
            shorts and graphic hoodies to statement sneakers.
          </p>
        </div>
      </section>
      <div className="relative mx-auto max-w-[1600px] px-5 md:px-8">
        <div className="relative min-h-[50vh] overflow-hidden">
          <Image
            src="/images/store/entrance.png"
            alt="Brilliant Boutique Enterprise storefront on Nsuta Road, Tarkwa"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>
      </div>
      <About />
      <Store />
      <Reviews />
    </main>
  );
}
