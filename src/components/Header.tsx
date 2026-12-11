"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/data/site";

export default function Header() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const els = ["top", ...nav.map((n) => n.id)].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id === "top" ? "" : e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Drawer: lock page scroll, close on Esc, move focus in and back out.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // Close if the viewport grows into the desktop layout while the drawer is open.
    const mq = window.matchMedia("(min-width: 640px)");
    const onResize = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    const menuBtn = menuRef.current;
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
      menuBtn?.focus();
    };
  }, [open]);

  const linkClass = (id: string) => (active === id ? "!border-b-2 !border-b-cobalt !text-cobalt" : "");

  return (
    <header className="sticky top-0 z-50 border-b border-ink/15 bg-putty px-4 py-3 sm:px-8">
      {/* Desktop / tablet: centred key row */}
      <nav aria-label="Primary" className="mx-auto hidden max-w-[1440px] items-center justify-center gap-3 sm:flex">
        <a href="#contact" className="key key--mustard">Hire me</a>
        <ul className="flex items-center gap-2">
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined} className={`key ${linkClass(n.id)}`}>{n.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Phone: Hire me + menu button */}
      <div className="flex items-center justify-between sm:hidden">
        <a href="#contact" className="key key--mustard">Hire me</a>
        <button suppressHydrationWarning
          ref={menuRef} type="button" className="key" aria-label="Open menu"
          aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}
        >
          <svg suppressHydrationWarning aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          Menu
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <div className="sm:hidden">
            <motion.div
              aria-hidden className="fixed inset-0 z-[60] bg-ink/45"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu"
              className="fixed inset-y-0 right-0 z-[70] flex w-[min(20rem,86vw)] flex-col border-l border-ink bg-putty p-5 shadow-[-8px_0_0_var(--color-mustard)]"
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
            >
              <div className="flex items-center justify-between">
                <span className="label">Menu</span>
                <button suppressHydrationWarning ref={closeRef} type="button" className="key" aria-label="Close menu" onClick={() => setOpen(false)}>
                  <svg suppressHydrationWarning aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                  Close
                </button>
              </div>
              <ul className="mt-8 grid gap-3">
                {nav.map((n) => (
                  <li key={n.id}>
                    <a
                      href={`#${n.id}`} onClick={() => setOpen(false)}
                      aria-current={active === n.id ? "true" : undefined}
                      className={`key !flex !w-full !justify-start !py-4 ${linkClass(n.id)}`}
                    >
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a href="#contact" onClick={() => setOpen(false)} className="key key--mustard key--lg mt-auto !w-full">Hire me</a>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
