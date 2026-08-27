"use client";

import { Terminal } from "./Terminal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function TerminalSection() {
  return (
    <section id="terminal" className="py-20 max-w-[1280px] mx-auto px-6 md:px-12">
      <SectionLabel number="01" label="CYBER TERMINAL" />

      <div className="text-center max-w-2xl mx-auto mb-8">
        <p className="font-body text-sm md:text-base text-[var(--text-secondary)]">
          Interact directly with <span className="text-[var(--accent-500)] font-mono">PIYUSH_OS v2.0</span>.
          Type commands or launch AI Mode to explore Piyush's credentials.
        </p>
      </div>

      <Terminal />
    </section>
  );
}
