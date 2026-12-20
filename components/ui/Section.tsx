import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  alt?: boolean;
  className?: string;
  children: ReactNode;
}

export function Section({ id, alt = false, className = "", children }: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 py-20 md:py-28 ${
        alt ? "bg-bg-alt/70 border-border/70 border-y" : "bg-bg"
      } ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}
