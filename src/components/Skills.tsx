"use client";
import { motion } from "motion/react";
import { skillChips, skillCount, skillGroups, type Skill } from "@/data/skills";
import SectionHead from "./SectionHead";
import SkillIcon from "./SkillIcon";

const tone = { mustard: "bg-mustard", cobalt: "bg-cobalt-tint" } as const;

function Tile({ s }: { s: Skill }) {
  return (
    <li>
      <motion.div
        whileHover={{ y: -2 }} whileTap={{ y: 2 }}
        className={`key !flex-col !gap-2 !px-1 !py-3 h-[5.5rem] w-[5.5rem] !normal-case !tracking-normal ${s.tone ? tone[s.tone] : ""}`}
        style={{ fontFamily: "var(--font-sans)", cursor: "default" }}
      >
        <SkillIcon icon={s.icon} name={s.name} />
        <span className="text-center text-[.8125rem] font-semibold leading-tight">{s.name}</span>
      </motion.div>
    </li>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-[1440px] px-4 py-24 sm:px-8">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <SectionHead title="One engineer, the full stack." sub="If your project needs a database, an API, and a real interface, it's in my range." />
        <div className="panel flex items-baseline gap-3 px-6 py-4">
          <span className="text-5xl font-bold tracking-tight">{skillCount}+</span>
          <span className="label">tools I ship with</span>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-12">
        {skillGroups.map((g, gi) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45, delay: gi * 0.05 }}
            className={`panel p-6 ${g.span} ${gi === 0 ? "rounded-tl-[48px]" : ""}`}
          >
            <h3 className="label mb-5 !text-ink">{g.title} ({g.skills.length})</h3>
            <ul className="flex flex-wrap gap-3">{g.skills.map((s) => <Tile key={s.name} s={s} />)}</ul>
          </motion.div>
        ))}
      </div>
      <ul className="mt-6 flex flex-wrap gap-3">{skillChips.map((c) => <li key={c} className="key !cursor-default">{c}</li>)}</ul>
    </section>
  );
}
