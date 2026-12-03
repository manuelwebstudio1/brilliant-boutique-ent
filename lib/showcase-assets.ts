export type ShowcaseStage = 1 | 2 | 3 | 4;

export type ShowcaseScreen = {
  left?: string;
  right?: string;
  top?: string;
  bottom?: string;
  width: string;
  maxWidth: number;
  rotate: number;
  depth: number;
  dim?: boolean;
  hideOnMobile?: boolean;
  inHero?: boolean;
};

export type ShowcaseAsset = {
  id: string;
  src: string;
  caption: string;
  category: "clothing" | "sneakers" | "accessories" | "boutique";
  stage: ShowcaseStage;
  rest: {
    position: [number, number, number];
    rotation: [number, number, number];
    scale: number;
  };
  screen: ShowcaseScreen;
};

export const showcaseAssets: ShowcaseAsset[] = [
  {
    id: "polo",
    src: "/images/brilliant-boutique/brilliant-boutique-11.png",
    caption: "Signature Orange Polo",
    category: "clothing",
    stage: 1,
    rest: { position: [1.58, 0.42, 0.72], rotation: [0.02, -0.22, 0.03], scale: 1.05 },
    screen: { left: "2.4%", top: "11%", width: "15.5vw", maxWidth: 250, rotate: -3, depth: 1.15, inHero: true },
  },
  {
    id: "hoodie",
    src: "/images/brilliant-boutique/brilliant-boutique-10.png",
    caption: "Cinélumière Graphic Hoodie",
    category: "clothing",
    stage: 1,
    rest: { position: [1.72, -0.28, 0.38], rotation: [0.03, -0.28, -0.02], scale: 0.98 },
    screen: { left: "6%", top: "46%", width: "13.5vw", maxWidth: 220, rotate: 2.4, depth: 0.95, hideOnMobile: true, inHero: true },
  },
  {
    id: "shorts",
    src: "/images/brilliant-boutique/brilliant-boutique-9.png",
    caption: "Teal Court Shorts",
    category: "clothing",
    stage: 1,
    rest: { position: [1.36, -1.02, 0.58], rotation: [-0.03, -0.16, 0.04], scale: 0.9 },
    screen: { left: "2%", bottom: "5%", width: "14vw", maxWidth: 220, rotate: -2, depth: 1.05 },
  },
  {
    id: "wall",
    src: "/images/brilliant-boutique/brilliant-boutique-8.png",
    caption: "Sneaker Wall, Tarkwa",
    category: "sneakers",
    stage: 2,
    rest: { position: [0.92, 1.08, 0.05], rotation: [0.02, 0.08, 0], scale: 0.88 },
    screen: { left: "2%", bottom: "5%", width: "15vw", maxWidth: 240, rotate: -2, depth: 0.55, hideOnMobile: true, inHero: true },
  },
  {
    id: "cap",
    src: "/images/brilliant-boutique/brilliant-boutique-7.png",
    caption: "Spotted Knit Cap",
    category: "accessories",
    stage: 2,
    rest: { position: [-1.38, 1.02, 0.28], rotation: [0.05, 0.24, -0.03], scale: 0.86 },
    screen: { left: "20%", top: "6%", width: "10vw", maxWidth: 150, rotate: 5, depth: 0.5, hideOnMobile: true },
  },
  {
    id: "bag",
    src: "/images/brilliant-boutique/brilliant-boutique-6.png",
    caption: "Tiger Garden Messenger",
    category: "accessories",
    stage: 2,
    rest: { position: [-1.62, 0.38, 0.74], rotation: [0.01, 0.28, 0.02], scale: 0.96 },
    screen: { right: "2.4%", top: "11%", width: "15vw", maxWidth: 240, rotate: 3, depth: 1.12, inHero: true },
  },
  {
    id: "set",
    src: "/images/brilliant-boutique/brilliant-boutique-5.png",
    caption: "Dusk Colour-Block Set",
    category: "clothing",
    stage: 2,
    rest: { position: [-1.56, -0.82, 0.42], rotation: [-0.03, 0.2, 0.04], scale: 0.94 },
    screen: { right: "6%", top: "46%", width: "13.5vw", maxWidth: 220, rotate: -2.4, depth: 0.9, hideOnMobile: true, inHero: true },
  },
  {
    id: "uptown",
    src: "/images/brilliant-boutique/brilliant-boutique-3.png",
    caption: "Cloud Uptown Sneakers",
    category: "sneakers",
    stage: 3,
    rest: { position: [0.7, -1.12, 0.82], rotation: [0.03, -0.08, 0.01], scale: 0.92 },
    screen: { right: "2%", bottom: "5%", width: "16vw", maxWidth: 240, rotate: 5, depth: 1.02 },
  },
  {
    id: "court",
    src: "/images/brilliant-boutique/brilliant-boutique-2.png",
    caption: "Cement Court Sneakers",
    category: "sneakers",
    stage: 3,
    rest: { position: [-0.7, -1.12, 0.82], rotation: [-0.02, 0.12, -0.02], scale: 0.92 },
    screen: { left: "20%", bottom: "4%", width: "11.5vw", maxWidth: 168, rotate: 6, depth: 0.62, hideOnMobile: true },
  },
  {
    id: "mannequin",
    src: "/images/brilliant-boutique/brilliant-boutique-4.png",
    caption: "Floor styling, Nsuta Road",
    category: "boutique",
    stage: 4,
    rest: { position: [1.28, 0.02, -0.55], rotation: [0, -0.08, 0], scale: 0.84 },
    screen: {
      right: "26%",
      top: "23%",
      width: "8.5vw",
      maxWidth: 128,
      rotate: -11,
      depth: 0.28,
      dim: true,
      hideOnMobile: true,
    },
  },
  {
    id: "rail",
    src: "/images/brilliant-boutique/brilliant-boutique-1.png",
    caption: "The boutique interior",
    category: "boutique",
    stage: 4,
    rest: { position: [-1.26, 0.02, -0.58], rotation: [0, 0.1, 0], scale: 0.84 },
    screen: {
      left: "27%",
      top: "21%",
      width: "8.5vw",
      maxWidth: 128,
      rotate: 10,
      depth: 0.28,
      dim: true,
      hideOnMobile: true,
    },
  },
  {
    id: "storefront",
    src: "/images/brilliant-boutique/brilliant-boutique.png",
    caption: "Brilliant Boutique storefront",
    category: "boutique",
    stage: 4,
    rest: { position: [0, 1.18, -0.42], rotation: [0, 0, 0], scale: 0.9 },
    screen: { right: "2%", bottom: "5%", width: "15.5vw", maxWidth: 250, rotate: 2, depth: 0.58, inHero: true },
  },
];

