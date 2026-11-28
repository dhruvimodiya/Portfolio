"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navItems = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Approach", href: "#approach" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
];

export default function Navbar() {
  const [activeTab, setActiveTab] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const scrollPosition = window.scrollY + 200;

      const sections = [
        { id: "top", label: "Home" },
        { id: "about", label: "About" },
        { id: "approach", label: "Approach" },
        { id: "projects", label: "Projects" },
        { id: "experience", label: "Experience" },
        { id: "contact", label: "Contact" },
      ];

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveTab(sections[i].label);
            return;
          }
        }
      }

      if (window.scrollY < 200) {
        setActiveTab("Home");
      }
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="fixed top-5 left-1/2 -translate-x-1/2 z-50 flex items-center justify-center pointer-events-none"
      aria-label="Main navigation"
    >
      {/* Outer Floating Pill Dock */}
      <div className="pointer-events-auto flex items-center p-1.5 rounded-full bg-[#161616]/90 border border-white/[0.08] backdrop-blur-xl shadow-[0_16px_40px_rgba(0,0,0,0.65),inset_0_1px_rgba(255,255,255,0.12)]">
        
        {/* Navigation Items Group: Home, About, Approach, Projects, Experience */}
        <nav className="flex items-center gap-1 sm:gap-1.5 px-1">
          {navItems.map(({ label, href }) => {
            const isActive = activeTab === label;
            return (
              <Link
                key={label}
                href={href}
                onClick={() => setActiveTab(label)}
                className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 select-none whitespace-nowrap ${
                  isActive
                    ? "bg-[#292929] text-white shadow-[inset_0_1px_rgba(255,255,255,0.18),0_2px_8px_rgba(0,0,0,0.4)] border border-white/[0.08]"
                    : "text-[#9e9e9e] hover:text-[#e5e5e5] hover:bg-white/[0.04]"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Separator / Spacing */}
        <div className="w-1.5" />

        {/* Let's Talk CTA Pill Button */}
        <Link
          href="#contact"
          onClick={() => setActiveTab("Contact")}
          className={`inline-flex items-center justify-center px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium border border-white/[0.1] shadow-[inset_0_1px_rgba(255,255,255,0.18),0_2px_8px_rgba(0,0,0,0.35)] transition-all duration-200 select-none whitespace-nowrap active:scale-[0.98] ${
            activeTab === "Contact"
              ? "bg-[#333333] text-white border-white/[0.2]"
              : "bg-[#292929] hover:bg-[#333333] text-white"
          }`}
        >
          Let&apos;s talk
        </Link>

        {/* Mobile Hamburger toggle for very small screens */}
        <button
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="md:hidden ml-1 p-2 rounded-full text-[#9e9e9e] hover:text-white hover:bg-white/[0.06]"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden pointer-events-auto absolute top-full mt-2 left-1/2 -translate-x-1/2 w-64 p-3 rounded-2xl bg-[#161616]/98 border border-white/[0.1] backdrop-blur-2xl shadow-2xl flex flex-col gap-1 z-50">
          {navItems.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={() => {
                setActiveTab(label);
                setMobileMenuOpen(false);
              }}
              className={`px-3.5 py-2 text-sm rounded-xl transition-colors ${
                activeTab === label
                  ? "bg-white/[0.08] text-white font-medium"
                  : "text-[#b0b0b0] hover:text-white hover:bg-white/[0.04]"
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => {
              setActiveTab("Contact");
              setMobileMenuOpen(false);
            }}
            className="px-3.5 py-2 text-sm text-[#e5e5e5] hover:bg-white/[0.06] rounded-xl transition-colors flex items-center justify-between border-t border-white/[0.06] mt-1 pt-2"
          >
            <span>Let&apos;s talk</span>
            <ArrowUpRight size={14} className="text-[#ff8c59]" />
          </Link>
        </div>
      )}
    </header>
  );
}
