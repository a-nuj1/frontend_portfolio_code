import { aboutParagraphs } from "@/data/experience";
import { stats } from "@/data/site";
import Portrait from "./Portrait";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="mx-auto grid max-w-[1440px] items-center gap-14 px-4 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
      <Reveal className="mx-auto w-full max-w-[420px] pr-4 pb-4"><Portrait /></Reveal>
      <Reveal>
        <p className="label">About</p>
        <h2 className="mt-2 text-[clamp(2.25rem,5vw,4rem)] font-bold leading-none tracking-[-0.03em]">Anuj Kumar Gupta</h2>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">{aboutParagraphs.map((t) => <p key={t}>{t}</p>)}</div>
        <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="panel p-5">
              <dt className="text-4xl font-bold tracking-tight">{s.value}</dt>
              <dd className="mt-2 text-sm text-ink-soft">{s.label}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
