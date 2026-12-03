export const categorySlugs = [
  "sneakers",
  "mens",
  "womens",
  "hoodies",
  "shorts",
  "accessories",
] as const;

export type CategorySlug = (typeof categorySlugs)[number];

export type Availability = "in-store" | "limited" | "sold-out";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  images: string[];
  priceGhs: number | null;
  availability: Availability;
  sizes: string[];
  excerpt: string;
  description: string;
  featured: boolean;
};

export type ProductOverride = Partial<
  Pick<
    Product,
    "name" | "priceGhs" | "availability" | "sizes" | "excerpt" | "description" | "featured"
  >
>;

export const categories: Array<{
  slug: CategorySlug;
  title: string;
  kicker: string;
  description: string;
  image: string;
  alt: string;
}> = [
  {
    slug: "sneakers",
    title: "Sneakers & Footwear",
    kicker: "01",
    description: "The pairs that set the tone for every look.",
    image: "/images/store/sneaker-wall.png",
    alt: "Sneaker wall display inside Brilliant Boutique Enterprise in Tarkwa",
  },
  {
    slug: "mens",
    title: "Men's Clothing",
    kicker: "02",
    description: "Polos, tees and ready-to-wear with presence.",
    image: "/images/store/interior-mannequin.png",
    alt: "Men's clothing and sneaker display at Brilliant Boutique Enterprise",
  },
  {
    slug: "womens",
    title: "Women's Clothing",
    kicker: "03",
    description: "Sets and silhouettes made to be seen.",
    image: "/images/products/colour-block-set.png",
    alt: "Colour-blocked women's crop top and shorts set",
  },
  {
    slug: "hoodies",
    title: "Hoodies & Sweatshirts",
    kicker: "04",
    description: "Graphic layers with quiet attitude.",
    image: "/images/products/white-hoodie.png",
    alt: "White graphic hoodie from Brilliant Boutique Enterprise",
  },
  {
    slug: "shorts",
    title: "Shorts & Casual Wear",
    kicker: "05",
    description: "Easy pieces for heat, movement and weekends.",
    image: "/images/products/court-shorts.png",
    alt: "Teal and orange basketball shorts",
  },
  {
    slug: "accessories",
    title: "Fashion Accessories",
    kicker: "06",
    description: "Bags, caps and finishing details.",
    image: "/images/products/messenger-bag.png",
    alt: "Patterned messenger bag with striped strap",
  },
];

const clothingSizes = ["S", "M", "L", "XL"];
const sneakerSizes = ["40", "41", "42", "43", "44", "45"];

export const defaultProducts: Product[] = [
  {
    id: "orange-polo",
    slug: "signature-orange-polo",
    name: "Signature Orange Polo",
    category: "mens",
    images: ["/images/products/orange-polo.png"],
    priceGhs: null,
    availability: "in-store",
    sizes: clothingSizes,
    excerpt: "Vivid piqué polo with a classic collar and embroidered chest mark.",
    description:
      "A short-sleeve piqué polo in a saturated orange, photographed as stocked at Brilliant Boutique Enterprise. Confirm size, fit and current price in store or on WhatsApp before ordering.",
    featured: true,
  },
  {
    id: "white-hoodie",
    slug: "cinelumiere-graphic-hoodie",
    name: "Cinélumière Graphic Hoodie",
    category: "hoodies",
    images: ["/images/products/white-hoodie.png"],
    priceGhs: null,
    availability: "in-store",
    sizes: clothingSizes,
    excerpt: "White hoodie with a green graphic panel and handwritten-style print.",
    description:
      "A white pullover hoodie featuring a green artwork panel, speckled halo print and kangaroo pocket. Details and sizing should be confirmed with the boutique, as inventory moves quickly.",
    featured: true,
  },
  {
    id: "court-shorts",
    slug: "teal-court-shorts",
    name: "Teal Court Shorts",
    category: "shorts",
    images: ["/images/products/court-shorts.png"],
    priceGhs: null,
    availability: "in-store",
    sizes: clothingSizes,
    excerpt: "Teal pinstripe basketball shorts with orange side panels.",
    description:
      "Lightweight court shorts in teal pinstripe with orange side inserts, a drawcord waist and contrast hem. Ask the boutique to confirm the size you need.",
    featured: true,
  },
  {
    id: "colour-block-set",
    slug: "dusk-colour-block-set",
    name: "Dusk Colour-Block Set",
    category: "womens",
    images: ["/images/products/colour-block-set.png"],
    priceGhs: null,
    availability: "in-store",
    sizes: clothingSizes,
    excerpt: "Zip crop top and cargo shorts in blush, sand and gold panels.",
    description:
      "A matching two-piece in colour-blocked fleece: zip-front crop top and drawcord shorts with a cargo pocket. Treat listed sizes as a starting point and confirm availability with the boutique.",
    featured: true,
  },
  {
    id: "uptown-sneakers",
    slug: "cloud-uptown-sneakers",
    name: "Cloud Uptown Sneakers",
    category: "sneakers",
    images: ["/images/products/uptown-sneakers.png"],
    priceGhs: null,
    availability: "in-store",
    sizes: sneakerSizes,
    excerpt: "White and grey high-top sneakers with a sculpted strap silhouette.",
    description:
      "A pair of white and grey high-tops with a chunky strapped upper, photographed in their box. Sneaker sizes listed here are placeholders until the boutique confirms what is in stock.",
    featured: true,
  },
  {
    id: "messenger-bag",
    slug: "tiger-garden-messenger",
    name: "Tiger Garden Messenger",
    category: "accessories",
    images: ["/images/products/messenger-bag.png"],
    priceGhs: null,
    availability: "in-store",
    sizes: ["One size"],
    excerpt: "Printed messenger with a front zip pocket and striped webbing strap.",
    description:
      "A compact crossbody messenger with a jungle-and-tiger print, leather-look zip pocket and striped strap. Confirm authenticity details, condition and price directly with Brilliant Boutique Enterprise.",
    featured: true,
  },
];

export function getCategory(slug: string) {
  return categories.find((item) => item.slug === slug);
}

export function getDefaultProduct(slug: string) {
  return defaultProducts.find((item) => item.slug === slug);
}

export function availabilityLabel(status: Availability) {
  if (status === "sold-out") return "Sold out";
  if (status === "limited") return "Limited — confirm in store";
  return "Available in store";
}

export const CATALOG_STORAGE_KEY = "bbe-catalog-overrides-v1";
export const CART_STORAGE_KEY = "bbe-cart-v1";
