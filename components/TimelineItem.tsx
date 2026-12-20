"use client";

import { Briefcase, FileCheck2, FlaskConical, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import type { TimelineEntry } from "@/data/timeline";
import type { CertificateProof } from "./CertificateLightbox";
import { StatPill } from "./ui/StatPill";
import { Tag } from "./ui/Tag";

interface TimelineItemProps {
  entry: TimelineEntry;
  delay?: number;
  onOpenCertificate: (certificate: CertificateProof) => void;
}

export function TimelineItem({ entry, delay = 0, onOpenCertificate }: TimelineItemProps) {
  const isEducation = entry.kind === "education";
  const isResearch = entry.kind === "research";

  return (
    <motion.li
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      className="relative pl-9 sm:pl-12"
    >
      {/* Vertical dot */}
      <span
        aria-hidden="true"
        className={`border-bg absolute top-6 left-0 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-4 ${
          isEducation || isResearch ? "bg-accent-2" : "bg-accent"
        }`}
      />

      <article className="glass-card hover:border-border-strong rounded-3xl p-6 transition-all duration-300 hover:-translate-y-0.5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <Tag tone={isEducation || isResearch ? "teal" : "accent"}>
              {isEducation ? (
                <GraduationCap className="mr-1.5 h-3 w-3" aria-hidden="true" />
              ) : isResearch ? (
                <FlaskConical className="mr-1.5 h-3 w-3" aria-hidden="true" />
              ) : (
                <Briefcase className="mr-1.5 h-3 w-3" aria-hidden="true" />
              )}
              {isEducation ? "Education" : isResearch ? "Research" : "Experience"}
            </Tag>
            {entry.highlightMetric ? (
              <StatPill tone={isEducation || isResearch ? "teal" : "ink"}>
                {entry.highlightMetric}
              </StatPill>
            ) : null}
          </div>

          <time className="text-muted font-mono text-[11px] tracking-[0.12em] uppercase">
            {entry.dates}
          </time>
        </div>

        <h3 className="text-ink mt-4 font-serif text-2xl leading-tight tracking-[-0.015em] sm:text-3xl">
          {entry.title}
        </h3>
        <p className="text-accent-text mt-1 text-sm font-medium sm:text-[15px]">
          {entry.organization}{" "}
          <span className="text-muted font-normal">· {entry.modeOrLocation}</span>
        </p>

        <ul className="mt-4 space-y-2.5">
          {entry.bullets.map((bullet) => (
            <li
              key={bullet}
              className="text-muted flex gap-3 text-sm leading-relaxed sm:text-[15px]"
            >
              <span
                className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                  isEducation || isResearch ? "bg-accent-2" : "bg-accent"
                }`}
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {entry.proofUrl ? (
          <div className="border-border mt-5 border-t pt-4">
            <button
              type="button"
              onClick={() =>
                onOpenCertificate({
                  title: `${entry.title} — ${entry.organization}`,
                  issuer: entry.organization,
                  proofUrl: entry.proofUrl!,
                  previewSrc: entry.previewSrc,
                  date: entry.dates,
                })
              }
              className="border-border-strong bg-surface-strong text-ink hover:border-accent hover:text-accent-text inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-4 font-mono text-[10.5px] font-medium tracking-[0.12em] uppercase transition-colors"
            >
              <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View certificate</span>
            </button>
          </div>
        ) : null}
      </article>
    </motion.li>
  );
}
