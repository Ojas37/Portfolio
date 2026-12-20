"use client";

import { Award, BadgeCheck, BookOpen, Briefcase, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import { achievements, type AchievementKind } from "@/data/achievements";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";
import { Tag } from "./ui/Tag";

function AchievementIcon({ kind }: { kind: AchievementKind }) {
  if (kind === "publication") {
    return <BookOpen className="h-5 w-5" aria-hidden="true" />;
  }
  if (kind === "win") {
    return <Trophy className="h-5 w-5" aria-hidden="true" />;
  }
  if (kind === "finalist") {
    return <Award className="h-5 w-5" aria-hidden="true" />;
  }
  if (kind === "simulation") {
    return <Briefcase className="h-5 w-5" aria-hidden="true" />;
  }
  return <BadgeCheck className="h-5 w-5" aria-hidden="true" />;
}

const kindLabel: Record<AchievementKind, string> = {
  publication: "Research Paper",
  win: "Hackathon Win",
  finalist: "Finalist",
  certification: "Certification",
  simulation: "Job Simulation",
};

export function Achievements() {
  return (
    <Section id="achievements" alt>
      <SectionHeading
        eyebrow="RECOGNITION & CREDENTIALS"
        headingBefore="Wins & "
        headingItalic="certifications"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: idx * 0.05, ease: "easeOut" }}
            className={`glass-card flex flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-0.5 ${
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
                      : item.kind === "finalist"
                        ? "bg-accent-2-soft text-accent-2-text border-accent-2/25"
                        : "bg-surface-strong text-ink border-border"
                }`}
              >
                <AchievementIcon kind={item.kind} />
              </span>
              <Tag
                tone={
                  item.kind === "publication" || item.kind === "finalist"
                    ? "teal"
                    : item.highlight
                      ? "accent"
                      : "default"
                }
              >
                {kindLabel[item.kind]}
              </Tag>
            </div>

            <h3 className="text-ink mt-5 font-serif text-2xl leading-tight tracking-[-0.01em]">
              {item.title}
            </h3>
            <p className="text-muted mt-1.5 text-sm">{item.issuer}</p>
            {item.date ? (
              <p className="text-muted mt-auto pt-3 font-mono text-[10px] tracking-[0.14em] uppercase">
                Completed · {item.date}
              </p>
            ) : null}
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
