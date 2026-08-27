"use client";

import React from "react";

interface GlitchTextProps {
  text: string;
  className?: string;
}

export function GlitchText({ text, className = "" }: GlitchTextProps) {
  return (
    <div className={`relative inline-block group ${className}`}>
      <span className="relative z-10">{text}</span>
      <span
        aria-hidden="true"
        className="absolute inset-0 z-0 text-[var(--accent-cyan)] opacity-0 group-hover:opacity-70 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] transition-all duration-100 pointer-events-none select-none"
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 z-0 text-[var(--accent-500)] opacity-0 group-hover:opacity-70 group-hover:-translate-x-[2px] group-hover:translate-y-[2px] transition-all duration-100 pointer-events-none select-none"
      >
        {text}
      </span>
    </div>
  );
}
