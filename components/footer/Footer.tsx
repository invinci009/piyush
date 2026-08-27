"use client";

import { PIYUSH_INFO } from "@/lib/constants";
import { ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 border-t border-[var(--bg-border)] bg-[#030407]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center md:text-left">
          <div className="font-mono text-sm font-bold text-[var(--text-primary)]">
            PIYUSH CHAUDHARY <span className="text-[var(--accent-500)]">// 202456270</span>
          </div>
          <div className="font-mono text-xs text-[var(--text-secondary)]">
            Department of Computer Science & Engineering • NIST University, Berhampur
          </div>
        </div>

        <div className="font-mono text-xs text-[var(--text-secondary)] text-center">
          © {new Date().getFullYear()} Piyush Chaudhary. Designed with Cyberpunk Aesthetic & Next.js.
        </div>

        <button
          onClick={scrollToTop}
          className="p-3 rounded-full bg-[var(--bg-surface)] border border-[var(--bg-border)] text-[var(--accent-500)] hover:bg-[var(--accent-500)] hover:text-[#050508] transition-all"
          aria-label="Scroll to top"
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </footer>
  );
}
