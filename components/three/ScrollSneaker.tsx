"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { Sneaker } from "./Sneaker";

export default function ScrollSneaker({ progress }: { progress: number }) {
  return (
    <Canvas
      dpr={[1, 1.35]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0.3, 4.8], fov: 30 }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 2]} intensity={1.3} />
      <directionalLight position={[-3, 1, -1]} intensity={0.4} color="#ee8a21" />
      <Suspense fallback={null}>
        <Sneaker scroll={progress} />
        <ContactShadows position={[0, -1.15, 0]} opacity={0.38} scale={8} blur={2.4} far={2} />
      </Suspense>
    </Canvas>
  );
}
