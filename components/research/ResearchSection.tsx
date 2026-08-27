"use client";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { BookOpen, ShieldCheck, Stethoscope, Users, Award, ChevronRight } from "lucide-react";

export function ResearchSection() {
  const papers = [
    {
      id: "paper-healthcare",
      title: "Artificial Intelligence in Healthcare",
      subtitle: "IEEE Academic Research Paper & Systematic Review",
      icon: <Stethoscope size={28} className="text-[var(--accent-500)]" />,
      badge: "IEEE STANDARD",
      guide: "Prof. Minakhi Dash",
      authors: "Ram Raghav, Piyush Chaudhary, Md Amaanullah",
      dept: "Department of Computer Science & Engineering, NIST University",
      abstract:
        "Comprehensive analysis on the translation gap in clinical AI integration, covering Supervised CNNs, Generalist Medical AI (GMAI) multimodal foundation models, autonomous retinal diagnostic systems (87.2% sensitivity), AlphaFold 2 drug discovery, and federated learning.",
      highlights: [
        "Multimodal Foundation Models (GMAI) for integrated EHR & Radiology reasoning",
        "Autonomous Retinal Screening for Diabetic Retinopathy (IDx-DR case study)",
        "Privacy-Preserving Federated Learning across decentralized edge hospital servers",
      ],
      color: "border-[var(--accent-500)]/40 hover:border-[var(--accent-500)]",
    },
    {
      id: "paper-defence",
      title: "AI in Defence and Cyber Security",
      subtitle: "IEEE Technical Report & Threat Mitigation Framework",
      icon: <ShieldCheck size={28} className="text-[var(--accent-cyan)]" />,
      badge: "DEFENCE TECH",
      guide: "Prof. Minakhi Dash",
      authors: "Ram Raghav, Piyush Chaudhary, Md Amaanullah",
      dept: "Department of Computer Science & Engineering, NIST University",
      abstract:
        "Technical investigation into AI-driven autonomous defence mechanisms, real-time Network Intrusion Detection Systems (NIDS), zero-day payload scanning, and adversarial machine learning robustness in military cyber infrastructure.",
      highlights: [
        "Real-time packet classification & anomaly detection algorithms",
        "Zero-day vulnerability scanning using dynamic heuristics",
        "Cryptographic payload verification & secure AI model training",
      ],
      color: "border-[var(--accent-cyan)]/40 hover:border-[var(--accent-cyan)]",
    },
  ];

  return (
    <section id="research" className="py-24 max-w-[1280px] mx-auto px-6 md:px-12 bg-[var(--bg-primary)]">
      <SectionLabel number="03" label="ACADEMIC RESEARCH" />

      <div className="mb-12">
        <h3 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-3">
          Peer-Reviewed Research Publications
        </h3>
        <p className="font-body text-base text-[var(--text-secondary)] max-w-2xl">
          Co-authored under the guidance of <span className="text-[var(--accent-500)] font-medium">Prof. Minakhi Dash</span> at NIST University.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {papers.map((paper) => (
          <div
            key={paper.id}
            className={`p-8 bg-[var(--bg-surface)] border ${paper.color} rounded-2xl transition-all duration-300 hover:shadow-xl flex flex-col justify-between group`}
          >
            <div>
              {/* Header Badge */}
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-[var(--bg-elevated)] border border-[var(--bg-border)] rounded-xl">
                  {paper.icon}
                </div>
                <span className="font-mono text-[11px] px-3 py-1 bg-[var(--bg-elevated)] text-[var(--accent-500)] border border-[var(--accent-500)]/30 rounded-full">
                  {paper.badge}
                </span>
              </div>

              {/* Title & Subtitle */}
              <h4 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-500)] transition-colors mb-2">
                {paper.title}
              </h4>
              <p className="font-mono text-xs text-[var(--accent-cyan)] mb-4">{paper.subtitle}</p>

              {/* Meta Attribution */}
              <div className="p-4 bg-[#080a14] border border-[var(--bg-border)] rounded-lg mb-6 space-y-1.5 text-xs font-mono">
                <div className="text-[var(--text-primary)] flex items-center gap-2">
                  <Users size={14} className="text-[var(--accent-500)]" />
                  <span><strong>Authors:</strong> {paper.authors}</span>
                </div>
                <div className="text-[var(--text-secondary)] flex items-center gap-2">
                  <Award size={14} className="text-[var(--accent-cyan)]" />
                  <span><strong>Guided by:</strong> {paper.guide} ({paper.dept})</span>
                </div>
              </div>

              {/* Abstract */}
              <p className="font-body text-sm text-[var(--text-secondary)] mb-6 leading-relaxed">
                {paper.abstract}
              </p>

              {/* Highlights */}
              <div className="space-y-2 mb-6">
                <span className="font-mono text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider block">
                  Key Technical Contributions:
                </span>
                {paper.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs font-body text-[var(--text-secondary)]">
                    <ChevronRight size={14} className="text-[var(--accent-500)] flex-shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--bg-border)] flex items-center justify-between font-mono text-xs">
              <span className="text-[var(--text-secondary)]">IEEE Format Specification</span>
              <span className="text-[var(--accent-500)] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Publication Details ↗
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
