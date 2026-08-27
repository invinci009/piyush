interface SectionLabelProps {
  number: string;
  label: string;
}

export function SectionLabel({ number, label }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-4 mb-12">
      <span className="font-mono text-sm font-semibold text-[var(--accent-500)] tracking-widest">
        // {number}
      </span>
      <h2 className="font-display text-xs md:text-sm uppercase tracking-[0.3em] text-[var(--text-secondary)] font-bold">
        {label}
      </h2>
      <div className="flex-1 h-[1px] bg-gradient-to-r from-[var(--bg-border)] to-transparent" />
    </div>
  );
}
