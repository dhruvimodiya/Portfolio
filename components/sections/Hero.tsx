"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import HeroPortrait from "@/components/hero/HeroPortrait";
import AnimatedHeroGrid from "@/components/hero/AnimatedHeroGrid";
import { siteConfig } from "@/lib/data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden px-6 sm:px-10 lg:px-16 pt-24 md:pt-28 pb-8 select-none"
    >
      {/* ── Background Detail: Animated Architectural Grid with Moving Highlight Boxes ── */}
      <AnimatedHeroGrid />

      {/* ── Main Unified Container: Ensures all left elements share the exact same vertical line ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex-1 flex flex-col justify-between">
        {/* ── Topline Bar ── */}
        <div className="w-full flex items-center justify-between text-[9px] sm:text-[10px] font-mono tracking-widest uppercase text-white">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff8c59] animate-pulse" />
            <span>ENGINEER. DEVELOPER. BUILDER.</span>
          </div>
          <div className="hidden sm:block text-[#9e9d98]">
            <span>BASED IN {siteConfig.location.toUpperCase()} · THINKING BEYOND</span>
          </div>
        </div>

        {/* ── Side Note: Anchored to the exact same vertical line (left-0 inside max-w-7xl) ── */}
        <div className="hidden xl:flex flex-col gap-10 absolute left-0 top-1/2 -translate-y-1/2 text-[9px] font-mono tracking-widest text-[#777] uppercase pointer-events-none">
          <span>01 / PRESENCE</span>
          <div className="flex flex-col gap-1.5 text-[#9e9d98]">
            <span className="text-[#ff8c59] text-xs font-bold leading-none mb-1">+</span>
            <span>ENGINEERING</span>
            <span>INTERACTION</span>
            <span>HUMAN CONNECTION</span>
          </div>
        </div>

        {/* ── Center Hero Stage ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative w-full max-w-4xl mx-auto flex flex-col items-center justify-center my-auto pt-2 sm:pt-4"
        >
          {/* Central 3D Interactive Portrait */}
          <motion.div variants={itemVariants} className="w-full flex justify-center -mb-8 sm:-mb-12 md:-mb-12">
            <HeroPortrait />
          </motion.div>

          {/* Kicker Text (A HUMAN PERSPECTIVE ON TECHNOLOGY) */}
          <motion.span
            variants={itemVariants}
            className="font-mono text-[9px] sm:text-[10px] md:text-[11px] tracking-[0.25em] text-[#bbb] uppercase mb-2 relative z-20"
          >
            A HUMAN PERSPECTIVE ON TECHNOLOGY
          </motion.span>

          {/* Massive Headline across center */}
          <motion.h1
            variants={itemVariants}
            className="instrument-serif-regular text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] tracking-tight font-normal text-[#f1eee8] leading-[0.9] text-center relative z-20 mb-4"
          >
            {siteConfig.headline.first}{" "}
            <em className="instrument-serif-italic not-italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#f5f1eb] via-[#ffaa80] to-[#f5f1eb]">
              {siteConfig.headline.last}
            </em>
          </motion.h1>

          {/* Description Subtitle */}
          <motion.div variants={itemVariants} className="text-center max-w-lg sm:max-w-xl mx-auto mb-6 relative z-20 px-4">
            <p className="text-[#aaa9a4] text-sm sm:text-base md:text-lg font-light leading-relaxed">
              Frontend Engineer building scalable SaaS applications,
              <br className="hidden sm:inline" /> reusable UI architectures, and resilient web experiences.
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 relative z-20"
          >
            {/* Pill Button: Explore my work */}
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-[#121110] border border-white/[0.14] text-xs sm:text-sm text-[#f1eee8] hover:border-[#ff8c59]/60 hover:bg-[#1a1816] transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
            >
              <span>Explore my work</span>
              <ArrowDown
                size={14}
                className="transition-transform duration-300 group-hover:translate-y-0.5 text-[#ff8c59]"
              />
            </a>

            {/* Text Link: Start a conversation */}
            <a
              href="#contact"
              className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#aaa9a4] hover:text-[#f1eee8] transition-colors duration-200 py-2"
            >
              <span>Start a conversation</span>
              <ArrowUpRight
                size={14}
                className="text-[#aaa9a4] transition-all duration-300 group-hover:text-[#ff8c59] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </motion.div>
        </motion.div>

        {/* ── Bottom Bar: Scroll Indicator & Info ── */}
        <div className="w-full flex items-center justify-between text-[8px] sm:text-[9px] font-mono tracking-widest uppercase text-[#888] pt-4 border-t border-white/[0.06]">
          <a
            href="#about"
            className="flex items-center gap-2 hover:text-[#f1eee8] transition-colors group"
          >
            <span className="w-px h-5 bg-[#ff8c59] block animate-scroll-line" />
            <span>SCROLL TO DISCOVER</span>
            <ArrowDown size={11} className="transition-transform group-hover:translate-y-0.5" />
          </a>

          <div className="hidden sm:block">
            <span>BUILDING &amp; SHIPPING SINCE 2022</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hover:text-[#f1eee8] transition-colors cursor-pointer">
              AN ONGOING EXPLORATION ↗
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
