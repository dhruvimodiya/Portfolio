import React from "react";

export interface LanyardProps {
  frontImage?: string | null;
  backImage?: string | null;
  imageFit?: "cover" | "contain";
  cardColor?: string;
  orientation?: "portrait" | "landscape";
  finish?: "glossy" | "matte" | "holographic" | "metallic";
  cornerRadius?: number;
  size?: number;
  anchor?: "left" | "center" | "right";
  strapLength?: number;
  strapImage?: string | null;
  strapColor?: string;
  strapWidth?: number;
  metal?: "silver" | "gold" | "graphite";
  gravity?: number;
  damping?: number;
  elasticity?: number;
  breeze?: number;
  interactive?: boolean;
  intro?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

declare const Lanyard: React.FC<LanyardProps>;
export default Lanyard;
