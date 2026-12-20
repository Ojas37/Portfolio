import type { ReactNode } from "react";

interface TagProps {
  children: ReactNode;
  tone?: "default" | "accent" | "teal";
  className?: string;
}

const toneClasses: Record<NonNullable<TagProps["tone"]>, string> = {
  default: "bg-surface-strong text-muted border-border",
  accent: "bg-accent-soft text-accent-text border-accent/20",
  teal: "bg-accent-2-soft text-accent-2-text border-accent-2/25",
};

export function Tag({ children, tone = "default", className = "" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.12em] uppercase ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
