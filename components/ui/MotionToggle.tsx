"use client";

import { Play, Pause } from "lucide-react";
import { useMotion } from "@/components/providers/MotionProvider";

export default function MotionToggle() {
  const { motionEnabled, toggleMotion } = useMotion();

  return (
    <button
      className="motion-toggle"
      aria-label={motionEnabled ? "Disable animations" : "Enable animations"}
      aria-pressed={!motionEnabled}
      onClick={toggleMotion}
    >
      {motionEnabled ? <Pause size={9} /> : <Play size={9} />}
      <span>MOTION {motionEnabled ? "ON" : "OFF"}</span>
    </button>
  );
}
