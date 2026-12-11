"use client";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import Portrait from "./Portrait";
import SocialLinks from "./SocialLinks";
import { site } from "@/data/site";
import { fetchResumeUrl } from "@/lib/api";

const NAME_WORDS = ["Hi,", "I'm", "Anuj", "Gupta"];
const FACTS = ["SDE-1 at Inquisitive Digital", "Noida, India", "MERN + TypeScript"];

export default function Hero() {
  const [resumeUrl, setResumeUrl] = useState<string>(site.resumeFallback);
  useEffect(() => {
    const ctrl = new AbortController();
    fetchResumeUrl(ctrl.signal).then(setResumeUrl).catch(() => { /* keep the fallback link */ });
    return () => ctrl.abort();
  }, []);

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay, ease: [0.2, 0.8, 0.2, 1] as const },
  });
  let letterIndex = 0;

  return (
    <section id="top" className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-[1440px] items-center gap-12 px-4 pb-16 pt-6 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <motion.p {...fade(0.05)} className="label mb-6">{site.role}</motion.p>

        <h1 aria-label="Hi, I'm Anuj Gupta" className="font-display text-[clamp(2.5rem,5.4vw,5.5rem)] font-bold leading-[1.05] tracking-[-0.02em]">
          {NAME_WORDS.map((word) => (
            <span key={word} aria-hidden className="mr-[0.25em] inline-block whitespace-nowrap">
              {[...word].map((ch) => {
                const i = letterIndex++;
                return (
                  <motion.span
                    key={i} className="inline-block"
                    initial={{ opacity: 0, y: -48, rotate: -6 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 + i * 0.035 }}
                  >
                    <span className="hero-letter">{ch}</span>
                  </motion.span>
                );
              })}
            </span>
          ))}
        </h1>

        <motion.p {...fade(0.6)} className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
          I build the software your business runs on: websites, booking platforms and web apps, shipped end to end, built solo and kept fast, secure and easy to maintain.
        </motion.p>

        <motion.ul {...fade(0.7)} className="mt-6 flex flex-wrap gap-2.5" aria-label="Quick facts">
          {FACTS.map((f, i) => (
            <li key={f} className="label inline-flex items-center gap-2 rounded border border-ink bg-panel px-2.5 py-1.5 !text-ink">
              <span aria-hidden className={`size-1.5 rounded-full ${i === 0 ? "bg-live" : "bg-mustard"}`} />{f}
            </li>
          ))}
        </motion.ul>

        <motion.div {...fade(0.8)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={resumeUrl} target="_blank" rel="noreferrer" className="key key--ink key--lg">View Resume</a>
          <SocialLinks />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 48, rotate: 2 }}
        animate={{ opacity: 1, x: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 110, damping: 17, delay: 0.25 }}
        className="mx-auto w-full max-w-[460px] pb-4 pr-4"
      >
        <Portrait parallax />
      </motion.div>
    </section>
  );
}
