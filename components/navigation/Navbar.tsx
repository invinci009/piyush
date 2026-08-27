"use client";

import { useState, useEffect } from "react";
import { NavLink } from "./NavLink";
import { PIYUSH_INFO } from "@/lib/constants";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { number: "01", label: "Terminal", href: "#terminal" },
    { number: "02", label: "About", href: "#about" },
    { number: "03", label: "Projects", href: "#projects" },
    { number: "04", label: "Skills", href: "#skills" },
    { number: "05", label: "Timeline", href: "#timeline" },
    { number: "06", label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050508]/80 backdrop-blur-md border-b border-[var(--bg-border)] py-4 shadow-lg"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          className="font-mono text-sm font-bold tracking-widest text-[var(--text-primary)] hover:text-[var(--accent-500)] transition-colors flex items-center gap-2"
        >
          <span className="w-2.5 h-2.5 rounded-sm bg-[var(--accent-500)] shadow-[var(--glow-sm)] animate-pulse" />
          <span>PIYUSH_CHAUDHARY</span>
          <span className="text-[10px] text-[var(--accent-cyan)] font-mono opacity-80 hidden sm:inline">
            // {PIYUSH_INFO.rollNo}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <NavLink key={item.number} href={item.href} label={item.label} number={item.number} />
          ))}

          <a
            href="#contact"
            className="px-4 py-2 text-xs font-mono tracking-widest border border-[var(--accent-500)] text-[var(--accent-500)] hover:bg-[var(--accent-500)] hover:text-[#050508] transition-all duration-300 rounded-sm hover:shadow-[var(--glow-sm)]"
          >
            GET IN TOUCH
          </a>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-[var(--text-primary)] hover:text-[var(--accent-500)] transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0a0c16] border-b border-[var(--bg-border)] px-6 py-6 space-y-4">
          {navItems.map((item) => (
            <div key={item.number} onClick={() => setMobileOpen(false)}>
              <NavLink href={item.href} label={item.label} number={item.number} />
            </div>
          ))}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="block text-center py-3 text-xs font-mono tracking-widest border border-[var(--accent-500)] text-[var(--accent-500)] hover:bg-[var(--accent-500)] hover:text-[#050508] transition-all rounded-sm"
            >
              GET IN TOUCH
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
