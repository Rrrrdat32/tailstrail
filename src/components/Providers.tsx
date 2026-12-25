"use client";

import { MotionConfig } from "framer-motion";
import { PetProvider } from "./PetContext";
import BackToTop from "./BackToTop";

/** Motion follows prefers-reduced-motion; the pet choice is shared across the page. */
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <PetProvider>
        {children}
        <BackToTop />
      </PetProvider>
    </MotionConfig>
  );
}
