"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const outerDotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouseX = -100;
    let mouseY = -100;
    let outerX = -100;
    let outerY = -100;
    let isHovered = false;
    let isClicked = false;
    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseDown = () => {
      isClicked = true;
    };

    const handleMouseUp = () => {
      isClicked = false;
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.getAttribute("role") === "button" ||
        target.classList.contains("clickable")
      ) {
        isHovered = true;
      } else {
        isHovered = false;
      }
    };

    const render = () => {
      // Smooth lerp for outer ring
      outerX += (mouseX - outerX) * 0.25;
      outerY += (mouseY - outerY) * 0.25;

      const scale = isClicked ? 0.75 : isHovered ? 1.5 : 1;

      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${outerX}px, ${outerY}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      if (outerDotRef.current) {
        if (isHovered) {
          outerDotRef.current.className =
            "w-8 h-8 rounded-full border border-[var(--accent-cyan)] bg-[var(--accent-cyan)]/10 shadow-[var(--glow-cyan)] transition-colors duration-150";
        } else {
          outerDotRef.current.className =
            "w-8 h-8 rounded-full border border-[var(--accent-500)]/60 bg-transparent shadow-[var(--glow-sm)] transition-colors duration-150";
        }
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseover", handleMouseOver);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Outer Ring */}
      <div
        ref={outerRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] transform-gpu will-change-transform"
      >
        <div ref={outerDotRef} className="w-8 h-8 rounded-full border border-[var(--accent-500)]/60 bg-transparent shadow-[var(--glow-sm)]" />
      </div>

      {/* Inner Glowing Center Dot */}
      <div
        ref={innerRef}
        className="fixed top-0 left-0 pointer-events-none z-[10000] transform-gpu will-change-transform"
      >
        <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-500)]" />
      </div>
    </>
  );
}
