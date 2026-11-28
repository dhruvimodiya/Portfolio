"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles, Code2, Layers, Cpu } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { siteConfig } from "@/lib/data";

// Dynamically import the 3D Lanyard component from React Bits with SSR disabled
const Lanyard = dynamic(() => import("@/components/ui/Lanyard"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3">
      <div className="w-48 h-64 rounded-2xl border border-[#ff8c59]/20 bg-[#141210]/60 animate-pulse flex items-center justify-center">
        <span className="font-mono text-[10px] text-[#ff8c59]/60 tracking-widest uppercase">
          Loading 3D Badge...
        </span>
      </div>
    </div>
  ),
});

const roles = [
  {
    index: "01",
    title: "Frontend & SaaS Architecture",
    description: "Building scalable, maintainable SaaS web applications using modern React.js, Next.js, and TypeScript.",
    icon: Code2,
    tags: ["Next.js", "React.js", "TypeScript"],
  },
  {
    index: "02",
    title: "Dynamic Form Systems",
    description: "Engineering complex, schema-driven nested form architectures with React Hook Form, Zod, and Redux Toolkit.",
    icon: Layers,
    tags: ["React Hook Form", "Zod", "Redux Toolkit"],
  },
  {
    index: "03",
    title: "UI Systems & Design Engineering",
    description: "Designing reusable, responsive component libraries with Tailwind CSS and shadcn/ui for multi-role platforms.",
    icon: Sparkles,
    tags: ["Tailwind CSS", "shadcn/ui", "Responsive UX"],
  },
  {
    index: "04",
    title: "Testing & DevOps Automation",
    description: "Ensuring high release confidence and deployment reliability with Playwright E2E testing and GitHub Actions CI/CD.",
    icon: Cpu,
    tags: ["Playwright", "CI/CD", "REST APIs"],
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="chapter relative overflow-hidden"
      style={{ borderTop: "1px solid var(--line)" }}
    >
      {/* ── Ambient Background Glow behind Lanyard ── */}
      {/* <div
        aria-hidden="true"
        className="absolute top-1/4 left-10 md:left-24 w-[360px] md:w-[480px] h-[360px] md:h-[480px] rounded-full bg-[radial-gradient(circle,rgba(255,140,89,0.1)_0%,transparent_70%)] blur-3xl pointer-events-none"
      /> */}

      <ScrollReveal>
        <SectionLabel
          index="01"
          title="ABOUT ME"
          subtitle="BACKGROUND & PERSPECTIVE"
        />
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* ── Left Column: 3D Physics Lanyard ID Badge (React Bits) ── */}
        <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
          {/* Hanging Lanyard Container with smooth scroll drop-in animation */}
          <motion.div
            initial={{ y: -160, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{
              type: "spring",
              damping: 18,
              stiffness: 75,
              delay: 0.15,
            }}
            className="w-full h-[520px] sm:h-[600px] lg:h-[680px] relative rounded-3xl border border-white/[0.05] bg-[radial-gradient(ellipse_at_top,rgba(255,140,89,0.06)_0%,transparent_75%)] overflow-hidden shadow-[inset_0_1px_rgba(255,255,255,0.08),0_20px_50px_rgba(0,0,0,0.5)]"
          >
            <Lanyard
              frontImage="/images/lanyard-badge.png"
              backImage="/images/lanyard-badge.png"
              imageFit="cover"
              cardColor="#141416"
              finish="matte"
              strapColor="#353434ff"
              metal="silver"
              gravity={0.9}
              damping={0.62}
              elasticity={0.45}
              breeze={0.35}
              size={0.72}
              strapLength={0.45}
              className="w-full h-full cursor-grab active:cursor-grabbing"
            />

            {/* Interactive Badge Tooltip Hint */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full border border-white/[0.08] bg-[#0c0b0a]/80 backdrop-blur-md font-mono text-[9px] uppercase tracking-widest text-[#aaa9a4] pointer-events-none flex items-center gap-1.5 shadow-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff8c59] animate-pulse" />
              <span>Drag · Toss · Flip Badge</span>
            </div>
          </motion.div>
        </div>

        {/* ── Right Column: Roles, Story & Description ── */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <ScrollReveal delay={0.1}>
            <span className="font-mono text-[10px] md:text-xs tracking-[0.25em] text-[#ff8c59] uppercase mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff8c59]" />
              FRONTEND ENGINEER · SAAS SPECIALIST
            </span>

            <h2 className="instrument-serif-regular text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-[#f1eee8] leading-[1.0] mb-6">
              Engineering with precision.
              <br />
              <em className="instrument-serif-italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#f5f1eb] via-[#ffaa80] to-[#f5f1eb]">
                Delivering with intention.
              </em>
            </h2>

            <p className="text-base sm:text-lg text-[#aaa9a4] font-light leading-relaxed mb-4">
              I&apos;m <span className="text-[#f1eee8] font-normal">Dhruvi Modiya</span>, a Frontend Engineer with nearly 2 years of experience building scalable, production-ready SaaS applications using React.js, Next.js, and TypeScript.
            </p>

            <p className="text-sm sm:text-base text-[#aaa9a4]/90 font-light leading-relaxed mb-8">
              Currently engineering frontend architectures at <span className="text-[#f1eee8] font-medium">GroveTech Solutions LLC</span>, previously at <span className="text-[#f1eee8] font-medium">Algobrain AI</span>. I specialize in developing reusable UI component systems, managing complex state and schema-driven forms, integrating REST APIs, and automating test coverage with Playwright.
            </p>
          </ScrollReveal>

          {/* ── Roles & Capabilities Grid ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8">
            {roles.map((role, idx) => {
              const Icon = role.icon;
              return (
                <ScrollReveal key={role.index} delay={0.15 + idx * 0.08}>
                  <div className="p-5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] hover:border-[#ff8c59]/50 transition-all duration-300 group">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-8 h-8 rounded-lg border border-[var(--line)] bg-white/[0.02] flex items-center justify-center text-[#ff8c59] group-hover:scale-105 transition-transform">
                        <Icon size={16} />
                      </div>
                      <span className="font-mono text-[10px] text-[#ff8c59]/80 tracking-widest">
                        {role.index}
                      </span>
                    </div>

                    <h3 className="text-base font-medium text-[#f1eee8] mb-1.5 group-hover:text-white transition-colors">
                      {role.title}
                    </h3>
                    <p className="text-xs text-[#aaa9a4] font-light leading-relaxed mb-3">
                      {role.description}
                    </p>

                    <div className="flex gap-1.5 flex-wrap">
                      {role.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md border border-[var(--line)] font-mono text-[9px] tracking-wider text-[#aaa9a4] bg-white/[0.02]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* ── Quick Highlights & CTAs ── */}
          <ScrollReveal delay={0.35} className="w-full">
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[var(--line)] w-full">
              <div className="flex items-center gap-6 text-xs font-mono text-[#aaa9a4]">
                <div>
                  <span className="text-[#f1eee8] font-bold text-base block font-mono">~2</span>
                  <span className="text-[10px] uppercase tracking-wider text-[#888]">Years Experience</span>
                </div>
                <div className="w-px h-8 bg-[var(--line)]" />
                <div>
                  <span className="text-[#ff8c59] font-bold text-base block font-mono">M.Sc. IT</span>
                  <span className="text-[10px] uppercase tracking-wider text-[#888]">Babu Madhav Inst.</span>
                </div>
                <div className="w-px h-8 bg-[var(--line)] hidden sm:block" />
                <div className="hidden sm:block">
                  <span className="text-[#f1eee8] font-bold text-base block font-mono">Gujarat, India</span>
                  <span className="text-[10px] uppercase tracking-wider text-[#888]">Remote &amp; On-Site</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141210] border border-white/[0.14] text-xs text-[#f1eee8] hover:border-[#ff8c59]/70 hover:bg-[#1c1a18] transition-all duration-300"
                >
                  <span>Explore Work</span>
                  <ArrowDown size={13} className="text-[#ff8c59] group-hover:translate-y-0.5 transition-transform" />
                </a>

                <a
                  href="#contact"
                  className="group inline-flex items-center gap-1.5 text-xs text-[#aaa9a4] hover:text-[#ff8c59] transition-colors py-2 px-2"
                >
                  <span>Get in touch</span>
                  <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
