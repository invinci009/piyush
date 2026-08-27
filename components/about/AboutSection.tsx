"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PIYUSH_INFO } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const statsRefs = useRef<(HTMLElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      textRefs.current.forEach((p, i) => {
        if (!p) return;
        gsap.fromTo(
          p,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: p,
              start: "top 85%",
            },
            delay: i * 0.15,
          }
        );
      });

      statsRefs.current.forEach((stat) => {
        if (!stat) return;
        const targetValue = parseInt(stat.dataset.target || "0", 10);
        if (isNaN(targetValue)) return;

        gsap.to(stat, {
          innerText: targetValue,
          duration: 1.5,
          ease: "power2.out",
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: stat,
            start: "top 85%",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section id="about" ref={sectionRef} className="py-24 max-w-[1280px] mx-auto px-6 md:px-12">
      <SectionLabel number="02" label="ABOUT PIYUSH" />

      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
        {/* Left Column - 60% */}
        <div className="lg:w-[60%] space-y-8">
          <p
            ref={(el) => { textRefs.current[0] = el; }}
            className="font-body text-lg md:text-xl text-[var(--text-primary)] leading-relaxed"
          >
            I'm <strong className="text-[var(--accent-500)]">{PIYUSH_INFO.name}</strong> — a Full-Stack Developer and B.Tech Computer Science & Engineering undergraduate at <strong className="text-[var(--accent-cyan)]">NIST University, Berhampur</strong> (Batch 2024–2028).
          </p>

          <p
            ref={(el) => { textRefs.current[1] = el; }}
            className="font-body text-base md:text-lg text-[var(--text-secondary)] leading-relaxed"
          >
            Originally from <strong className="text-[var(--text-primary)]">Darbhanga, Bihar</strong> (where I completed Class 12 CBSE at Jesus & Mary Academy), I completed an on-site <strong className="text-[var(--accent-500)]">Full Stack Development Internship at ISHP Strategic Business Ventures</strong> in Jamshedpur, scoring <strong className="text-[var(--accent-500)]">9.10/10 with Distinction</strong>.
          </p>

          <p
            ref={(el) => { textRefs.current[2] = el; }}
            className="font-body text-base md:text-lg text-[var(--text-secondary)] leading-relaxed"
          >
            My technical expertise spans <span className="text-[var(--text-primary)] font-mono">Python, Java, C, JavaScript, React, Next.js 14, SQL, Prisma, and Docker</span>. I specialize in building responsive production web applications like <em>Suvidha Travels</em> and <em>Alba Banquet Hall</em>.
          </p>

          {/* Status Badge */}
          <div className="pt-4">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-[var(--bg-surface)] border border-[var(--bg-border)] rounded-full text-sm font-mono text-[var(--text-primary)] shadow-sm">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--success)] opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--success)] shadow-[var(--glow-sm)]" />
              </span>
              <span>{PIYUSH_INFO.status}</span>
            </div>
          </div>
        </div>

        {/* Right Column - Stats Grid 40% */}
        <div className="lg:w-[40%] flex flex-col justify-center gap-10">
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 bg-[var(--bg-surface)]/50 p-8 rounded-2xl border border-[var(--bg-border)] backdrop-blur-md">
            <div>
              <div className="font-display font-bold text-4xl sm:text-5xl text-[var(--text-primary)] flex items-end">
                <span ref={(el) => { statsRefs.current[0] = el; }} data-target="9" className="leading-none">0</span>
                <span className="text-[var(--accent-500)] text-xl mb-1">.1</span>
              </div>
              <div className="font-body text-xs sm:text-sm text-[var(--text-secondary)] mt-2 font-mono">Internship Score / 10</div>
            </div>

            <div>
              <div className="font-display font-bold text-4xl sm:text-5xl text-[var(--text-primary)] flex items-end">
                <span ref={(el) => { statsRefs.current[1] = el; }} data-target="2" className="leading-none">0</span>
                <span className="text-[var(--accent-cyan)] text-2xl mb-1">+</span>
              </div>
              <div className="font-body text-xs sm:text-sm text-[var(--text-secondary)] mt-2 font-mono font-bold">Production Apps</div>
            </div>

            <div>
              <div className="font-display font-bold text-4xl sm:text-5xl text-[var(--text-primary)] flex items-end">
                <span ref={(el) => { statsRefs.current[2] = el; }} data-target="6" className="leading-none">0</span>
              </div>
              <div className="font-body text-xs sm:text-sm text-[var(--text-secondary)] mt-2 font-mono">Languages (Py/Java/C/JS)</div>
            </div>

            <div>
              <div className="font-display font-bold text-4xl sm:text-5xl text-[var(--accent-500)] flex items-end">
                <span className="leading-none">∞</span>
              </div>
              <div className="font-body text-xs sm:text-sm text-[var(--text-secondary)] mt-2 font-mono">Problems Left to Solve</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
