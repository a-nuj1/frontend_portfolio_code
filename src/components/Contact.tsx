"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { site } from "@/data/site";
import { sendContact } from "@/lib/api";
import LikeButton from "./LikeButton";
import Reveal from "./Reveal";

type Status = { kind: "idle" | "sending" | "ok" | "error"; msg?: string };

function CopyRow({ label, value }: { label: string; value: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="panel flex items-center justify-between gap-3 bg-recess/60 p-4 sm:gap-4 sm:p-5">
      <div className="min-w-0"><p className="label">{label}</p><p className="mt-1 truncate text-base sm:text-xl">{value}</p></div>
      <button suppressHydrationWarning type="button" className="key shrink-0" onClick={async () => { await navigator.clipboard.writeText(value); setDone(true); setTimeout(() => setDone(false), 1500); }}>{done ? "Copied" : "Copy"}</button>
    </div>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    setStatus({ kind: "sending" });
    try {
      await sendContact({ name: String(d.get("name")), email: String(d.get("email")), message: String(d.get("message")), hp_ref: String(d.get("hp_ref") ?? "") });
      form.reset();
      setStatus({ kind: "ok" });
    } catch (err) {
      setStatus({ kind: "error", msg: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return (
    <section id="contact" className="border-t border-ink">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <h2 className="font-display text-[clamp(2rem,8vw,5rem)] [overflow-wrap:anywhere] font-bold leading-[1.02] tracking-[-0.02em]">Tell me what you&apos;re building. I&apos;ll tell you what it takes.</h2>
          <p className="mt-6 text-lg text-ink-soft">Discovery calls are free. You&apos;ll get a clear scope and a fixed quote, no pressure, no jargon.</p>
          <AnimatePresence mode="wait" initial={false}>
            {status.kind === "ok" ? (
              <motion.div
                key="thanks" role="status" aria-live="polite"
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
                className="panel cartridge mt-8 max-w-xl p-6 sm:mt-10 sm:p-8"
              >
                <span aria-hidden className="mb-4 grid size-12 place-items-center rounded-full border border-ink bg-mustard text-2xl shadow-[0_3px_0_var(--color-ink)]">✓</span>
                <h3 className="text-3xl font-bold tracking-tight">Thank you!</h3>
                <p className="mt-3 text-lg text-ink-soft">Your message is in. I&apos;ll get back to you soon.</p>
                <button suppressHydrationWarning type="button" onClick={() => setStatus({ kind: "idle" })} className="key mt-6">Send another</button>
              </motion.div>
            ) : (
              <motion.div key="form" exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
          <form onSubmit={onSubmit} className="mt-8 grid max-w-xl gap-4 sm:mt-10">
                <label className="grid gap-1.5"><span className="label">Name</span><input suppressHydrationWarning name="name" required minLength={2} maxLength={80} autoComplete="name" className="field" /></label>
                <label className="grid gap-1.5"><span className="label">Email</span><input suppressHydrationWarning name="email" type="email" required maxLength={120} autoComplete="email" className="field" /></label>
                <label className="grid gap-1.5"><span className="label">What are you building?</span><textarea suppressHydrationWarning name="message" required minLength={10} maxLength={2000} rows={4} className="field resize-y" /></label>
                {/* Anti-spam trap: display:none so autofill and password managers skip it; bots that fill every field get dropped. */}
                <div hidden aria-hidden><input suppressHydrationWarning name="hp_ref" tabIndex={-1} autoComplete="off" /></div>
                <div className="grid gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
                  <button suppressHydrationWarning type="submit" disabled={status.kind === "sending"} className="key key--mustard key--lg !w-full disabled:opacity-60 sm:!w-auto">{status.kind === "sending" ? "Sending…" : "Start a project →"}</button>
                  <p role="status" aria-live="polite" className={`text-sm ${status.kind === "error" ? "text-signal" : "text-live"}`}>{status.msg}</p>
                </div>
              </form>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
        <Reveal delay={0.1} className="space-y-4 self-end">
          <CopyRow label="Email" value={site.email} />
          <CopyRow label="Phone" value={site.phone} />
          <div className="panel flex items-center justify-between gap-3 bg-recess/60 p-4 sm:gap-4 sm:p-5">
            <div className="min-w-0"><p className="label">WhatsApp</p><p className="mt-1 text-lg sm:text-xl">Chat on WhatsApp</p></div>
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="key">Open ↗</a>
          </div>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="inline-block underline underline-offset-4">LinkedIn ↗</a>
        </Reveal>
      </div>
      <footer className="border-t border-ink px-4 py-6 sm:px-8">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="label !normal-case !tracking-normal">{site.footer}</p>
          <LikeButton />
        </div>
      </footer>
    </section>
  );
}
