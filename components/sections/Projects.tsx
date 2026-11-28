"use client";

import { useEffect, useState, useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  MotionValue,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import ProjectCardMockup from "@/components/projects/ProjectCardMockup";
import { useLenis } from "@/components/providers/LenisProvider";
import { projects } from "@/lib/data";

interface LeftProjectCardProps {
  project: (typeof projects)[0];
  index: number;
  smoothProgress: MotionValue<number>;
}

function LeftProjectCard({
  project,
  index,
  smoothProgress,
}: LeftProjectCardProps) {
  // Continuous smooth card stacking transforms
  // Project 0 (starts visible): scales down and fades out when Project 1 arrives
  const opacity0 = useTransform(smoothProgress, [0.31, 0.38], [1, 0]);
  const scale0 = useTransform(smoothProgress, [0.26, 0.37], [1, 0.96]);

  // Project 1: slides in, stays locked, then fades out when Project 2 arrives
  const y1 = useTransform(smoothProgress, [0.26, 0.36], [60, 0]);
  const opacity1 = useTransform(
    smoothProgress,
    [0.26, 0.33, 0.64, 0.71],
    [0, 1, 1, 0]
  );
  const scale1 = useTransform(
    smoothProgress,
    [0.26, 0.36, 0.61, 0.7],
    [0.96, 1, 1, 0.96]
  );

  // Project 2 (LAST PROJECT): slides in and stays 100% stuck and locked with right side
  const y2 = useTransform(smoothProgress, [0.59, 0.69], [60, 0]);
  const opacity2 = useTransform(smoothProgress, [0.59, 0.66, 1], [0, 1, 1]);
  const scale2 = useTransform(smoothProgress, [0.59, 0.69], [0.96, 1]);

  const y = index === 0 ? 0 : index === 1 ? y1 : y2;
  const opacity = index === 0 ? opacity0 : index === 1 ? opacity1 : opacity2;
  const scale = index === 0 ? scale0 : index === 1 ? scale1 : scale2;

  return (
    <motion.div
      style={{
        y,
        opacity,
        scale,
        zIndex: (index + 1) * 10,
        backgroundColor: project.bgSolid,
      }}
      className={`absolute inset-0 w-full h-full rounded-[28px] sm:rounded-[32px] border border-white/[0.12] bg-gradient-to-br ${project.gradient} p-4 sm:p-6 lg:p-7 overflow-hidden flex flex-col justify-between shadow-[0_28px_80px_rgba(0,0,0,0.85)] select-none`}
    >
      {/* Atmospheric Ambient Glow behind mockup */}
      <div
        aria-hidden="true"
        className="absolute -top-28 -left-28 w-88 h-88 rounded-full blur-3xl pointer-events-none opacity-45"
        style={{ backgroundColor: project.accentColor }}
      />

      {/* Card Top Row: Headline & Circular Arrow */}
      <div className="relative z-10 flex items-start justify-between gap-4 mb-4 sm:mb-6">
        <h3 className="text-sm sm:text-base md:text-lg font-medium text-white/95 leading-snug max-w-md">
          {project.headline}
        </h3>

        <a
          href={project.href}
          aria-label={`Explore ${project.name}`}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white/80 hover:text-white transition-all shrink-0 group"
        >
          <ArrowRight
            size={14}
            className="group-hover:translate-x-0.5 transition-transform"
          />
        </a>
      </div>

      {/* Card Visual — real screenshot or fallback mockup */}
      <div className="relative z-10 flex-1 w-full rounded-2xl overflow-hidden shadow-2xl border border-white/[0.08]">
        {"image" in project && project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <ProjectCardMockup
            projectId={project.id}
            accentColor={project.accentColor}
          />
        )}
      </div>
    </motion.div>

  );
}

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const lenis = useLenis();

  // Scroll progression through the 300vh track
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Locomotive-style smooth inertia spring
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 22,
    mass: 0.5,
    restDelta: 0.001,
  });

  // Update active project index based on scroll position
  useEffect(() => {
    return smoothProgress.on("change", (latest) => {
      let idx = 0;
      if (latest >= 0.64) {
        idx = 2; // Project 3 (Last Project: locked from 0.64 to 1.0)
      } else if (latest >= 0.31) {
        idx = 1; // Project 2
      } else {
        idx = 0; // Project 1
      }
      setActiveIndex(idx);
    });
  }, [smoothProgress]);

  // Smooth Locomotive scroll to a specific project
  const scrollToProject = (index: number) => {
    if (!containerRef.current) return;
    const containerTop = containerRef.current.offsetTop;
    const containerHeight = containerRef.current.offsetHeight;

    // Map project index to target scroll position
    const targetProgress = index === 0 ? 0.1 : index === 1 ? 0.48 : 0.85;
    const targetScroll =
      containerTop + targetProgress * (containerHeight - window.innerHeight);

    if (lenis) {
      lenis.scrollTo(targetScroll, {
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  const currentProject = projects[activeIndex] || projects[0];

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative h-[310vh]"
      style={{ borderTop: "1px solid var(--line)" }}
    >
      {/* ── Sticky Viewport: Perfectly pinned during the entire project scroll ── */}
      <div className="sticky top-0 h-screen flex flex-col justify-between px-[var(--gutter)] py-8 sm:py-10 overflow-hidden">
        {/* Section Header */}
        <div className="w-full shrink-0 mb-4 sm:mb-6">
          <SectionLabel
            index="03"
            title="SELECTED WORK"
            subtitle="BUILT. SHIPPED. IN THE WILD."
          />
        </div>

        {/* ── Main Two-Column Layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center flex-1 my-auto w-full max-w-7xl mx-auto">
          {/* ── Left Column: Stacked Interactive Cards (~60% width) ── */}
          <div className="lg:col-span-7 w-full relative min-h-[460px] sm:min-h-[500px] lg:h-[550px]">
            {projects.map((project, idx) => (
              <LeftProjectCard
                key={project.id}
                project={project}
                index={idx}
                smoothProgress={smoothProgress}
              />
            ))}
          </div>

          {/* ── Right Column: Project Details (Stays Stuck, Never Blinks) ── */}
          <div className="lg:col-span-5 w-full flex flex-col justify-center select-none pt-2 lg:pt-0">
            <div className="flex flex-col">
              {/* Title Row with Left Indicator */}
              <div className="flex items-center gap-3.5 sm:gap-4">
                {/* Vertical Tick Indicator: Active long dash + inactive ticks */}
                <div
                  className="flex flex-col gap-1.5 items-start justify-center shrink-0 py-1"
                  aria-label="Project indicator"
                >
                  {projects.map((p, tickIdx) => {
                    const isCurrent = tickIdx === activeIndex;
                    return (
                      <button
                        key={p.id}
                        onClick={() => scrollToProject(tickIdx)}
                        className="group p-0.5 focus:outline-none flex items-center"
                        title={p.name}
                      >
                        <span
                          className={`block rounded-full transition-all duration-300 ${isCurrent
                              ? "h-[2.5px] w-6 sm:w-7"
                              : "h-[2px] w-2.5 sm:w-3 bg-white/25 group-hover:bg-white/50 group-hover:w-4"
                            }`}
                          style={{
                            backgroundColor: isCurrent
                              ? currentProject.accentColor
                              : undefined,
                            boxShadow: isCurrent
                              ? `0 0 12px ${currentProject.accentColor}`
                              : undefined,
                          }}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Title in Instrument Serif (Smooth in-place text update without unmounting) */}
                <motion.h2
                  key={`title-${currentProject.id}`}
                  initial={{ opacity: 0.7, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="instrument-serif-regular text-4xl sm:text-5xl md:text-[52px] font-normal tracking-tight text-[#f1eee8] leading-none"
                >
                  {currentProject.name}
                </motion.h2>

                {/* Monospace Uppercase Category Badge */}
                <motion.span
                  key={`badge-${currentProject.id}`}
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.18 }}
                  className="font-mono text-[9px] sm:text-[10px] tracking-[0.22em] text-[#9b98a0] uppercase font-medium self-center ml-1 sm:ml-2"
                >
                  {currentProject.type}
                </motion.span>
              </div>

              {/* Tech Stack Pills Row */}
              <motion.div
                key={`tags-${currentProject.id}`}
                initial={{ opacity: 0.7, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="flex items-center gap-2 flex-wrap mt-5"
              >
                {currentProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-white/[0.08] bg-[#131215] text-xs sm:text-[13px] font-sans font-normal text-[#cfcbdb] tracking-normal shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>

              {/* Project Description */}
              <motion.p
                key={`desc-${currentProject.id}`}
                initial={{ opacity: 0.7, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="text-[14px] sm:text-[15px] md:text-base text-[#d2cfd8] font-light leading-relaxed max-w-[460px] mt-6 sm:mt-7"
              >
                {currentProject.description}
              </motion.p>

              {/* 4 Feature Highlights with Glowing ✦ Star */}
              <motion.div
                key={`bullets-${currentProject.id}`}
                initial={{ opacity: 0.7, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="flex flex-col gap-3 sm:gap-3.5 mt-6 sm:mt-7"
              >
                {currentProject.bullets.map((bullet, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 sm:gap-3.5 text-[13px] sm:text-[14px] md:text-[15px] text-[#b8b5c0] font-normal leading-snug"
                  >
                    <span
                      className="text-xs sm:text-sm shrink-0 mt-0.5 leading-none transition-colors duration-300"
                      style={{
                        color: currentProject.accentColor,
                        textShadow: `0 0 8px ${currentProject.accentColor}80`,
                      }}
                    >
                      ✦
                    </span>
                    <span>{bullet}</span>
                  </div>
                ))}
              </motion.div>

              {/* Read Case Study CTA with Circular Arrow */}
              <div className="mt-8 sm:mt-9">
                <a
                  href={currentProject.href}
                  className="group inline-flex items-center gap-2.5 text-xs sm:text-[14px] text-[#e2dfe8] hover:text-white transition-colors"
                >
                  <span className="font-normal">{currentProject.linkText}</span>
                  <div className="w-6 h-6 rounded-full bg-white/[0.08] group-hover:bg-white/[0.16] border border-white/[0.08] flex items-center justify-center text-white/80 group-hover:text-white transition-all">
                    <ArrowRight
                      size={12}
                      className="group-hover:translate-x-0.5 transition-transform"
                    />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom Section Bar: Project count & Locomotive progress dots ── */}
        <div className="w-full shrink-0 pt-4 flex items-center justify-between text-[10px] font-mono text-[#777] border-t border-white/[0.06] mt-4">
          <div className="flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full transition-colors duration-500"
              style={{ backgroundColor: currentProject.accentColor }}
            />
            <span className="text-[#aaa9a4]">
              PROJECT 0{activeIndex + 1} OF 0{projects.length} ·{" "}
              {currentProject.name.toUpperCase()}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4">
            <span className="text-[#666]">SCROLL TO TRANSITION</span>
            <div className="flex items-center gap-1.5">
              {projects.map((p, i) => {
                const isSelected = activeIndex === i;
                return (
                  <button
                    key={p.id}
                    onClick={() => scrollToProject(i)}
                    className="focus:outline-none p-1"
                    aria-label={`Project ${i + 1}`}
                  >
                    <span
                      className={`block rounded-full transition-all duration-300 ${isSelected
                          ? "w-4 h-1.5"
                          : "w-1.5 h-1.5 bg-white/20 hover:bg-white/40"
                        }`}
                      style={{
                        backgroundColor: isSelected
                          ? currentProject.accentColor
                          : undefined,
                        boxShadow: isSelected
                          ? `0 0 8px ${currentProject.accentColor}`
                          : undefined,
                      }}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
