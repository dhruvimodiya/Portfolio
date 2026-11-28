"use client";

import React from "react";
import { motion } from "framer-motion";
import { useMotion } from "@/components/providers/MotionProvider";

export default function AnimatedHeroGrid() {
  const { motionEnabled } = useMotion();

  const CELL_SIZE = 64; // 64px grid

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
    >
      {/* ── 1. Base Grid Lines with Radial Vignette ── */}
      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(204,220,245,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(204,220,245,0.035)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_85%_65%_at_50%_35%,black_40%,transparent_100%)]"
        style={{ backgroundSize: `${CELL_SIZE}px ${CELL_SIZE}px` }}
      />

      {/* ── 2. Traveling Horizontal Light Beam 1 (Upper Line) ── */}
      {motionEnabled && (
        <motion.div
          animate={{
            x: ["-20vw", "115vw"],
            opacity: [0, 0.9, 0.9, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[192px] left-0 h-[1.5px] w-64 bg-gradient-to-r from-transparent via-[#ff8c59] to-transparent shadow-[0_0_14px_#ff8c59]"
        />
      )}

      {/* ── 3. Traveling Horizontal Light Beam 2 (Lower Line) ── */}
      {motionEnabled && (
        <motion.div
          animate={{
            x: ["115vw", "-20vw"],
            opacity: [0, 0.75, 0.75, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4,
          }}
          className="absolute top-[448px] left-0 h-[1.5px] w-72 bg-gradient-to-r from-transparent via-[#ffaa80] to-transparent shadow-[0_0_14px_#ff8c59]"
        />
      )}

      {/* ── 4. Traveling Vertical Light Beam 1 (Left Guideline) ── */}
      {motionEnabled && (
        <motion.div
          animate={{
            y: ["-15vh", "115vh"],
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
          className="hidden sm:block absolute top-0 left-[192px] w-[1.5px] h-64 bg-gradient-to-b from-transparent via-[#ff8c59] to-transparent shadow-[0_0_14px_#ff8c59]"
        />
      )}

      {/* ── 5. Traveling Vertical Light Beam 2 (Right Guideline) ── */}
      {motionEnabled && (
        <motion.div
          animate={{
            y: ["115vh", "-15vh"],
            opacity: [0, 0.65, 0.65, 0],
          }}
          transition={{
            duration: 13,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 6,
          }}
          className="hidden md:block absolute top-0 right-[256px] w-[1.5px] h-64 bg-gradient-to-b from-transparent via-[#ff8c59] to-transparent shadow-[0_0_14px_#ff8c59]"
        />
      )}

      {/* ── 6. Traveling Vertical Light Beam 3 (Subtle Accent) ── */}
      {motionEnabled && (
        <motion.div
          animate={{
            y: ["-15vh", "115vh"],
            opacity: [0, 0.5, 0.5, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 8,
          }}
          className="hidden lg:block absolute top-0 left-[384px] w-[1.5px] h-48 bg-gradient-to-b from-transparent via-[#ffd0b8] to-transparent shadow-[0_0_10px_#ff8c59]"
        />
      )}
    </div>
  );
}
