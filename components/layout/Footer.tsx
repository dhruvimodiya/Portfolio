"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { siteConfig } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="px-[var(--gutter)] pt-16 sm:pt-20 pb-12 border-t border-[var(--line)] bg-[#050505]">
      <ScrollReveal>
        <div className="flex justify-between items-end flex-wrap gap-8 mb-12">
          <div>
            <p className="text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-[1.05] mb-6">
              Let&apos;s build
              <br />
              <em className="text-[#ff8c59] font-serif not-italic font-normal">together.</em>
            </p>
            <p className="text-sm font-mono text-[#aaa9a4] tracking-wider uppercase">
              {siteConfig.name} — {siteConfig.role}
            </p>
          </div>

          <div className="flex gap-4 sm:gap-6 flex-wrap">
            {Object.entries(siteConfig.social).map(([platform, href]) => (
              <a
                key={platform}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono tracking-wider uppercase text-[#aaa9a4] hover:text-[#ff8c59] transition-colors"
              >
                <span>{platform}</span>
                <ArrowUpRight size={13} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center flex-wrap gap-4 pt-6 border-t border-[var(--line)] text-[10px] font-mono tracking-widest text-[#aaa9a4]/60 uppercase">
          <span>DESIGNED &amp; DEVELOPED WITH CARE</span>
          <span>© {new Date().getFullYear()} DHRUVI MODIYA</span>
          <span>ALL RIGHTS RESERVED</span>
        </div>
      </ScrollReveal>
    </footer>
  );
}