export const heroSlides = [
  {
    src: "/images/brilliant-boutique/brilliant-boutique.png",
    caption: "Brilliant Boutique storefront",
  },
  {
    src: "/images/brilliant-boutique/brilliant-boutique-11.png",
    caption: "Signature Orange Polo",
  },
  {
    src: "/images/brilliant-boutique/brilliant-boutique-8.png",
    caption: "Sneaker wall, Tarkwa",
  },
  {
    src: "/images/brilliant-boutique/brilliant-boutique-10.png",
    caption: "Cinélumière Graphic Hoodie",
  },
  {
    src: "/images/brilliant-boutique/brilliant-boutique-1.png",
    caption: "The boutique interior",
  },
  {
    src: "/images/brilliant-boutique/brilliant-boutique-4.png",
    caption: "Floor styling, Nsuta Road",
  },
];

export const cameraKeyframes = [
  { t: 0, position: [0, 0.06, 5.35] as [number, number, number], look: [0, 0.02, 0] as [number, number, number] },
  { t: 0.25, position: [0.42, 0.1, 5.15] as [number, number, number], look: [0.28, 0.02, 0.1] as [number, number, number] },
  { t: 0.5, position: [-0.42, 0.08, 5.18] as [number, number, number], look: [-0.26, 0.02, 0.1] as [number, number, number] },
  { t: 0.75, position: [0.08, -0.06, 4.95] as [number, number, number], look: [0.04, -0.12, 0.2] as [number, number, number] },
  { t: 1, position: [0, 0.08, 5.28] as [number, number, number], look: [0, 0.02, 0] as [number, number, number] },
];

export const stageCopy = [
  { kicker: "01 — Clothing", title: "Style is an attitude." },
  { kicker: "02 — Streetwear", title: "Wear the moment." },
  { kicker: "03 — Sneakers", title: "The pair that holds the room." },
  { kicker: "04 — The house", title: "Your style. Your statement." },
];

export function stageFromProgress(progress: number): ShowcaseStage {
  if (progress < 0.28) return 1;
  if (progress < 0.54) return 2;
  if (progress < 0.78) return 3;
  return 4;
}

export function lerpKeyframes(progress: number) {
  const t = Math.min(1, Math.max(0, progress));
  let i = 0;
  while (i < cameraKeyframes.length - 1 && cameraKeyframes[i + 1].t < t) i += 1;
  const a = cameraKeyframes[i];
  const b = cameraKeyframes[Math.min(i + 1, cameraKeyframes.length - 1)];
  const span = b.t - a.t || 1;
  const u = (t - a.t) / span;
  const mix = (x: number, y: number) => x + (y - x) * u;
  return {
    position: [
      mix(a.position[0], b.position[0]),
      mix(a.position[1], b.position[1]),
      mix(a.position[2], b.position[2]),
    ] as [number, number, number],
    look: [mix(a.look[0], b.look[0]), mix(a.look[1], b.look[1]), mix(a.look[2], b.look[2])] as [
      number,
      number,
      number,
    ],
  };
}
