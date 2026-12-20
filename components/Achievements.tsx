"use client";

import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  Briefcase,
  FileCheck2,
  HeartHandshake,
  Medal,
  Trophy,
} from "lucide-react";
import { motion } from "framer-motion";
import { achievements, type AchievementKind } from "@/data/achievements";
import type { CertificateProof } from "./CertificateLightbox";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";
import { Tag } from "./ui/Tag";

interface AchievementsProps {
  onOpenCertificate: (certificate: CertificateProof) => void;
}

function AchievementIcon({ kind }: { kind: AchievementKind }) {
  switch (kind) {
    case "publication":
      return <BookOpen className="h-5 w-5" aria-hidden="true" />;
    case "win":
      return <Trophy className="h-5 w-5" aria-hidden="true" />;
    case "finalist":
      return <Award className="h-5 w-5" aria-hidden="true" />;
    case "recognition":
      return <Medal className="h-5 w-5" aria-hidden="true" />;
    case "simulation":
      return <Briefcase className="h-5 w-5" aria-hidden="true" />;
    case "appreciation":
      return <HeartHandshake className="h-5 w-5" aria-hidden="true" />;
    default:
      return <BadgeCheck className="h-5 w-5" aria-hidden="true" />;
  }
}

const kindLabel: Record<AchievementKind, string> = {
  publication: "Research Paper",
  win: "Hackathon Win",
  finalist: "Finalist",
  recognition: "National Rank",
  certification: "Certification",
  simulation: "Job Simulation",
  appreciation: "Appreciation",
};

export function Achievements({ onOpenCertificate }: AchievementsProps) {
  return (
    <Section id="achievements" alt>
      <SectionHeading
        eyebrow="RECOGNITION & CREDENTIALS"
        headingBefore="Wins & "
        headingItalic="certifications"
        description="Verified credentials, competitions, and simulations—click any proof button to inspect the original certificate or issuer badge."
      />

      <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3">
        {achievements.map((item, idx) => {
          const isTealKind =
            item.kind === "publication" || item.kind === "finalist" || item.kind === "recognition";
          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.24), ease: "easeOut" }}
              className={`glass-card card-hover-lift flex h-full min-w-0 flex-col rounded-3xl p-5 sm:p-6 ${
                item.kind === "publication"
                  ? "border-accent-2/40 bg-accent-2-soft/45"
                  : item.highlight
                    ? "border-accent/40 bg-accent-soft/50"
                    : ""
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl border ${
                    item.kind === "publication"
                      ? "bg-accent-2 text-bg border-accent-2"
                      : item.highlight
                        ? "bg-accent text-accent-ink border-accent"
                        : isTealKind
                          ? "bg-accent-2-soft text-accent-2-text border-accent-2/25"
                          : "bg-surface-strong text-ink border-border"
                  }`}
                >
                  <AchievementIcon kind={item.kind} />
                </span>
                <Tag tone={isTealKind ? "teal" : item.highlight ? "accent" : "default"}>
                  {kindLabel[item.kind]}
                </Tag>
              </div>

              <h3 className="text-ink mt-5 font-serif text-2xl leading-tight tracking-[-0.01em]">
                {item.title}
              </h3>
              <p className="text-muted mt-1.5 text-sm">{item.issuer}</p>

              <div className="mt-auto pt-4">
                {item.date ? (
                  <p className="text-muted font-mono text-[10px] tracking-[0.14em] uppercase">
                    Completed · {item.date}
                  </p>
                ) : null}

                {item.proofUrl || item.verifyUrl ? (
                  <div className="border-border mt-3 flex flex-wrap items-center gap-2 border-t pt-3.5">
                    {item.proofUrl ? (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenCertificate({
                            title: item.title,
                            issuer: item.issuer,
                            proofUrl: item.proofUrl!,
                            previewSrc: item.previewSrc,
                            verifyUrl: item.verifyUrl,
                            date: item.date,
                          })
                        }
                        className="tap-feedback border-border-strong bg-surface-strong text-ink hover:border-accent hover:text-accent-text inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border px-4 font-mono text-[10.5px] font-medium tracking-[0.12em] uppercase transition-colors"
                      >
                        <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View proof</span>
                      </button>
                    ) : null}
                    {item.verifyUrl ? (
                      <a
                        href={item.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tap-feedback border-accent-2/30 bg-accent-2-soft text-accent-2-text hover:border-accent-2 inline-flex min-h-[44px] items-center gap-1 rounded-full border px-4 font-mono text-[10.5px] font-medium tracking-[0.12em] uppercase transition-colors"
                      >
                        <span>Verify</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
