"use client";

export function SceneLighting({ mobile = false }: { mobile?: boolean }) {
  return (
    <>
      <color attach="background" args={["#070707"]} />
      <fog attach="fog" args={["#070707", 12, 24]} />
      <ambientLight intensity={mobile ? 0.55 : 0.46} color="#f7efe4" />
      <directionalLight position={[4.5, 6.2, 4]} intensity={mobile ? 1.2 : 1.55} color="#fff6ea" />
      <directionalLight position={[-5, 1.4, -2.2]} intensity={0.7} color="#ee8a21" />
      {!mobile && (
        <spotLight
          position={[0.4, 5.4, 3.2]}
          angle={0.55}
          penumbra={0.85}
          intensity={1.55}
          color="#ffe8c8"
        />
      )}
    </>
  );
}
