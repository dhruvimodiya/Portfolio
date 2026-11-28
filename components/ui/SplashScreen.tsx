"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MagicRings from "@/components/ui/MagicRings";

export default function SplashScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    // Show MagicRings for 3.2 seconds, then execute the circular iris reveal
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(() => {
        document.body.style.overflow = "";
      }, 1000);
    }, 3200);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="splash"
          initial={{ clipPath: "circle(150% at 50% 50%)", opacity: 1 }}
          exit={{
            clipPath: "circle(0% at 50% 50%)",
            opacity: 0.95,
          }}
          transition={{
            duration: 1.0,
            ease: [0.77, 0, 0.175, 1],
          }}
          aria-hidden="true"
          className="fixed inset-0 z-[9999] bg-[#030303] flex items-center justify-center select-none overflow-hidden"
        >
          {/* MagicRings WebGL Component from React Bits */}
          <div className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none">
            <MagicRings
              color="#d3b8b8"
              colorTwo="#ef4444"
              motion="pulse"
              ringCount={6}
              speed={1}
              lineThickness={2.5}
              glow={1.5}
              hoverScale={1.2}
              clickBurst={true}
              intro={true}
              theme="dark"
              className="w-full h-full"
            />
          </div>

          {/* Minimal name branding in center */}
          <div className="relative z-10 pointer-events-none flex flex-col items-center gap-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
              className="text-center"
            >
              <h1 className="font-syne font-bold text-2xl sm:text-3xl tracking-[0.25em] uppercase text-[#f1eee8] drop-shadow-[0_0_24px_rgba(239,68,68,0.45)]">
                Dhruvi Modiya
              </h1>
              <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.4em] uppercase text-[#d3b8b8]/80 mt-1">
                Frontend Engineer &bull; 2025
              </p>
            </motion.div>
          </div>

          {/* Bottom status badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[9px] sm:text-[10px] tracking-[0.3em] text-[#888] uppercase pointer-events-none flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] animate-ping" />
            <span>INITIALIZING EXPERIENCE</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
