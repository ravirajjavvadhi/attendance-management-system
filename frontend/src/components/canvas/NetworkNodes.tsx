"use client";

import { useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";
import { Line, Sphere, Torus } from "@react-three/drei";

function seededRandom(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export default function NetworkNodes({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<(THREE.Mesh | null)[]>([]);
  const nodesCount = 34;

  const nodes = useMemo(() => {
    return Array.from({ length: nodesCount }).map((_, i) => ({
      base: new THREE.Vector3(
        (seededRandom(i * 3 + 1) - 0.5) * 11,
        (seededRandom(i * 3 + 2) - 0.5) * 8,
        (seededRandom(i * 3 + 3) - 0.5) * 7
      ),
      phase: seededRandom(i * 7 + 5) * Math.PI * 2,
      speed: 0.4 + seededRandom(i * 11 + 9) * 0.6,
      isWhite: i % 3 === 0,
      size: i % 5 === 0 ? 0.12 : 0.075,
    }));
  }, [nodesCount]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetRotY = scrollProgress * Math.PI * 1.4 + t * 0.06;
      const targetRotX = Math.sin(scrollProgress * Math.PI) * 0.35 + state.pointer.y * 0.12;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.04;
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.04;
      groupRef.current.position.x += (state.pointer.x * 0.5 - groupRef.current.position.x) * 0.03;
    }

    if (ringARef.current) {
      ringARef.current.rotation.x = 1.15 + t * 0.14 + scrollProgress * 2.2;
      ringARef.current.rotation.y = t * 0.18;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y = -0.8 + t * 0.12 - scrollProgress * 1.8;
      ringBRef.current.rotation.z = t * 0.16;
    }
    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 2) * 0.045;
      coreRef.current.scale.setScalar(pulse);
    }

    nodes.forEach((node, i) => {
      const mesh = nodesRef.current[i];
      if (!mesh) return;
      mesh.position.x = node.base.x + Math.sin(t * node.speed + node.phase) * 0.25;
      mesh.position.y = node.base.y + Math.cos(t * node.speed * 0.8 + node.phase) * 0.25;
      mesh.position.z = node.base.z + Math.sin(t * node.speed * 0.6 + node.phase) * 0.2;
    });
  });

  return (
    <group ref={groupRef}>
      {/* Central Molten Glass Core */}
      <Sphere ref={coreRef} args={[0.95, 48, 48]} position={[0, 0, -1]}>
        <meshPhysicalMaterial
          color="#ff6224"
          emissive="#ff4500"
          emissiveIntensity={0.65}
          roughness={0.14}
          metalness={0.2}
          transmission={0.35}
          transparent
          opacity={0.92}
        />
      </Sphere>

      {/* Outer Frosted White Glass Gyroscope Rings */}
      <Torus ref={ringARef} args={[2.25, 0.028, 16, 120]} position={[0, 0, -1]}>
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ff8c52"
          emissiveIntensity={0.45}
          metalness={0.6}
          roughness={0.18}
          transparent
          opacity={0.7}
        />
      </Torus>

      <Torus ref={ringBRef} args={[3.15, 0.018, 16, 120]} position={[0, 0, -1]}>
        <meshStandardMaterial
          color="#ff7a2f"
          emissive="#ff5a1f"
          emissiveIntensity={0.6}
          metalness={0.5}
          roughness={0.22}
          transparent
          opacity={0.55}
        />
      </Torus>

      {/* Orbiting Nodes */}
      {nodes.map((node, i) => (
        <Sphere
          key={i}
          ref={(el) => {
            nodesRef.current[i] = el;
          }}
          args={[node.size, 16, 16]}
          position={node.base}
        >
          <meshBasicMaterial
            color={node.isWhite ? "#fff6ef" : "#ff6b2b"}
            transparent
            opacity={node.isWhite ? 0.85 : 0.78}
          />
        </Sphere>
      ))}

      {/* Subtle Constellation Lines */}
      {nodes.map((node, i) => {
        const next = nodes[(i + 1) % nodes.length];
        return (
          <Line
            key={`line-${i}`}
            points={[
              [node.base.x, node.base.y, node.base.z],
              [next.base.x, next.base.y, next.base.z],
            ]}
            color={node.isWhite ? "#ffd7be" : "#ff5a1f"}
            opacity={node.isWhite ? 0.14 : 0.18}
            transparent
            lineWidth={0.75}
          />
        );
      })}
    </group>
  );
}
