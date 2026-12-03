import * as THREE from "three";
import { showcaseAssets } from "@/lib/showcase-assets";

let cache: THREE.Texture[] | null = null;

export function preloadShowcaseTextures() {
  if (cache) return Promise.resolve(cache);

  const loader = new THREE.TextureLoader();
  return Promise.all(
    showcaseAssets.map(
      (asset) =>
        new Promise<THREE.Texture>((resolve, reject) => {
          loader.load(
            asset.src,
            (texture) => {
              texture.colorSpace = THREE.SRGBColorSpace;
              texture.anisotropy = 8;
              texture.minFilter = THREE.LinearMipmapLinearFilter;
              texture.needsUpdate = true;
              resolve(texture);
            },
            undefined,
            reject,
          );
        }),
    ),
  ).then((textures) => {
    cache = textures;
    return textures;
  });
}

export function disposeShowcaseTextures() {
  cache?.forEach((texture) => texture.dispose());
  cache = null;
}
