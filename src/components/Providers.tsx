"use client";

import { MotionConfig } from "framer-motion";

/** Framer Motion follows the visitor's prefers-reduced-motion setting. */
export default function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
