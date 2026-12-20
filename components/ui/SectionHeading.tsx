"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  headingBefore: string;
  headingItalic: string;
  headingAfter?: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  headingBefore,
  headingItalic,
  headingAfter = "",
  description,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`mb-10 sm:mb-12 md:mb-14 ${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}
    >
      <p className="text-accent-text mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.2em] uppercase">
        <span className="bg-accent-2 inline-block h-1.5 w-1.5 rounded-full" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2 className="text-ink font-serif text-[clamp(2.15rem,8.5vw,3.75rem)] leading-[0.98] tracking-[-0.02em] break-words">
        {headingBefore}
        <em className="text-accent italic">{headingItalic}</em>
        {headingAfter}
      </h2>
      {description ? (
        <p className="text-muted mt-4 text-[15px] leading-relaxed sm:text-base md:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
