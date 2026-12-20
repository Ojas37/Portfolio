"use client";

import { timeline } from "@/data/timeline";
import type { CertificateProof } from "./CertificateLightbox";
import { TimelineItem } from "./TimelineItem";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";

interface TimelineProps {
  onOpenCertificate: (certificate: CertificateProof) => void;
}

export function Timeline({ onOpenCertificate }: TimelineProps) {
  return (
    <Section id="timeline" alt>
      <SectionHeading
        eyebrow="TIMELINE"
        headingBefore="Where I've "
        headingItalic="worked"
        description="Accepted ANTIC-2026 research, two AI engineering internships delivering measurable workflow gains, and my B.E. in AI & Machine Learning."
      />

      <div className="relative ml-2.5 sm:ml-4">
        {/* Continuous vertical line */}
        <div
          aria-hidden="true"
          className="from-accent via-border-strong to-accent-2 absolute top-6 bottom-6 left-0 w-px -translate-x-1/2 bg-gradient-to-b"
        />

        <ol className="space-y-6 sm:space-y-7">
          {timeline.map((entry, idx) => (
            <TimelineItem
              key={entry.id}
              entry={entry}
              delay={idx * 0.08}
              onOpenCertificate={onOpenCertificate}
            />
          ))}
        </ol>
      </div>
    </Section>
  );
}
