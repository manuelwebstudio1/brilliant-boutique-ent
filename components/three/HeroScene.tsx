"use client";

import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { Sneaker } from "./Sneaker";

export default function HeroScene() {
  const mouse = useRef({ x: 0, y: 0 });

  return (
    <div
      className="h-full w-full"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        mouse.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.current.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0.35, 5.1], fov: 28 }}
      >
        <fog attach="fog" args={["#0a0a0a", 7, 16]} />
        <ambientLight intensity={0.42} color="#fff4ea" />
        <directionalLight position={[4.2, 6, 3]} intensity={1.55} color="#fff7ee" />
        <directionalLight position={[-4, 1.5, -2]} intensity={0.55} color="#ee8a21" />
        <spotLight
          position={[0, 6, 2]}
          angle={0.42}
          penumbra={0.85}
          intensity={1.4}
          color="#ffffff"
        />
        <Suspense fallback={null}>
          <Sneaker mouse={mouse} />
          <ContactShadows
            position={[0, -1.2, 0]}
            opacity={0.42}
            scale={9}
            blur={2.6}
            far={2.2}
            color="#000000"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
