"use client";

import dynamic from "next/dynamic";

// Lazy-load the R3F canvas to eliminate SSR hydration issues and keep initial bundle fast
const ParticleScene = dynamic(() => import("./ParticleScene"), {
  ssr: false,
  loading: () => (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="w-56 h-56 rounded-full border border-[#ff8c59]/20 bg-[radial-gradient(circle_at_40%_40%,rgba(255,140,89,0.18)_0%,transparent_70%)] animate-pulse" />
    </div>
  ),
});

export default function HeroScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Ambient background glow ring behind 3D visual */}
      <div
        aria-hidden="true"
        className="absolute w-[80%] h-[80%] rounded-full bg-[radial-gradient(circle,rgba(255,140,89,0.12)_0%,rgba(255,140,89,0.03)_50%,transparent_70%)] blur-2xl pointer-events-none"
      />

      {/* Decorative concentric dashed depth rings */}
      <div
        aria-hidden="true"
        className="absolute w-[85%] h-[85%] rounded-full border border-[#ff8c59]/10 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute w-[105%] h-[105%] rounded-full border border-[#ccdcf5]/5 border-dashed pointer-events-none"
      />

      {/* Canvas container */}
      <div className="relative z-10 w-full h-full">
        <ParticleScene />
      </div>
    </div>
  );
}
