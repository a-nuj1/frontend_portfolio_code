"use client";
import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { LikesProvider } from "./LikesProvider";

/**
 * reducedMotion="user" lets Motion honour the OS setting itself, so components never branch
 * their server-rendered markup on it (that branch caused a hydration mismatch).
 */
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LikesProvider>{children}</LikesProvider>
    </MotionConfig>
  );
}
