import type { ReactNode } from "react";

interface StatPillProps {
  children: ReactNode;
  tone?: "accent" | "teal" | "ink";
  className?: string;
}

const toneClasses: Record<NonNullable<StatPillProps["tone"]>, string> = {
  accent: "bg-accent-soft text-accent-text border-accent/25",
  teal: "bg-accent-2-soft text-accent-2-text border-accent-2/25",
  ink: "bg-surface-strong text-ink border-border-strong",
};

export function StatPill({ children, tone = "accent", className = "" }: StatPillProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.04em] ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
