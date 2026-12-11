import { experience, recognition } from "@/data/experience";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[1440px] px-4 py-24 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHead title="Where I've built, and what I've earned." />
        <div>
          <ol className="relative space-y-6 border-l-2 border-ink pl-8">
            {experience.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.08}>
                <li className="relative panel p-6">
                  <span aria-hidden className={`absolute -left-[2.6rem] top-7 size-4 rounded-full border-2 border-ink ${"current" in e && e.current ? "bg-mustard" : "bg-panel"}`} />
                  <h3 className="text-xl font-semibold">{e.title}</h3>
                  <p className="mt-2 text-ink-soft">{e.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <h3 className="label mb-4 mt-14">Recognition</h3>
          <ul className="flex flex-col items-start gap-3">
            {recognition.map((r) => <li key={r} className="key !cursor-default !justify-start !normal-case !tracking-normal text-left" style={{ fontFamily: "var(--font-sans)", fontSize: "1rem" }}>{r}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
