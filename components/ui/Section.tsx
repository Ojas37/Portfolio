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
      className={`scroll-mt-[calc(4rem+env(safe-area-inset-top))] py-16 sm:py-20 md:py-28 ${
        alt ? "bg-bg-alt/70 border-border/70 border-y" : "bg-bg"
      } ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl pr-[max(1rem,env(safe-area-inset-right))] pl-[max(1rem,env(safe-area-inset-left))] sm:px-8">
        {children}
      </div>
    </section>
  );
}
