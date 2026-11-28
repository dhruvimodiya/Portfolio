"use client";

import { ArrowUpRight } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import ScrollReveal from "@/components/ui/ScrollReveal";
import LiveDot from "@/components/ui/LiveDot";
import { siteConfig } from "@/lib/data";

export default function Contact() {
  return (
    <section
      id="contact"
      className="chapter"
      style={{ borderTop: "1px solid var(--line)" }}
    >
      <ScrollReveal>
        <SectionLabel
          index="05"
          title="LET'S TALK"
          subtitle="OPEN TO OPPORTUNITIES"
        />
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-24 items-center">
        {/* CTA copy */}
        <ScrollReveal delay={0.1}>
          <div>
            <div className="flex items-center gap-2 mb-6 font-mono text-[11px] tracking-widest text-[#aaa9a4] uppercase">
              <LiveDot />
              Available for new projects
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight leading-[0.98] mb-6">
              Have a project
              <br />
              <em>in mind?</em>
            </h2>

            <p className="text-base sm:text-lg text-[#aaa9a4] max-w-md leading-relaxed mb-8 font-light">
              I collaborate with founders, teams, and studios to design and build
              exceptional digital interfaces. Let&apos;s build something memorable.
            </p>

            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#ff8c59] text-[#030303] text-sm font-semibold tracking-wide hover:bg-[#ff9d71] transition-all duration-300 shadow-[0_0_24px_rgba(255,140,89,0.4)] hover:scale-[1.02]"
            >
              <span>{siteConfig.email}</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </ScrollReveal>

        {/* Social / Direct Channels */}
        <ScrollReveal delay={0.25}>
          <div className="border border-[var(--line)] rounded-2xl p-6 sm:p-10 bg-[var(--surface)] backdrop-blur-md">
            <span className="eyebrow block mb-6 text-[#ff8c59] tracking-widest text-xs">
              CHANNELS
            </span>

            <div className="flex flex-col border-t border-[var(--line)]">
              {[
                { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
                { label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s+/g, '')}` },
                { label: "LinkedIn", value: "dhruvi-modiya", href: siteConfig.social.linkedin },
                { label: "GitHub", value: "dhruvimodiya", href: siteConfig.social.github },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-4 border-b border-[var(--line)] group hover:border-[#ff8c59]/50 transition-colors"
                >
                  <span className="text-sm font-medium text-[#f1eee8] group-hover:text-white transition-colors">
                    {item.label}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#aaa9a4] group-hover:text-[#ff8c59] transition-colors">
                    <span>{item.value}</span>
                    <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </a>
              ))}
            </div>

            <p className="mt-8 text-xs font-mono text-[#aaa9a4]/70 tracking-wider uppercase">
              Location: {siteConfig.location} · Remote worldwide
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
