"use client";

interface NavLinkProps {
  href: string;
  label: string;
  number: string;
  active?: boolean;
}

export function NavLink({ href, label, number }: NavLinkProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className="group relative font-mono text-xs tracking-wider text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors py-1 px-2"
    >
      <span className="text-[var(--accent-500)] mr-1 opacity-70 group-hover:opacity-100">
        {number}.
      </span>
      <span>{label}</span>
      <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[var(--accent-500)] group-hover:w-full transition-all duration-300" />
    </a>
  );
}
