"use client";

import SectionLabel from "@/components/ui/SectionLabel";
import ScrollReveal from "@/components/ui/ScrollReveal";
import {
  Compass,
  Workflow,
  Boxes,
  Code2,
  ScanSearch,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Understand Before Building",
    description: "Clarify user needs, business goals, and the actual problem before choosing how to build.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Analyze & Plan",
    description: "Break down requirements, map dependencies, and anticipate edge cases early.",
    icon: Workflow,
  },
  {
    number: "03",
    title: "Think Architecture",
    description: "Define component boundaries, state ownership, and predictable data flow for scale.",
    icon: Boxes,
  },
  {
    number: "04",
    title: "Build With Purpose",
    description: "Develop clean, reusable, and responsive interfaces with maintainable, type-safe code.",
    icon: Code2,
  },
  {
    number: "05",
    title: "Debug at the Root",
    description: "Reproduce issues methodically and engineer permanent fixes, never superficial patches.",
    icon: ScanSearch,
  },
  {
    number: "06",
    title: "Validate & Refine",
    description: "Test functionality, accessibility, and performance to ensure a flawless experience.",
    icon: Sparkles,
  },
];

export default function Approach() {
  return (
    <section
      id="approach"
      className="chapter relative overflow-hidden"
      style={{ borderTop: "1px solid var(--line)" }}
    >
      <ScrollReveal>
        <SectionLabel
          index="02"
          title="HOW I APPROACH"
          subtitle="METHODOLOGY"
        />
      </ScrollReveal>

      {/* Header */}
      <ScrollReveal delay={0.1}>
        <div className="max-w-3xl mb-12 sm:mb-16">
          <h2 className="instrument-serif-regular text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#f1eee8] leading-[1.05] mb-4">
            Understand the problem first.
            <br />
            <em className="instrument-serif-italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#f5f1eb] via-[#ffaa80] to-[#f5f1eb]">
              Build with intention.
            </em>
          </h2>
          <p className="text-sm sm:text-base text-[#aaa9a4] font-light leading-relaxed">
            Good frontend engineering starts with understanding user requirements and making thoughtful technical decisions — not rushing to write code.
          </p>
        </div>
      </ScrollReveal>

      {/* Minimal 6-Step Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <ScrollReveal key={step.number} delay={0.1 + idx * 0.05}>
              <div className="group h-full p-6 sm:p-7 rounded-2xl border border-[var(--line)] bg-[var(--surface)] hover:border-[#ff8c59]/40 hover:bg-[#121110] transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs font-semibold text-[#ff8c59] tracking-wider">
                      {step.number}
                    </span>
                    <div className="w-8 h-8 rounded-lg border border-[var(--line)] bg-white/[0.02] flex items-center justify-center text-[#aaa9a4] group-hover:text-[#ff8c59] group-hover:border-[#ff8c59]/30 transition-colors">
                      <Icon size={16} />
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-medium tracking-tight text-[#f1eee8] mb-2 group-hover:text-white transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#aaa9a4] font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
