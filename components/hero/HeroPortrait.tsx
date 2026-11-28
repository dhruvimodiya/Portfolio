"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useMotion } from "@/components/providers/MotionProvider";

export default function HeroPortrait() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { motionEnabled } = useMotion();

  // Mouse tilt physics values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for fluid, lag-free tilt
  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // 3D rotations based on cursor
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const glowX = useTransform(smoothX, [-0.5, 0.5], [-25, 25]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || !motionEnabled) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center cursor-default select-none py-2"
      style={{ perspective: 1200 }}
    >
      {/* ── Ambient Warm Glow Halo (shifts in opposite parallax) ── */}
      <motion.div
        style={{
          x: motionEnabled ? glowX : 0,
          y: motionEnabled ? glowY : 0,
        }}
        aria-hidden="true"
        className="absolute top-2 sm:top-6 left-1/2 -translate-x-1/2 w-[280px] sm:w-[380px] md:w-[460px] h-[280px] sm:h-[380px] md:h-[460px] rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(255,140,89,0.32)_0%,rgba(255,140,89,0.12)_45%,rgba(255,140,89,0.02)_70%,transparent_85%)] blur-2xl pointer-events-none"
      />

      {/* ── Secondary Subtle Edge Glow ── */}
      <div
        aria-hidden="true"
        className="absolute top-10 left-1/2 -translate-x-1/2 w-[220px] sm:w-[300px] h-[220px] sm:h-[300px] rounded-full bg-[radial-gradient(circle,rgba(255,200,160,0.18)_0%,transparent_70%)] blur-xl pointer-events-none"
      />

      {/* ── 3D Tilting Portrait Container ── */}
      {/* <motion.div
        className="relative w-[280px] sm:w-[360px] md:w-[420px] aspect-[4/4.5] flex items-center justify-center"
      > */}
      {/* Portrait Image with cinematic monochrome contrast & soft fade mask */}
      {/* <div className="relative w-full h-full [mask-image:linear-gradient(to_bottom,black_60%,transparent_98%)] [-webkit-mask-image:linear-gradient(to_bottom,black_60%,transparent_98%)]"> */}
      {/* <Image
            src="/images/dhruvi.png"
            alt="Dhruvi Modiya"
            fill
            priority
            sizes="(max-width: 640px) 280px, (max-width: 768px) 360px, 420px"
            className="object-cover object-top grayscale contrast-[1.18] brightness-[0.94] filter transition-all duration-700"
          /> */}

      {/* Warm Tint Overlay to match the signature coral lighting */}
      {/* <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(255,140,89,0.14)_0%,transparent_75%)] mix-blend-screen pointer-events-none"
          /> */}

      {/* Subtle Film Grain / Vignette Edge */}
      {/* <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(3,3,3,0.65)_100%)] pointer-events-none"
          /> */}
      {/* </div> */}
      {/* </motion.div> */}
    </div>
  );
}
