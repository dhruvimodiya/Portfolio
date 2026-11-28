"use client";

import React, { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import HeroGraphicComposition from "./HeroGraphicComposition";

export default function ParticleScene() {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div
      className={`relative w-full h-full transition-opacity duration-1000 ease-out ${
        mounted ? "opacity-100" : "opacity-0"
      }`}
    >
      <Canvas
        camera={{
          position: [0, 0.2, isMobile ? 6.2 : 4.8],
          fov: isMobile ? 50 : 45,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
        dpr={[1, 1.75]}
        shadows
      >
        <HeroGraphicComposition />
      </Canvas>
    </div>
  );
}
