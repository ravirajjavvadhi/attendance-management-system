"use client";

import { Canvas } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import NetworkNodes from "./NetworkNodes";
import { useEffect, useState } from "react";
import * as THREE from "three";

export default function Scene() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#060505]">
      {/* Volumetric Molten Orange + Crisp White Ambient Lighting */}
      <div
        className="absolute -top-[22%] -left-[12%] w-[62vw] h-[62vw] rounded-full blur-[130px] opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(255,90,31,0.75) 0%, rgba(194,65,12,0.28) 45%, transparent 72%)",
          transform: `translate3d(${scrollProgress * 12}vw, ${scrollProgress * 18}vh, 0)`,
        }}
      />
      <div
        className="absolute top-[28%] -right-[16%] w-[52vw] h-[52vw] rounded-full blur-[140px] opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(255,140,70,0.6) 0%, rgba(255,255,255,0.12) 48%, transparent 74%)",
          transform: `translate3d(${-scrollProgress * 16}vw, ${-scrollProgress * 10}vh, 0)`,
        }}
      />
      <div
        className="absolute -bottom-[24%] left-[24%] w-[55vw] h-[55vw] rounded-full blur-[150px] opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(255,90,31,0.5) 0%, transparent 70%)",
        }}
      />

      {/* Architectural Grid + Subtle Film Grain */}
      <div className="absolute inset-0 bg-grid-ember opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]" />
      <div className="absolute inset-0 noise-overlay" />

      {/* 3D Living Ember Glass Constellation */}
      <Canvas
        camera={{ position: [0, 0, 8.5], fov: 56 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
      >
        <ambientLight intensity={0.45} color="#fff4eb" />
        <directionalLight position={[8, 6, 6]} intensity={1.8} color="#ffbe94" />
        <pointLight position={[-6, -4, 4]} intensity={2.2} color="#ff5a1f" distance={18} />
        <pointLight position={[5, 5, 2]} intensity={1.2} color="#ffffff" distance={16} />

        <Sparkles
          count={90}
          scale={14}
          size={2.2}
          speed={0.35}
          opacity={0.55}
          color="#ff9b63"
        />

        <NetworkNodes scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
