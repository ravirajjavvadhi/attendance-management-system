"use client";

import { useFrame } from "@react-three/fiber";
import { useRef, useMemo, useEffect, type MutableRefObject } from "react";
import * as THREE from "three";
import { Sphere, Torus } from "@react-three/drei";

function seededRandom(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export default function NetworkNodes({
  scrollRef,
}: {
  scrollRef: MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<(THREE.Mesh | null)[]>([]);
  const nodesCount = 26;

  const nodes = useMemo(() => {
    return Array.from({ length: nodesCount }).map((_, i) => ({
      base: new THREE.Vector3(
        (seededRandom(i * 3 + 1) - 0.5) * 11,
        (seededRandom(i * 3 + 2) - 0.5) * 8,
        (seededRandom(i * 3 + 3) - 0.5) * 6.5
      ),
      phase: seededRandom(i * 7 + 5) * Math.PI * 2,
      speed: 0.35 + seededRandom(i * 11 + 9) * 0.45,
      isWhite: i % 3 === 0,
      size: i % 5 === 0 ? 0.11 : 0.07,
    }));
  }, [nodesCount]);

  // Single merged BufferGeometry for ALL connection lines (1 draw call instead of 34!)
  const lineGeometry = useMemo(() => {
    const positions = new Float32Array(nodes.length * 2 * 3);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i].base;
      const b = nodes[(i + 1) % nodes.length].base;
      const offset = i * 6;
      positions[offset] = a.x;
      positions[offset + 1] = a.y;
      positions[offset + 2] = a.z;
      positions[offset + 3] = b.x;
      positions[offset + 4] = b.y;
      positions[offset + 5] = b.z;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [nodes]);

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
    };
  }, [lineGeometry]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const scrollProgress = scrollRef.current;

    if (groupRef.current) {
      const targetRotY = scrollProgress * Math.PI * 1.4 + t * 0.055;
      const targetRotX =
        Math.sin(scrollProgress * Math.PI) * 0.3 + state.pointer.y * 0.09;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.08;
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.08;
      groupRef.current.position.x +=
        (state.pointer.x * 0.4 - groupRef.current.position.x) * 0.06;
    }

    if (ringARef.current) {
      ringARef.current.rotation.x = 1.15 + t * 0.14 + scrollProgress * 2.0;
      ringARef.current.rotation.y = t * 0.18;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y = -0.8 + t * 0.12 - scrollProgress * 1.6;
      ringBRef.current.rotation.z = t * 0.15;
    }
    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 1.9) * 0.04;
      coreRef.current.scale.setScalar(pulse);
    }

    for (let i = 0; i < nodes.length; i++) {
      const mesh = nodesRef.current[i];
      if (!mesh) continue;
      const node = nodes[i];
      mesh.position.x = node.base.x + Math.sin(t * node.speed + node.phase) * 0.22;
      mesh.position.y = node.base.y + Math.cos(t * node.speed * 0.8 + node.phase) * 0.22;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Molten Core — glossy standard material (NO heavy transmission pass!) */}
      <Sphere ref={coreRef} args={[0.92, 28, 28]} position={[0, 0, -1]}>
        <meshStandardMaterial
          color="#ff6a26"
          emissive="#ff4500"
          emissiveIntensity={0.85}
          roughness={0.18}
          metalness={0.45}
        />
      </Sphere>

      {/* Outer Frosted White Glass Gyroscope Rings */}
      <Torus ref={ringARef} args={[2.25, 0.028, 12, 80]} position={[0, 0, -1]}>
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ff8c52"
          emissiveIntensity={0.48}
          metalness={0.55}
          roughness={0.2}
          transparent
          opacity={0.74}
        />
      </Torus>

      <Torus ref={ringBRef} args={[3.15, 0.018, 10, 80]} position={[0, 0, -1]}>
        <meshStandardMaterial
          color="#ff7a2f"
          emissive="#ff5a1f"
          emissiveIntensity={0.62}
          metalness={0.5}
          roughness={0.24}
          transparent
          opacity={0.58}
        />
      </Torus>

      {/* Orbiting Nodes */}
      {nodes.map((node, i) => (
        <Sphere
          key={i}
          ref={(el) => {
            nodesRef.current[i] = el;
          }}
          args={[node.size, 8, 8]}
          position={node.base}
        >
          <meshBasicMaterial
            color={node.isWhite ? "#fff6ef" : "#ff6b2b"}
            transparent
            opacity={node.isWhite ? 0.85 : 0.78}
          />
        </Sphere>
      ))}

      {/* Single Batched Constellation Lines Draw Call */}
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#ff7a2f" transparent opacity={0.2} />
      </lineSegments>
    </group>
  );
}
