"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

type SneakerProps = {
  mouse?: React.MutableRefObject<{ x: number; y: number }>;
  scroll?: number;
};

const leather = {
  roughness: 0.34,
  metalness: 0.06,
  clearcoat: 0.55,
  clearcoatRoughness: 0.25,
} as const;

export function Sneaker({ mouse, scroll = 0 }: SneakerProps) {
  const group = useRef<THREE.Group>(null);
  const time = useRef(0);

  useFrame((_, delta) => {
    if (!group.current) return;
    time.current += delta;
    const mx = mouse?.current.x ?? 0;
    const my = mouse?.current.y ?? 0;
    const targetY = -0.55 + time.current * 0.28 + mx * 0.45;
    const targetX = 0.18 + my * 0.18 + scroll * 0.5;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetY, 2.4, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetX, 2.4, delta);
    group.current.position.y = Math.sin(time.current * 0.85) * 0.09;
  });

  return (
    <group ref={group} position={[0, -0.05, 0]} rotation={[0.2, -0.55, 0.08]} scale={1.18}>
      {/* outsole */}
      <RoundedBox args={[2.35, 0.16, 0.92]} radius={0.08} position={[0.02, -0.42, 0]} smoothness={4}>
        <meshPhysicalMaterial color="#141414" roughness={0.55} metalness={0.12} />
      </RoundedBox>
      <RoundedBox args={[2.18, 0.12, 0.86]} radius={0.06} position={[0.04, -0.3, 0]} smoothness={4}>
        <meshPhysicalMaterial color="#f4efe6" roughness={0.4} />
      </RoundedBox>
      <RoundedBox args={[2.22, 0.05, 0.88]} radius={0.02} position={[0.03, -0.23, 0]}>
        <meshPhysicalMaterial color="#ee8a21" roughness={0.35} metalness={0.1} />
      </RoundedBox>

      {/* upper body */}
      <RoundedBox args={[2.05, 0.52, 0.82]} radius={0.16} position={[-0.02, 0.05, 0]} smoothness={6}>
        <meshPhysicalMaterial color="#f7f3ec" {...leather} />
      </RoundedBox>

      {/* toe bumper */}
      <mesh position={[0.92, -0.02, 0]} rotation={[0, 0, -0.35]} scale={[0.42, 0.42, 0.78]}>
        <sphereGeometry args={[0.55, 24, 16]} />
        <meshPhysicalMaterial color="#ece7de" {...leather} />
      </mesh>

      {/* heel counter */}
      <RoundedBox args={[0.55, 0.7, 0.8]} radius={0.14} position={[-0.88, 0.12, 0]} smoothness={4}>
        <meshPhysicalMaterial color="#1a1a1a" roughness={0.4} metalness={0.08} />
      </RoundedBox>

      {/* high-top collar */}
      <RoundedBox args={[0.78, 0.62, 0.78]} radius={0.18} position={[-0.55, 0.52, 0]} smoothness={6}>
        <meshPhysicalMaterial color="#efeee9" {...leather} />
      </RoundedBox>
      <mesh position={[-0.52, 0.78, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.28, 0.07, 12, 24]} />
        <meshPhysicalMaterial color="#1c1c1c" roughness={0.4} />
      </mesh>

      {/* tongue */}
      <RoundedBox args={[0.62, 0.82, 0.16]} radius={0.08} position={[0.12, 0.42, 0]} rotation={[0, 0, -0.35]}>
        <meshPhysicalMaterial color="#f3efe6" {...leather} />
      </RoundedBox>
      <RoundedBox args={[0.28, 0.16, 0.05]} radius={0.02} position={[0.22, 0.62, 0.09]} rotation={[0, 0, -0.35]}>
        <meshPhysicalMaterial color="#ee8a21" roughness={0.3} />
      </RoundedBox>

      {/* sculpted straps */}
      {[-0.18, 0.12, 0.42].map((x, i) => (
        <RoundedBox
          key={x}
          args={[0.22, 0.58, 0.86]}
          radius={0.05}
          position={[x, 0.12, 0]}
          rotation={[0, 0, -0.12]}
        >
          <meshPhysicalMaterial color={i === 1 ? "#d9d4cb" : "#f2eee6"} {...leather} />
        </RoundedBox>
      ))}

      {/* laces */}
      {[0.18, 0.0, -0.16].map((y, i) => (
        <mesh key={y} position={[0.18 - i * 0.16, 0.38 + i * 0.05, 0]} rotation={[0, 0, 0.9]}>
          <boxGeometry args={[0.58, 0.035, 0.035]} />
          <meshPhysicalMaterial color="#1a1a1a" roughness={0.5} />
        </mesh>
      ))}

      {/* side flash */}
      <mesh position={[0.28, 0.02, 0.42]} rotation={[0.08, 0.15, -0.4]}>
        <boxGeometry args={[0.7, 0.08, 0.02]} />
        <meshPhysicalMaterial color="#ee8a21" roughness={0.28} metalness={0.15} />
      </mesh>
      <mesh position={[0.28, 0.02, -0.42]} rotation={[-0.08, -0.15, -0.4]}>
        <boxGeometry args={[0.7, 0.08, 0.02]} />
        <meshPhysicalMaterial color="#ee8a21" roughness={0.28} metalness={0.15} />
      </mesh>

      {/* heel tab */}
      <RoundedBox args={[0.18, 0.28, 0.32]} radius={0.04} position={[-1.08, 0.38, 0]}>
        <meshPhysicalMaterial color="#ee8a21" roughness={0.32} />
      </RoundedBox>
    </group>
  );
}
