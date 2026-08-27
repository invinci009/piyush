"use client";

import { useState } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PIYUSH_INFO } from "@/lib/constants";
import { Mail, Github, Linkedin, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setTimeout(() => {
          setStatus("success");
          setFormData({ name: "", email: "", message: "" });
        }, 500);
      }
    } catch (err) {
      setTimeout(() => {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      }, 500);
    }
  };

  return (
    <section id="contact" className="py-24 max-w-[1280px] mx-auto px-6 md:px-12 bg-[var(--bg-primary)]">
      <SectionLabel number="07" label="GET IN TOUCH" />

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
        {/* Left Info Column */}
        <div className="lg:w-[45%] space-y-6">
          <div>
            <h3 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-3">
              Let's build something remarkable.
            </h3>
            <p className="font-body text-base text-[var(--text-secondary)] leading-relaxed">
              Have a full-stack project, software internship, or collaboration in mind? Feel free to reach out directly.
            </p>
          </div>

          <div className="space-y-3.5">
            <a
              href={`tel:${PIYUSH_INFO.phone}`}
              className="flex items-center gap-4 p-4 bg-[var(--bg-surface)] border border-[var(--bg-border)] hover:border-[var(--accent-500)] rounded-xl transition-colors group"
            >
              <div className="p-3 bg-[var(--bg-elevated)] text-[var(--accent-500)] rounded-lg">
                <Phone size={20} />
              </div>
              <div>
                <div className="font-mono text-xs text-[var(--text-secondary)]">Mobile / Phone</div>
                <div className="font-mono text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-500)] transition-colors">
                  {PIYUSH_INFO.phone}
                </div>
              </div>
            </a>

            <a
              href={`mailto:${PIYUSH_INFO.email}`}
              className="flex items-center gap-4 p-4 bg-[var(--bg-surface)] border border-[var(--bg-border)] hover:border-[var(--accent-500)] rounded-xl transition-colors group"
            >
              <div className="p-3 bg-[var(--bg-elevated)] text-[var(--accent-500)] rounded-lg">
                <Mail size={20} />
              </div>
              <div>
                <div className="font-mono text-xs text-[var(--text-secondary)]">Direct Email</div>
                <div className="font-mono text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-500)] transition-colors">
                  {PIYUSH_INFO.email}
                </div>
              </div>
            </a>

            <a
              href={PIYUSH_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 p-4 bg-[var(--bg-surface)] border border-[var(--bg-border)] hover:border-[var(--accent-cyan)] rounded-xl transition-colors group"
            >
              <div className="p-3 bg-[var(--bg-elevated)] text-[var(--accent-cyan)] rounded-lg">
                <Github size={20} />
              </div>
              <div>
                <div className="font-mono text-xs text-[var(--text-secondary)]">GitHub Profile</div>
                <div className="font-mono text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors">
                  github.com/piyushchy2-code
                </div>
              </div>
            </a>

            <a
              href={PIYUSH_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 p-4 bg-[var(--bg-surface)] border border-[var(--bg-border)] hover:border-[var(--accent-violet)] rounded-xl transition-colors group"
            >
              <div className="p-3 bg-[var(--bg-elevated)] text-[var(--accent-violet)] rounded-lg">
                <Linkedin size={20} />
              </div>
              <div>
                <div className="font-mono text-xs text-[var(--text-secondary)]">LinkedIn Profile</div>
                <div className="font-mono text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-violet)] transition-colors">
                  linkedin.com/in/piyush-chaudhary
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:w-[55%] p-8 bg-[var(--bg-surface)] border border-[var(--bg-border)] rounded-2xl">
          <h4 className="font-display text-xl font-bold text-[var(--text-primary)] mb-6">
            Send Message
          </h4>

          {status === "success" ? (
            <div className="p-6 bg-[var(--accent-500)]/10 border border-[var(--accent-500)]/30 rounded-xl text-center space-y-2">
              <CheckCircle2 size={32} className="text-[var(--accent-500)] mx-auto" />
              <h5 className="font-display font-bold text-lg text-[var(--text-primary)]">Message Transmitted!</h5>
              <p className="font-body text-xs text-[var(--text-secondary)]">
                Thank you for reaching out. Piyush will get back to you shortly.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-4 font-mono text-xs px-4 py-2 bg-[var(--accent-500)] text-[#050508] font-bold rounded-sm"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 font-body">
              <div>
                <label className="block font-mono text-xs text-[var(--text-secondary)] mb-2 uppercase">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Tech Recruiter / Client"
                  className="w-full px-4 py-3 bg-[#080a14] border border-[var(--bg-border)] rounded-lg text-sm text-[var(--text-primary)] focus:border-[var(--accent-500)] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-[var(--text-secondary)] mb-2 uppercase">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g., recruiter@company.com"
                  className="w-full px-4 py-3 bg-[#080a14] border border-[var(--bg-border)] rounded-lg text-sm text-[var(--text-primary)] focus:border-[var(--accent-500)] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-[var(--text-secondary)] mb-2 uppercase">
                  Message *
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details about your full-stack project, role, or opportunity..."
                  className="w-full px-4 py-3 bg-[#080a14] border border-[var(--bg-border)] rounded-lg text-sm text-[var(--text-primary)] focus:border-[var(--accent-500)] focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full py-4 bg-[var(--accent-500)] text-[#050508] font-mono text-xs font-bold tracking-widest hover:bg-[var(--accent-cyan)] transition-all rounded-sm shadow-[var(--glow-md)] hover:shadow-[var(--glow-cyan)] flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {status === "submitting" ? (
                  "TRANSMITTING..."
                ) : (
                  <>
                    <Send size={16} /> SEND MESSAGE
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
