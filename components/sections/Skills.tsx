"use client";

import { useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Minus, Plus, Briefcase, GraduationCap, Calendar, CheckCircle2 } from "lucide-react";
import { skills, experiences, education } from "@/lib/data";

export default function Skills() {
  const [activeSkillId, setActiveSkillId] = useState<string | null>("01");

  return (
    <section
      id="experience"
      className="chapter"
      style={{ borderTop: "1px solid var(--line)" }}
    >
      <ScrollReveal>
        <SectionLabel
          index="04"
          title="EXPERTISE & EXPERIENCE"
          subtitle="SKILLS, CAREER & EDUCATION"
        />
      </ScrollReveal>

      {/* ── Technical Skills Disciplines ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-24 items-start mb-20">
        {/* Intro */}
        <ScrollReveal delay={0.1}>
          <div>
            <h2 className="instrument-serif-regular text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-[1.05] text-[#f1eee8] mb-4">
              Core Technical
              <br />
              <em className="instrument-serif-italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#f5f1eb] via-[#ffaa80] to-[#f5f1eb]">
                Stack &amp; Disciplines.
              </em>
            </h2>
            <p className="text-sm sm:text-base text-[#aaa9a4] font-light leading-relaxed max-w-md">
              Specialized in production React, Next.js, and TypeScript architectures — from schema-driven forms to automated E2E testing pipelines.
            </p>
          </div>
        </ScrollReveal>

        {/* Accordion / List */}
        <div className="flex flex-col border-t border-[var(--line)]">
          {skills.map((skill, idx) => {
            const isOpen = activeSkillId === skill.id;
            return (
              <ScrollReveal key={skill.id} delay={0.15 + idx * 0.08}>
                <div className="border-b border-[var(--line)] py-6 sm:py-8">
                  <button
                    onClick={() => setActiveSkillId(isOpen ? null : skill.id)}
                    className="w-full flex items-center justify-between text-left group"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-4 sm:gap-6">
                      <span className="font-mono text-xs text-[#ff8c59]/80 tracking-wider">
                        {skill.id}
                      </span>
                      <span className="text-xl sm:text-2xl font-medium tracking-tight text-[#f1eee8] group-hover:text-white transition-colors">
                        {skill.category}
                      </span>
                    </div>

                    <div className="w-8 h-8 rounded-full border border-[var(--line)] flex items-center justify-center text-[#aaa9a4] group-hover:border-[#ff8c59] group-hover:text-[#ff8c59] transition-all">
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="pt-4 sm:pt-6 pl-8 sm:pl-12 animate-in fade-in slide-in-from-top-2 duration-300">
                      <h4 className="text-base sm:text-lg font-medium text-[#f1eee8] mb-2">
                        {skill.headline}
                      </h4>
                      <p className="text-sm sm:text-base text-[#aaa9a4] leading-relaxed mb-4 max-w-lg font-light">
                        {skill.description}
                      </p>
                      <div className="flex gap-2 flex-wrap">
                        {skill.stack.map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-1 rounded-full border border-[var(--line)] font-mono text-[10px] tracking-wider text-[#d5d0c8] bg-white/[0.03]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* ── Career Journey & Experience Timeline ── */}
      <div className="pt-12 border-t border-[var(--line)]">
        <ScrollReveal delay={0.1}>
          <div className="flex items-center gap-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#ff8c59]" />
            <h3 className="font-mono text-xs tracking-[0.2em] text-[#ff8c59] uppercase">
              PROFESSIONAL WORK EXPERIENCE
            </h3>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {experiences.map((exp, idx) => (
            <ScrollReveal key={exp.id} delay={0.15 + idx * 0.1}>
              <div className="h-full p-6 sm:p-7 rounded-2xl border border-[var(--line)] bg-[var(--surface)] hover:border-[#ff8c59]/40 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-0.5 rounded-full border border-[var(--line)] font-mono text-[9px] uppercase tracking-wider text-[#ff8c59] bg-[#ff8c59]/5">
                      {exp.type}
                    </span>
                    <span className="font-mono text-xs text-[#aaa9a4] flex items-center gap-1.5">
                      <Calendar size={12} className="text-[#ff8c59]" />
                      {exp.period}
                    </span>
                  </div>

                  <h4 className="text-lg sm:text-xl font-medium text-[#f1eee8] mb-1 group-hover:text-white transition-colors">
                    {exp.role}
                  </h4>
                  <div className="text-sm font-mono text-[#ff8c59] mb-4">
                    {exp.company}
                  </div>

                  <p className="text-xs sm:text-sm text-[#aaa9a4] font-light leading-relaxed mb-5">
                    {exp.description}
                  </p>

                  <ul className="space-y-2 pt-4 border-t border-[var(--line)]">
                    {exp.achievements.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-[#aaa9a4]/90 font-light leading-snug">
                        <CheckCircle2 size={12} className="text-[#ff8c59] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* ── Education Credentials ── */}
      <div className="pt-12 mt-12 border-t border-[var(--line)]">
        <ScrollReveal delay={0.1}>
          <div className="flex items-center gap-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#ff8c59]" />
            <h3 className="font-mono text-xs tracking-[0.2em] text-[#ff8c59] uppercase">
              EDUCATION &amp; ACADEMICS
            </h3>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {education.map((edu, idx) => (
            <ScrollReveal key={idx} delay={0.15 + idx * 0.1}>
              <div className="p-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl border border-[var(--line)] bg-white/[0.02] flex items-center justify-center text-[#ff8c59] shrink-0">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <h4 className="text-base font-medium text-[#f1eee8] mb-1">
                    {edu.degree}
                  </h4>
                  <p className="text-xs font-mono text-[#aaa9a4] mb-2">
                    {edu.institution} · {edu.location}
                  </p>
                  <span className="inline-block px-2 py-0.5 rounded-md border border-[var(--line)] font-mono text-[10px] text-[#ff8c59] bg-[#ff8c59]/5">
                    {edu.period}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
