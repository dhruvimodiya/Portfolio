"use client";

import { useRef, useEffect } from "react";
import { motion, useInView, useAnimation, Variant } from "framer-motion";
import { useMotion } from "@/components/providers/MotionProvider";

interface RevealTextProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  delay?: number;
  className?: string;
}

const maskVariants: { hidden: Variant; visible: Variant } = {
  hidden: { y: "105%" },
  visible: (delay: number) => ({
    y: "0%",
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
      delay,
    },
  }),
};

export default function RevealText({
  children,
  as: Tag = "div",
  delay = 0,
  className,
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    margin: "-10% 0px",
  });
  const controls = useAnimation();
  const { motionEnabled } = useMotion();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  if (!motionEnabled) {
    return (
      <Tag ref={ref as React.RefObject<HTMLElement & HTMLHeadingElement>} className={className}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref as React.RefObject<HTMLElement & HTMLHeadingElement>}
      className={`line-mask ${className ?? ""}`}
      style={{ overflow: "hidden" }}
    >
      <motion.span
        style={{ display: "block" }}
        variants={maskVariants}
        initial="hidden"
        animate={controls}
        custom={delay}
      >
        {children}
      </motion.span>
    </Tag>
  );
}
