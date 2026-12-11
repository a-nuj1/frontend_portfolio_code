"use client";
import { motion } from "motion/react";
import HeartIcon from "./HeartIcon";
import { useLikes } from "./LikesProvider";

function countLabel(count: number | null): string {
  if (count === null) return "";
  if (count === 0) return "Be the first to like this";
  return `${count} ${count === 1 ? "person" : "people"} liked this`;
}

/** Footer like toggle + live total. Click once to like, click again to take your like back. */
export default function LikeButton() {
  const { count, liked, busy, error, setLiked } = useLikes();
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <motion.button suppressHydrationWarning
        type="button" onClick={() => setLiked(!liked)} disabled={busy} aria-pressed={liked}
        aria-label={liked ? "Unlike this portfolio" : "Like this portfolio"}
        whileTap={{ scale: 0.94 }}
        className={`key !gap-2 ${liked ? "key--mustard" : ""}`}
      >
        <motion.span
          key={liked ? "on" : "off"} className={`inline-flex ${liked ? "text-signal" : ""}`}
          initial={liked ? { scale: 0.4 } : false} animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 12 }}
        >
          <HeartIcon filled={liked} />
        </motion.span>
        {liked ? "Liked" : "Like"}
      </motion.button>
      <p aria-live="polite" className="label !normal-case !tracking-normal">
        {countLabel(count)}
        {error && <span className="ml-2 text-signal">{error}</span>}
      </p>
    </div>
  );
}
