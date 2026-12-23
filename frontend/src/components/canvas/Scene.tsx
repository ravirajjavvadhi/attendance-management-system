"use client";

import { Canvas } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import NetworkNodes from "./NetworkNodes";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Scene() {
  // Ref-based scroll tracking = ZERO React re-renders during scroll!
  const scrollRef = useRef(0);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#070b08]">
      {/* Ultra-Fast Pure Radial Gradient Ambient Lighting (NO heavy filter: blur(140px)!) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(58vw 58vw at 12% 8%, rgba(132, 190, 96, 0.36) 0%, rgba(63, 111, 40, 0.14) 40%, transparent 72%)",
            "radial-gradient(50vw 50vw at 92% 42%, rgba(178, 220, 148, 0.24) 0%, rgba(255, 255, 255, 0.06) 44%, transparent 72%)",
            "radial-gradient(52vw 52vw at 48% 96%, rgba(132, 190, 96, 0.24) 0%, transparent 68%)",
          ].join(", "),
        }}
      />

      {/* Crisp Architectural Grid + Static Micro Texture */}
      <div className="absolute inset-0 bg-grid-ember opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_22%,transparent_78%)]" />
      <div className="absolute inset-0 noise-overlay" />

      {/* Lightweight 60/120fps 3D Ember Constellation */}
      <Canvas
        camera={{ position: [0, 0, 8.5], fov: 56 }}
        dpr={[1, 1.25]}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
      >
        <ambientLight intensity={0.48} color="#f6f0de" />
        <directionalLight position={[8, 6, 6]} intensity={1.75} color="#d5ebc4" />
        <pointLight position={[-6, -4, 4]} intensity={2.0} color="#7ab456" distance={18} />
        <pointLight position={[5, 5, 2]} intensity={1.1} color="#ffffff" distance={16} />

        <Sparkles
          count={42}
          scale={13}
          size={2.2}
          speed={0.3}
          opacity={0.5}
          color="#b9e19c"
        />

        <NetworkNodes scrollRef={scrollRef} />
      </Canvas>
    </div>
  );
}
