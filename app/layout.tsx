import type { Metadata } from "next";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { MobileNav } from "@/components/layout/MobileNav";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { LocalBusinessJsonLd } from "@/components/seo/JsonLd";
import { brand } from "@/lib/brand";
import "./globals.css";

const title = "Brilliant Boutique Enterprise | Fashion Store in Tarkwa";
const description =
  "Boutique in Tarkwa for premium streetwear, sneakers and accessories. Visit Brilliant Boutique Enterprise on Nsuta Road, Western Region, Ghana.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: title,
    template: "%s | Brilliant Boutique Enterprise",
  },
  description,
  keywords: [
    "Boutique in Tarkwa",
    "Clothing shop in Tarkwa",
    "Sneakers in Tarkwa",
    "Fashion store in Tarkwa",
    "Brilliant Boutique Enterprise",
    "Clothing and accessories in Tarkwa",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_GH",
    siteName: brand.name,
    images: [
      {
        url: "/images/store/sneaker-wall.png",
        alt: "Sneaker wall inside Brilliant Boutique Enterprise, Tarkwa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/store/sneaker-wall.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Outfit:wght@300;400;500;600&family=Syne:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <LocalBusinessJsonLd />
        <Providers>
          <Navbar />
          <MobileNav />
          <SearchOverlay />
          <CartDrawer />
          {children}
          <Footer />
          <WhatsAppFloat />
        </Providers>
      </body>
    </html>
  );
}
