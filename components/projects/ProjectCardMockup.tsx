"use client";

import React from "react";
import {
  Users,
  Video,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Layers,
  Sparkles,
  ExternalLink,
  Search,
  Activity,
  ArrowUpRight,
} from "lucide-react";

interface ProjectCardMockupProps {
  projectId: string;
  accentColor: string;
}

export default function ProjectCardMockup({
  projectId,
  accentColor,
}: ProjectCardMockupProps) {
  if (projectId === "01") {
    // ── MSXPO: Virtual Event Management Platform Mockup ──
    return (
      <div className="w-full h-full bg-[#0a0a0c] rounded-2xl border border-white/[0.08] shadow-2xl overflow-hidden flex flex-col text-[#e4e2de] text-xs select-none">
        {/* App Titlebar / Window Header */}
        <div className="h-10 px-4 bg-[#121114] border-b border-white/[0.06] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 mr-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/70" />
            </div>
            <span className="font-mono text-[10px] text-[#ff8c59] font-medium tracking-wider">
              MSXPO LIVE
            </span>
            <span className="text-[10px] text-[#777] hidden sm:inline">· Global Tech Expo 2026</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#ff5e7e]/15 text-[#ff5e7e] font-mono text-[9px] border border-[#ff5e7e]/25">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff5e7e] animate-pulse" />
              LIVE · 4,280
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded border border-white/[0.08] text-[9px] font-mono text-[#aaa9a4] bg-white/[0.02]">
              Super Admin
            </span>
          </div>
        </div>

        {/* Inner Virtual Stage Interface */}
        <div className="flex-1 p-3 sm:p-4 grid grid-cols-1 md:grid-cols-12 gap-3 overflow-hidden bg-gradient-to-b from-[#0e0d11] to-[#070609]">
          {/* Main Stage Video Player Area */}
          <div className="md:col-span-8 flex flex-col gap-2.5">
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-white/[0.08] bg-[#141218] flex flex-col justify-between p-3.5 shadow-inner">
              <div className="flex items-center justify-between z-10">
                <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-[9px] font-mono text-white/90 border border-white/10 flex items-center gap-1.5">
                  <Video size={10} className="text-[#ff5e7e]" />
                  Main Stage 01
                </span>
                <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-[9px] font-mono text-white/70 border border-white/10">
                  1080p · 60fps
                </span>
              </div>

              {/* Central Graphic Simulation */}
              <div className="my-auto flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#ff5e7e]/30 to-[#ff8c59]/30 border border-[#ff5e7e]/40 flex items-center justify-center mb-2 shadow-lg">
                  <Sparkles size={20} className="text-[#ff8c59]" />
                </div>
                <h4 className="text-sm sm:text-base font-medium text-white mb-0.5">
                  Keynote: Scalable Next.js 15 Architectures
                </h4>
                <p className="text-[10px] text-[#aaa9a4] font-mono">
                  Role-Based Access Control · Dynamic Booths · Live Audio
                </p>
              </div>

              {/* Video Bottom Controls Overlay */}
              <div className="flex items-center justify-between text-[10px] font-mono text-white/80 z-10 pt-2 border-t border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <span className="text-[#ff5e7e]">● 48:12</span>
                  <span className="text-[#777]">/ 01:30:00</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-white/[0.08] text-[9px]">HD</span>
                  <span className="px-1.5 py-0.5 rounded bg-white/[0.08] text-[9px]">Mute (M)</span>
                </div>
              </div>
            </div>

            {/* Quick Action Booth Bar */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { name: "Expo Booth A-1", role: "Vercel Stage", count: "1.2k active" },
                { name: "Breakout Room 02", role: "TypeScript Lab", count: "840 active" },
                { name: "1:1 Meet Pods", role: "Speed Networking", count: "320 calls" },
              ].map((booth, i) => (
                <div
                  key={i}
                  className="p-2 rounded-lg border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05] transition-colors"
                >
                  <div className="font-medium text-white text-[10px] truncate">{booth.name}</div>
                  <div className="text-[9px] text-[#ff8c59] font-mono">{booth.role}</div>
                  <div className="text-[8px] text-[#777] font-mono">{booth.count}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar: Real-time Live Chat & RBAC Feeds */}
          <div className="md:col-span-4 rounded-xl border border-white/[0.08] bg-[#121016] flex flex-col justify-between overflow-hidden">
            <div className="p-2.5 border-b border-white/[0.06] flex items-center justify-between">
              <span className="font-mono text-[10px] text-white flex items-center gap-1.5 font-medium">
                <MessageSquare size={11} className="text-[#ff5e7e]" />
                Live Booth Chat
              </span>
              <span className="text-[9px] font-mono text-[#ff8c59]">Active</span>
            </div>

            <div className="flex-1 p-2.5 flex flex-col gap-2 overflow-y-auto font-sans text-[10px] leading-relaxed">
              <div className="p-1.5 rounded bg-white/[0.03] border border-white/[0.04]">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="font-medium text-white text-[9px]">Elena (Host)</span>
                  <span className="text-[8px] font-mono text-[#777]">11:24</span>
                </div>
                <p className="text-[#aaa9a4] text-[9px]">
                  Welcome to MSXPO! Ask any questions for the panel in this booth.
                </p>
              </div>

              <div className="p-1.5 rounded bg-white/[0.03] border border-white/[0.04]">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="font-medium text-[#ff8c59] text-[9px]">Rahul M.</span>
                  <span className="text-[8px] font-mono text-[#777]">11:25</span>
                </div>
                <p className="text-[#aaa9a4] text-[9px]">
                  The schema-driven form validation is super responsive!
                </p>
              </div>

              <div className="p-1.5 rounded bg-white/[0.03] border border-white/[0.04]">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="font-medium text-white text-[9px]">Sarah (Visitor)</span>
                  <span className="text-[8px] font-mono text-[#777]">11:26</span>
                </div>
                <p className="text-[#aaa9a4] text-[9px]">
                  Connecting to the booth audio call right now.
                </p>
              </div>
            </div>

            <div className="p-2 border-t border-white/[0.06] bg-[#0c0a10]">
              <div className="h-6 px-2 rounded border border-white/[0.08] bg-black/40 flex items-center justify-between text-[9px] text-[#666]">
                <span>Type a message...</span>
                <span className="font-mono text-[8px] text-[#ff5e7e]">Send ↵</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "02") {
    // ── SaaS Workspace Platform Mockup ──
    return (
      <div className="w-full h-full bg-[#070b14] rounded-2xl border border-white/[0.08] shadow-2xl overflow-hidden flex flex-col text-[#e4e2de] text-xs select-none">
        {/* Titlebar */}
        <div className="h-10 px-4 bg-[#0d1628] border-b border-white/[0.06] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 mr-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/70" />
            </div>
            <span className="font-mono text-[10px] text-[#60a5fa] font-medium tracking-wider">
              WORKSPACE OS
            </span>
            <span className="text-[10px] text-[#777] hidden sm:inline">· Enterprise Operations</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#3b82f6]/15 text-[#60a5fa] font-mono text-[9px] border border-[#3b82f6]/25">
              <Activity size={10} className="animate-spin" />
              Sync: OK
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded border border-white/[0.08] text-[9px] font-mono text-[#aaa9a4] bg-white/[0.02]">
              Admin View
            </span>
          </div>
        </div>

        {/* Dashboard View */}
        <div className="flex-1 p-3 sm:p-4 grid grid-cols-1 md:grid-cols-12 gap-3 overflow-hidden bg-gradient-to-b from-[#0b1322] to-[#050810]">
          {/* Left Mini Sidebar */}
          <div className="hidden md:flex md:col-span-3 rounded-xl border border-white/[0.06] bg-[#0c1424] flex-col p-2.5 gap-1.5">
            <div className="px-2 py-1 font-mono text-[9px] text-[#777] uppercase tracking-wider mb-1">
              Modules
            </div>
            {[
              { label: "Dashboard", active: true },
              { label: "Employees (148)", active: false },
              { label: "Attendance & Logs", active: false },
              { label: "Leave Requests (3)", active: false },
              { label: "Project Sprints", active: false },
              { label: "Audit Reports", active: false },
            ].map((item, i) => (
              <div
                key={i}
                className={`px-2.5 py-1.5 rounded-lg text-[10px] font-medium transition-colors flex items-center justify-between ${
                  item.active
                    ? "bg-[#3b82f6]/15 text-[#60a5fa] border border-[#3b82f6]/30 font-semibold"
                    : "text-[#aaa9a4] hover:bg-white/[0.03] hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                {item.active && <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />}
              </div>
            ))}
          </div>

          {/* Right Content Deck */}
          <div className="md:col-span-9 flex flex-col gap-3">
            {/* Top Metric Cards */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-2.5 rounded-xl border border-white/[0.08] bg-[#0f192c] flex flex-col">
                <span className="text-[9px] font-mono text-[#aaa9a4]">ATTENDANCE RATE</span>
                <span className="text-base sm:text-lg font-bold text-white font-mono mt-0.5">98.4%</span>
                <span className="text-[8px] text-[#22c55e] font-mono mt-0.5">↑ 2.1% this week</span>
              </div>

              <div className="p-2.5 rounded-xl border border-white/[0.08] bg-[#0f192c] flex flex-col">
                <span className="text-[9px] font-mono text-[#aaa9a4]">PENDING LEAVES</span>
                <span className="text-base sm:text-lg font-bold text-[#60a5fa] font-mono mt-0.5">03 Req</span>
                <span className="text-[8px] text-[#aaa9a4] font-mono mt-0.5">Requires Approval</span>
              </div>

              <div className="p-2.5 rounded-xl border border-white/[0.08] bg-[#0f192c] flex flex-col">
                <span className="text-[9px] font-mono text-[#aaa9a4]">ACTIVE TASKS</span>
                <span className="text-base sm:text-lg font-bold text-white font-mono mt-0.5">42 Active</span>
                <span className="text-[8px] text-[#60a5fa] font-mono mt-0.5">14 in review</span>
              </div>
            </div>

            {/* Attendance & Leave Table Simulation */}
            <div className="flex-1 rounded-xl border border-white/[0.08] bg-[#0e172a] p-3 flex flex-col">
              <div className="flex items-center justify-between pb-2 border-b border-white/[0.06] mb-2 font-mono text-[9px] text-[#777]">
                <span>RECENT EMPLOYEE ACTIVITY</span>
                <span>STATUS</span>
              </div>

              <div className="flex flex-col gap-2 font-sans text-[10px]">
                {[
                  { name: "Devon Vance", role: "Frontend Dev", dept: "Engineering", status: "Present", color: "bg-emerald-500/20 text-emerald-400" },
                  { name: "Ananya Sharma", role: "Product Designer", dept: "Design", status: "Leave Pending", color: "bg-amber-500/20 text-amber-300" },
                  { name: "Marcus Chen", role: "QA Engineer", dept: "Quality", status: "Remote Active", color: "bg-blue-500/20 text-blue-400" },
                  { name: "Sophia Miller", role: "DevOps Lead", dept: "Platform", status: "Present", color: "bg-emerald-500/20 text-emerald-400" },
                ].map((row, i) => (
                  <div
                    key={i}
                    className="p-1.5 rounded-lg border border-white/[0.03] bg-white/[0.02] flex items-center justify-between hover:bg-white/[0.04] transition-colors"
                  >
                    <div>
                      <span className="font-medium text-white block text-[10px]">{row.name}</span>
                      <span className="text-[9px] text-[#777] font-mono">{row.role} · {row.dept}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded font-mono text-[8px] ${row.color}`}>
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Sawariyashakti: Company Corporate Website Mockup ──
  return (
    <div className="w-full h-full bg-[#0a0805] rounded-2xl border border-white/[0.08] shadow-2xl overflow-hidden flex flex-col text-[#e4e2de] text-xs select-none">
      {/* Titlebar */}
      <div className="h-10 px-4 bg-[#140f08] border-b border-white/[0.06] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/70" />
          </div>
          <span className="font-mono text-[10px] text-[#fbbf24] font-medium tracking-wider">
            SAWARIYASHAKTI
          </span>
          <span className="text-[10px] text-[#777] hidden sm:inline">· Corporate Web Platform</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#f59e0b]/15 text-[#fbbf24] font-mono text-[9px] border border-[#f59e0b]/25">
            ⚡ 99/100 Vercel Speed
          </span>
          <span className="hidden sm:inline-block px-2 py-0.5 rounded border border-white/[0.08] text-[9px] font-mono text-[#aaa9a4] bg-white/[0.02]">
            React · Tailwind
          </span>
        </div>
      </div>

      {/* Website View */}
      <div className="flex-1 p-3 sm:p-5 flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#140e06] to-[#070503]">
        {/* Mockup Header Navigation */}
        <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
          <div className="font-serif text-sm text-[#f5ede3] tracking-wide font-normal">
            Sawariya<span className="text-[#fbbf24] italic">shakti</span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[9px] text-[#aaa9a4]">
            <span className="hover:text-white cursor-pointer">About</span>
            <span className="hover:text-white cursor-pointer">Collections</span>
            <span className="hover:text-white cursor-pointer">Quality</span>
            <span className="px-2 py-0.5 rounded-full border border-[#f59e0b]/40 text-[#fbbf24] bg-[#f59e0b]/10">
              Contact ↗
            </span>
          </div>
        </div>

        {/* Hero Banner Simulation */}
        <div className="my-auto py-3 text-center flex flex-col items-center">
          <span className="font-mono text-[9px] tracking-[0.25em] text-[#fbbf24] uppercase mb-2">
            TEXTILE ENGINEERING &amp; GLOBAL LOGISTICS
          </span>
          <h3 className="instrument-serif-regular text-2xl sm:text-3xl text-white font-normal tracking-tight mb-2 max-w-md">
            Pioneering Precision in Global Apparel Supply Chains
          </h3>
          <p className="text-[10px] text-[#aaa9a4] max-w-sm mb-4 font-light leading-relaxed">
            Delivering high-tensile, eco-certified textiles with modern responsive web architecture deployed on Vercel.
          </p>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#f59e0b] text-black font-semibold text-[9px] shadow-md">
              Explore Catalog ↓
            </span>
            <span className="px-3 py-1 rounded-full border border-white/10 text-white text-[9px]">
              Brand Story ↗
            </span>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/[0.06]">
          <div className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.04]">
            <div className="font-mono text-sm text-white font-bold">500K+</div>
            <div className="text-[8px] text-[#aaa9a4] font-mono">Monthly Capacity</div>
          </div>
          <div className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.04]">
            <div className="font-mono text-sm text-[#fbbf24] font-bold">100%</div>
            <div className="text-[8px] text-[#aaa9a4] font-mono">Eco Certification</div>
          </div>
          <div className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.04]">
            <div className="font-mono text-sm text-white font-bold">0.4s</div>
            <div className="text-[8px] text-[#aaa9a4] font-mono">Vercel Load Time</div>
          </div>
        </div>
      </div>
    </div>
  );
}
