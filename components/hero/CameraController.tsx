"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { lerpKeyframes, showcaseAssets } from "@/lib/showcase-assets";

type CameraControllerProps = {
  progress: number;
  mouse: React.MutableRefObject<{ x: number; y: number }>;
  focusId: string | null;
};

export function CameraController({ progress, mouse, focusId }: CameraControllerProps) {
  const { camera } = useThree();
  const look = useRef(new THREE.Vector3());
  const targetPos = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const focused = focusId ? showcaseAssets.find((item) => item.id === focusId) : null;
    if (focused) {
      const [x, y, z] = focused.rest.position;
      targetPos.current.set(x * 0.35, y * 0.4 + 0.08, z + 2.35);
      targetLook.current.set(x, y, z);
    } else {
      const frame = lerpKeyframes(progress);
      targetPos.current.set(...frame.position);
      targetLook.current.set(...frame.look);
    }

    targetPos.current.x += mouse.current.x * 0.38;
    targetPos.current.y += mouse.current.y * 0.22;

    camera.position.lerp(targetPos.current, 1 - Math.pow(0.012, delta));
    look.current.lerp(targetLook.current, 1 - Math.pow(0.018, delta));
    camera.lookAt(look.current);
  });

  return null;
}
