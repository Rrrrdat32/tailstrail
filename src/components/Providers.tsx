"use client";

import { MotionConfig } from "framer-motion";
import { PackModeProvider } from "./PackMode";

/** Motion follows prefers-reduced-motion; pack mode is shared by the utility bar, kit builder and gear rail. */
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <PackModeProvider>{children}</PackModeProvider>
    </MotionConfig>
  );
}
