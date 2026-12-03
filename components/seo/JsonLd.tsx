import { brand } from "@/lib/brand";

export function LocalBusinessJsonLd() {
  const site = process.env.NEXT_PUBLIC_SITE_URL;
  const data = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: brand.name,
    description: brand.description,
    telephone: brand.phoneTel,
    url: site || undefined,
    image: site
      ? [`${site}/images/store/entrance.png`, `${site}/images/store/interior-rail.png`]
      : undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: brand.address.street,
      addressLocality: brand.address.city,
      addressRegion: brand.address.region,
      addressCountry: "GH",
    },
    hasMap: brand.mapsSearch,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: brand.rating.value,
      reviewCount: brand.rating.count,
      bestRating: 5,
      worstRating: 1,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
