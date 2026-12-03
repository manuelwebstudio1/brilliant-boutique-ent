"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import { showcaseAssets } from "@/lib/showcase-assets";
import { SceneLighting } from "./SceneLighting";
import { CameraController } from "./CameraController";
import { FloatingImagePanel } from "./FloatingImagePanel";

type FashionSceneProps = {
  progress: number;
  focusId: string | null;
  onFocus: (id: string | null) => void;
  visible: boolean;
  mobile: boolean;
};

export default function FashionScene({
  progress,
  focusId,
  onFocus,
  visible,
  mobile,
}: FashionSceneProps) {
  const mouse = useRef({ x: 0, y: 0 });
  const assets = useMemo(
    () => (mobile ? showcaseAssets.filter((_, index) => index % 1 === 0) : showcaseAssets),
    [mobile],
  );

  useEffect(() => {
    return () => {
      mouse.current = { x: 0, y: 0 };
    };
  }, []);

  return (
    <div
      className="h-full w-full"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        mouse.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.current.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      }}
      onMouseLeave={() => {
        mouse.current.x = 0;
        mouse.current.y = 0;
      }}
    >
      <Canvas
        dpr={mobile ? [1, 1.1] : [1, 1.45]}
        frameloop={visible ? "always" : "demand"}
        gl={{ antialias: !mobile, alpha: false, powerPreference: "high-performance" }}
        camera={{ position: [0, 0.06, 5.35], fov: mobile ? 48 : 40, near: 0.1, far: 30 }}
        onPointerMissed={() => onFocus(null)}
      >
        <SceneLighting mobile={mobile} />
        <CameraController progress={progress} mouse={mouse} focusId={focusId} />
        <Suspense fallback={null}>
          {assets.map((asset, index) => (
            <FloatingImagePanel
              key={asset.id}
              asset={asset}
              index={index}
              progress={progress}
              focusId={focusId}
              onFocus={(id) => onFocus(focusId === id ? null : id)}
            />
          ))}
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
