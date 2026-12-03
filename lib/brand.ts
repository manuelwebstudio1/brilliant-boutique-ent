export const brand = {
  name: "Brilliant Boutique Enterprise",
  shortName: "Brilliant Boutique",
  wordmark: "BRILLIANT",
  wordmarkSecondary: "BOUTIQUE",
  tagline: "Define your style. Own your presence.",
  description:
    "Discover fashion that speaks before you do. Explore premium streetwear, sneakers and everyday essentials at Brilliant Boutique Enterprise.",
  phoneDisplay: "+233 20 670 6309",
  phoneTel: "+233206706309",
  whatsappNumber: "233206706309",
  whatsappUrl: "https://wa.me/233206706309",
  address: {
    street: "Nsuta Road",
    city: "Tarkwa",
    region: "Western Region",
    country: "Ghana",
    line: "Nsuta Road, Tarkwa, Western Region, Ghana",
  },
  mapsSearch:
    "https://www.google.com/maps/search/?api=1&query=Brilliant+Boutique+Enterprise%2C+Nsuta+Road%2C+Tarkwa%2C+Western+Region%2C+Ghana",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=Brilliant+Boutique+Enterprise%2C+Nsuta+Road%2C+Tarkwa%2C+Western+Region%2C+Ghana",
  googleSearch:
    "https://www.google.com/search?q=Brilliant+Boutique+Enterprise+Tarkwa",
  rating: {
    value: 5,
    count: 3,
    source: "Google",
  },
  socials: {
    instagram: "",
    tiktok: "",
    facebook: "",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function formatGhs(amount: number) {
  return `GH₵ ${amount.toLocaleString("en-GH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}
