"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { GlitchText } from "@/components/ui/GlitchText";
import { Github, Sparkles } from "lucide-react";
import { PIYUSH_INFO } from "@/lib/constants";

export function HeroText() {
  const containerRef = useRef<HTMLDivElement>(null);
  const subheadRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();
  const [descText, setDescText] = useState("");
  const fullDesc = "Building responsive full-stack applications, Python tools, relational databases, and cloud systems.";

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) {
      setDescText(fullDesc);
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.5, delay: 0.2 }
      );

      const chars = document.querySelectorAll(".hero-char");
      tl.fromTo(
        chars,
        { y: 100, opacity: 0, rotationX: -90 },
        { y: 0, opacity: 1, rotationX: 0, duration: 0.8, stagger: 0.04, ease: "expo.out" },
        0.4
      );

      tl.fromTo(
        subheadRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        1.1
      );

      tl.call(() => {
        let i = 0;
        const typeInterval = setInterval(() => {
          setDescText(fullDesc.substring(0, i + 1));
          i++;
          if (i === fullDesc.length) {
            clearInterval(typeInterval);
          }
        }, 25);
      }, undefined, 1.6);

      const btns = btnsRef.current?.children;
      if (btns) {
        tl.fromTo(
          btns,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.15 },
          2.0
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, fullDesc]);

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      const xPos = (clientX / innerWidth - 0.5) * 2;
      const yPos = (clientY / innerHeight - 0.5) * 2;

      gsap.to(containerRef.current, {
        rotationY: xPos * 12,
        rotationX: -yPos * 12,
        transformPerspective: 1000,
        ease: "power2.out",
        duration: 0.5,
      });
    };

    const handleMouseLeave = () => {
      gsap.to(containerRef.current, {
        rotationY: 0,
        rotationX: 0,
        ease: "power2.out",
        duration: 0.8,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <div ref={containerRef} className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 max-w-6xl mx-auto">
      {/* Status Badge */}
      <div
        ref={labelRef}
        className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-[var(--bg-surface)]/80 border border-[var(--bg-border)] backdrop-blur-md mb-6 opacity-0"
      >
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-500)] opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-500)]" />
        </span>
        <span className="font-mono text-xs text-[var(--accent-cyan)] tracking-wider">
          ROLL NO: {PIYUSH_INFO.rollNo} • CSE B.TECH // NIST
        </span>
      </div>

      {/* Main Name Headline - Forces Single Line (whitespace-nowrap) */}
      <div className="mb-4 perspective-[1000px] w-full flex justify-center overflow-hidden">
        <div className="relative inline-block font-display font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-none tracking-tight whitespace-nowrap">
          {"PIYUSH CHAUDHARY".split("").map((c, i) => (
            <span key={i} className="hero-char inline-block opacity-0 transform-gpu text-[var(--text-primary)]">
              {c === " " ? "\u00A0" : c}
            </span>
          ))}
          <div className="absolute inset-0 z-10 text-transparent opacity-0 mix-blend-overlay">
            <GlitchText text="PIYUSH CHAUDHARY" />
          </div>
        </div>
      </div>

      {/* Subheadline */}
      <h2
        ref={subheadRef}
        className="font-display font-medium text-lg sm:text-xl md:text-2xl lg:text-3xl text-[var(--text-secondary)] mb-6 opacity-0 max-w-3xl"
      >
        Full Stack Software Engineer & B.Tech CSE Student
      </h2>

      {/* Dynamic Description */}
      <p
        ref={descRef}
        className="font-body text-sm sm:text-base md:text-lg text-[var(--text-primary)] max-w-2xl mx-auto mb-10 min-h-[56px] text-balance"
      >
        {descText}
        {!prefersReducedMotion && descText.length < fullDesc.length && (
          <span className="animate-pulse text-[var(--accent-500)]">|</span>
        )}
      </p>

      {/* Action Buttons */}
      <div ref={btnsRef} className="flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={() => {
            const el = document.getElementById("projects");
            el?.scrollIntoView({ behavior: "smooth" });
          }}
          className="opacity-0 px-8 py-4 bg-[var(--accent-500)] text-[#050508] font-mono text-xs font-bold tracking-widest hover:bg-[var(--accent-cyan)] transition-all duration-300 rounded-sm shadow-[var(--glow-md)] hover:shadow-[var(--glow-cyan)] flex items-center gap-2"
        >
          <Sparkles size={16} /> VIEW WORK
        </button>

        <a
          href={PIYUSH_INFO.github}
          target="_blank"
          rel="noreferrer"
          className="opacity-0 px-8 py-4 bg-[var(--bg-surface)] border border-[var(--bg-border)] text-[var(--text-primary)] font-mono text-xs font-bold tracking-widest hover:bg-[var(--bg-elevated)] transition-colors duration-300 rounded-sm flex items-center gap-2"
        >
          <Github size={16} /> GITHUB ↗
        </a>
      </div>
    </div>
  );
}
