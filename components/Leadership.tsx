"use client";

import { Users } from "lucide-react";
import { motion } from "framer-motion";
import { leadershipRoles } from "@/data/leadership";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";
import { Tag } from "./ui/Tag";

export function Leadership() {
  return (
    <Section id="leadership">
      <SectionHeading
        eyebrow="LEADERSHIP & RESPONSIBILITY"
        headingBefore="Positions of "
        headingItalic="responsibility"
        description="Leading student entrepreneurship operations, stakeholder coordination, and founder relationships alongside engineering work."
      />

      <div className="space-y-5">
        {leadershipRoles.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: idx * 0.06, ease: "easeOut" }}
            className="glass-card hover:border-border-strong rounded-3xl p-6 transition-all duration-300 hover:-translate-y-0.5 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="bg-accent-soft text-accent-text border-accent/25 inline-flex h-10 w-10 items-center justify-center rounded-2xl border">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
                <Tag tone="accent">Leadership</Tag>
                {item.current ? <Tag tone="teal">Active</Tag> : null}
              </div>

              <time className="text-muted font-mono text-[11px] tracking-[0.14em] uppercase">
                {item.dates}
              </time>
            </div>

            <div className="mt-5">
              <h3 className="text-ink font-serif text-3xl leading-tight tracking-[-0.015em] sm:text-4xl">
                {item.role}{" "}
                <em className="text-accent font-normal italic">— {item.organization}</em>
              </h3>
              <p className="text-muted mt-1.5 text-sm">{item.subtitle}</p>
            </div>

            <ul className="mt-5 space-y-3">
              {item.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="text-muted flex gap-3 text-sm leading-relaxed sm:text-[15px]"
                >
                  <span
                    className="bg-accent mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="border-border mt-6 flex flex-wrap gap-2 border-t pt-5">
              {item.focusAreas.map((area) => (
                <Tag key={area} className="text-[10px] tracking-[0.1em]">
                  {area}
                </Tag>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
