"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useCursor, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { stageFromProgress, type ShowcaseAsset } from "@/lib/showcase-assets";

type FloatingImagePanelProps = {
  asset: ShowcaseAsset;
  progress: number;
  focusId: string | null;
  onFocus: (id: string) => void;
  index: number;
};

export function FloatingImagePanel({
  asset,
  progress,
  focusId,
  onFocus,
  index,
}: FloatingImagePanelProps) {
  const group = useRef<THREE.Group>(null);
  const goal = useRef(new THREE.Vector3());
  const texture = useTexture(asset.src);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  const image = texture.image as HTMLImageElement | undefined;
  const aspect = image?.width && image?.height ? image.width / image.height : 0.8;
  const height = 1.78;
  const width = height * aspect;

  const stage = stageFromProgress(progress);
  const isFocus = focusId === asset.id;
  const dimmed = Boolean(focusId) && !isFocus;
  const featured = !focusId && asset.stage === stage;

  const rest = useMemo(() => asset.rest, [asset.rest]);
  const pos = useRef(new THREE.Vector3(...rest.position));
  const rot = useRef(new THREE.Euler(...rest.rotation));

  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    const appear = THREE.MathUtils.smoothstep(t - index * 0.11, 0, 0.85);
    const floatY = Math.sin(t * 0.7 + index * 0.7) * 0.12;
    const floatX = Math.cos(t * 0.38 + index) * 0.05;

    const target = pos.current;
    target.set(...rest.position);
    target.z += (1 - appear) * -2.4;
    if (featured) target.z += 0.28;
    if (isFocus) {
      target.set(0, 0.08, 1.35);
    } else if (dimmed) {
      target.z -= 1.1;
    }

    goal.current.set(target.x + floatX, target.y + floatY, target.z);
    group.current.position.lerp(goal.current, 1 - Math.pow(0.045, delta));

    const rx = rest.rotation[0] + Math.sin(t * 0.25 + index) * 0.03;
    const ry = isFocus ? 0 : rest.rotation[1] + mouseInfluence(state);
    rot.current.set(rx, ry, rest.rotation[2]);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, rot.current.x, 3, delta);
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, rot.current.y, 3, delta);
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, rot.current.z, 3, delta);

    const targetScale =
      appear * (isFocus ? 1.22 : featured ? 1.05 : 1) * rest.scale * (hovered ? 1.05 : 1);
    const s = THREE.MathUtils.damp(group.current.scale.x, Math.max(0.001, targetScale), 5, delta);
    group.current.scale.setScalar(s);
  });

  return (
    <group ref={group} position={rest.position} rotation={rest.rotation} scale={rest.scale}>
      <mesh
        onPointerOver={(event) => {
          event.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => {
          setHovered(false);
        }}
        onClick={(event) => {
          event.stopPropagation();
          onFocus(asset.id);
        }}
      >
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.38}
          metalness={0.04}
          transparent
          opacity={dimmed ? 0.28 : 1}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, 0, -0.012]} scale={[1.03, 1.03, 1]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial color="#111111" opacity={0.55} transparent />
      </mesh>
    </group>
  );
}

function mouseInfluence(state: { pointer: { x: number } }) {
  return state.pointer.x * 0.04;
}
