"use client";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import HeartIcon from "./HeartIcon";
import { useLikes } from "./LikesProvider";

const SEEN_KEY = "like-prompt-seen"; // set the moment the popup is shown: it never appears again in this browser
const MIN_DWELL_MS = 10000; // ignore a cursor that leaves in the first seconds of a visit

const read = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const write = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* storage blocked */ } };
// If storage is blocked we cannot remember across visits, so at least never repeat within this page load.
let shownThisLoad = false;

// Fixed angles/distances so the burst is identical on every render.
const BURST = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2;
  const dist = 90 + (i % 3) * 28;
  return { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist - 20, delay: (i % 4) * 0.03, size: 14 + (i % 3) * 6 };
});

export default function LikePrompt() {
  const { ready, liked, count, busy, error, setLiked } = useLikes();
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<"ask" | "thanks">("ask");
  const likedRef = useRef(liked);
  const primaryRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<Element | null>(null);

  useEffect(() => { likedRef.current = liked; }, [liked]);

  const show = useCallback(() => {
    if (likedRef.current) return;
    openerRef.current = document.activeElement;
    shownThisLoad = true;
    write(SEEN_KEY, "1");
    setPhase("ask");
    setOpen(true);
  }, []);

  // When to ask: exactly once per browser, when the cursor heads for the browser's top bar (back, close tab,
  // address bar). Browsers offer no way to detect leaving on touch devices, so phones never see this popup.
  useEffect(() => {
    if (!ready || liked || shownThisLoad || read(SEEN_KEY)) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const start = Date.now();
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget && e.clientY <= 0 && Date.now() - start > MIN_DWELL_MS) {
        document.removeEventListener("mouseout", onOut);
        show();
      }
    };
    document.addEventListener("mouseout", onOut);
    return () => document.removeEventListener("mouseout", onOut);
  }, [ready, liked, show]);

  const close = useCallback(() => {
    setOpen(false);
    (openerRef.current as HTMLElement | null)?.focus?.();
  }, []);

  // Dialog behaviour: lock scroll, Esc closes, Tab stays inside, focus lands on the main action.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    primaryRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab") return;
      const nodes = document.querySelectorAll<HTMLElement>("#like-dialog button, #like-dialog a[href]");
      if (!nodes.length) return;
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => { document.documentElement.style.overflow = prevOverflow; window.removeEventListener("keydown", onKey); };
  }, [open, close]);

  // Keep keyboard focus inside the dialog when it switches from the ask to the thank-you screen.
  useEffect(() => { if (open) primaryRef.current?.focus(); }, [open, phase]);

  async function onLike() {
    const ok = await setLiked(true);
    if (ok) setPhase("thanks");
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] grid place-items-center p-4">
          <motion.div
            aria-hidden className="absolute inset-0 bg-ink/50"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
            onClick={() => close()}
          />
          <motion.div
            id="like-dialog" role="dialog" aria-modal="true" aria-labelledby="like-title"
            className="relative w-[min(26rem,100%)]"
            initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
          >
            <div aria-hidden className="plate cartridge absolute inset-0 translate-x-3 translate-y-3 bg-mustard" />
            <div className="panel cartridge relative p-6 sm:p-8">
              {phase === "ask" ? (
                <>
                  <span aria-hidden className="mb-4 grid size-12 place-items-center rounded-full border border-ink bg-mustard text-signal shadow-[0_3px_0_var(--color-ink)]">
                    <HeartIcon filled className="size-6" />
                  </span>
                  <h2 id="like-title" className="text-3xl font-bold tracking-tight">Wait, before you go&hellip;</h2>
                  <p className="mt-3 text-lg leading-relaxed text-ink-soft">
                    This is the only popup, I promise. No newsletter, no cookie banner, just one tiny heart.
                    If this portfolio made you smile (or at least didn&apos;t crash your browser), a like would make my day.
                    One click, zero rupees.
                  </p>
                  {count !== null && count > 0 && (
                    <p className="label mt-4 !normal-case !tracking-normal">{count} {count === 1 ? "person has" : "people have"} already said yes.</p>
                  )}
                  {error && <p role="alert" className="mt-3 text-sm text-signal">{error}</p>}
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button suppressHydrationWarning ref={primaryRef} type="button" onClick={onLike} disabled={busy} className="key key--mustard key--lg !gap-2 disabled:opacity-60">
                      <HeartIcon filled className="size-5 text-signal" />{busy ? "Saving…" : "Like it"}
                    </button>
                    <button suppressHydrationWarning type="button" onClick={() => close()} className="key">Maybe later</button>
                  </div>
                </>
              ) : (
                <div role="status" aria-live="polite">
                  <div className="relative mb-4 grid size-16 place-items-center">
                    {BURST.map((b, i) => (
                      <motion.span
                        key={i} aria-hidden className="absolute text-signal"
                        initial={{ opacity: 1, x: 0, y: 0, scale: 0.3 }} animate={{ opacity: 0, x: b.x, y: b.y, scale: 1 }}
                        transition={{ duration: 0.9, delay: b.delay, ease: "easeOut" }}
                      >
                        <HeartIcon filled className={i % 2 ? "size-4" : "size-5"} />
                      </motion.span>
                    ))}
                    <motion.span
                      aria-hidden className="grid size-16 place-items-center rounded-full border border-ink bg-mustard text-signal shadow-[0_4px_0_var(--color-ink)]"
                      initial={{ scale: 0.3 }} animate={{ scale: [0.3, 1.25, 1] }} transition={{ duration: 0.55, times: [0, 0.6, 1] }}
                    >
                      <HeartIcon filled className="size-8" />
                    </motion.span>
                  </div>
                  <h2 id="like-title" className="text-3xl font-bold tracking-tight">Thank you! You just made my day.</h2>
                  <p className="mt-3 text-lg leading-relaxed text-ink-soft">
                    You&apos;re officially my favourite visitor today. Your like is now saved in a database I check way more often than I&apos;d admit.
                  </p>
                  <p className="label mt-4 !normal-case !tracking-normal">Changed your mind? You can unlike from the footer. No hard feelings.</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href="#contact" onClick={() => close()} className="key key--ink">Let&apos;s build something</a>
                    <button suppressHydrationWarning ref={primaryRef} type="button" onClick={() => close()} className="key">Back to the site</button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
