"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { projects } from "@/data/projects";
import SectionHead from "./SectionHead";

const pad = (n: number) => String(n).padStart(2, "0");

function Preview({ name, url, image }: { name: string; url?: string; image?: string }) {
  const [failed, setFailed] = useState(false); // missing screenshot file -> show the name placeholder
  const host = url ? new URL(url).host : "available on request";
  return (
    <div className="overflow-hidden rounded border border-ink bg-panel">
      <div className="flex items-center gap-1.5 border-b border-ink px-3 py-2" aria-hidden>
        {[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full border border-ink" />)}
        <span className="label ml-3 truncate normal-case tracking-normal">{host}</span>
      </div>
      <div className="relative aspect-[16/9] bg-recess">
        {image && !failed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt={`${name} website preview`} className="h-full w-full object-cover object-top" onError={() => setFailed(true)} />
        ) : (
          <div className="flex h-full items-center justify-center p-6 text-center text-2xl font-bold tracking-tight text-ink/45 sm:text-4xl">{name}</div>
        )}
      </div>
    </div>
  );
}

export default function Work() {
  const [i, setI] = useState(0);
  const [rack, setRack] = useState(false); // true when the tabs are a vertical rack (lg and up)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setRack(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const p = projects[i];
  return (
    <section id="work" className="mx-auto max-w-[1440px] px-4 py-24 sm:px-8">
      <SectionHead title="Platforms in production, not mockups." sub="Every project below is live, or was built and shipped for a real user base." />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.36fr)_minmax(0,0.64fr)]">
        <div role="tablist" aria-label="Projects" aria-orientation="vertical" className="flex flex-col gap-2.5 lg:gap-3">
          {projects.map((pr, idx) => {
            const on = idx === i;
            return (
              <motion.button suppressHydrationWarning
                key={pr.slug} role="tab" aria-selected={on} aria-controls="stage" onClick={() => setI(idx)}
                animate={{ x: rack && on ? 24 : 0 }} transition={{ type: "spring", stiffness: 380, damping: 28 }}
                className={`key cartridge cartridge-spine !justify-start !rounded-r-none !py-3.5 !pl-4 !pr-5 text-left !normal-case !tracking-normal sm:!py-4 sm:!pl-5 sm:!pr-6 ${on ? "key--mustard !ring-2 !ring-cobalt" : ""}`}
                style={{ fontFamily: "var(--font-sans)", fontSize: "1.125rem", fontWeight: 600 }}
              >
                <span className="label !text-current opacity-70">{pad(idx + 1)}</span>
                <span>{pr.name}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="relative pb-4 pr-4">
          <div aria-hidden className="plate cartridge absolute inset-0 translate-x-4 translate-y-4 bg-mustard" />
          <div id="stage" role="tabpanel" className="cartridge relative bg-panel p-6 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div key={p.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
                <div className="mb-5 flex items-center justify-between">
                  {p.live ? (
                    <span className="label inline-flex items-center gap-2 rounded border border-ink bg-panel px-2 py-1 !text-ink"><span className="size-2 rounded-full bg-live" />Live</span>
                  ) : <span />}
                  <span className="label">{pad(i + 1)} / {pad(projects.length)}</span>
                </div>
                <Preview key={p.slug} name={p.name} url={p.url} image={p.image ?? `/projects/${p.slug}.webp`} />
                <h3 className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">{p.name}</h3>
                <p className="label mt-2">{p.role}</p>
                <p className="mt-3"><span className="label inline-block rounded border border-ink bg-mustard/40 px-2 py-1 !text-ink">{p.context}</span></p>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{p.description}</p>
                {p.stack.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="label rounded border border-ink px-2 py-1 !text-ink">{s}</li>)}</ul>
                )}
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={p.url ?? "#contact"} {...(p.url ? { target: "_blank", rel: "noreferrer" } : {})} className="key key--ink">{p.ctaLabel} ↗</a>
                  <button suppressHydrationWarning onClick={() => setI((i + 1) % projects.length)} className="key">Next project</button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
