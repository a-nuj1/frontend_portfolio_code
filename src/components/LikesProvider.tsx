"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { addLike, fetchLikes, removeLike } from "@/lib/api";

const VISITOR_KEY = "portfolio-visitor-id";

type LikesContextValue = {
  /** Total likes, or null until the first response arrives (or if the counter is unreachable). */
  count: number | null;
  liked: boolean;
  /** True once we know this visitor's like state, so UI never flashes the wrong state. */
  ready: boolean;
  busy: boolean;
  error: string | null;
  /** Likes (true) or unlikes (false). Resolves true when the server confirmed it. */
  setLiked: (next: boolean) => Promise<boolean>;
};

const LikesContext = createContext<LikesContextValue | null>(null);

function uuid(): string {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

/** An anonymous, random per-browser ID. Falls back to a per-tab ID when storage is blocked. */
function getVisitorId(): string {
  try {
    const saved = localStorage.getItem(VISITOR_KEY);
    if (saved) return saved;
    const fresh = uuid();
    localStorage.setItem(VISITOR_KEY, fresh);
    return fresh;
  } catch {
    return uuid();
  }
}

export function LikesProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState<number | null>(null);
  const [liked, setLikedState] = useState(false);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const visitorId = useRef<string>("");
  const inFlight = useRef(false);

  useEffect(() => {
    visitorId.current = getVisitorId();
    const ctrl = new AbortController();
    fetchLikes(visitorId.current, ctrl.signal)
      .then((s) => { setCount(s.count); setLikedState(s.liked); setReady(true); })
      .catch(() => { /* counter unreachable: the footer hides the number and the popup stays away */ });
    return () => ctrl.abort();
  }, []);

  const setLiked = useCallback(async (next: boolean): Promise<boolean> => {
    if (inFlight.current || !visitorId.current) return false;
    inFlight.current = true;
    setBusy(true);
    setError(null);
    const prev = { count, liked };
    // Optimistic update so the heart responds instantly; the server's answer is the source of truth.
    setLikedState(next);
    setCount((c) => (c === null ? c : Math.max(0, c + (next ? 1 : -1))));
    try {
      const s = await (next ? addLike(visitorId.current) : removeLike(visitorId.current));
      setCount(s.count);
      setLikedState(s.liked);
      setReady(true);
      return true;
    } catch (err) {
      setCount(prev.count);
      setLikedState(prev.liked);
      setError(err instanceof Error ? err.message : "Could not save your like. Please try again.");
      return false;
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }, [count, liked]);

  const value = useMemo(() => ({ count, liked, ready, busy, error, setLiked }), [count, liked, ready, busy, error, setLiked]);
  return <LikesContext.Provider value={value}>{children}</LikesContext.Provider>;
}

export function useLikes(): LikesContextValue {
  const ctx = useContext(LikesContext);
  if (!ctx) throw new Error("useLikes must be used inside <LikesProvider>");
  return ctx;
}
