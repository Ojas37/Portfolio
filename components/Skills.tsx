"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/skills";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";
import { Tag } from "./ui/Tag";

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="TOOLKIT"
        headingBefore="Skills & "
        headingItalic="stack"
        description="Grouped by layer—from embeddings and vector databases to FastAPI services and deployment."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.05, ease: "easeOut" }}
            className="glass-card card-hover-lift flex min-w-0 flex-col rounded-3xl p-5 sm:p-6"
          >
            <h3 className="text-accent-text border-border mb-4 border-b pb-3 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase">
              {category.name}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <Tag key={item} className="text-[10.5px] tracking-[0.06em] break-words normal-case">
                  {item}
                </Tag>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
