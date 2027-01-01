"use client";

import { useEffect, useState } from "react";

// Shows the visitor's current year, so the footer rolls over on 1 January without a redeploy.
export function CurrentYear() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year ?? new Date().getFullYear()}</span>;
}
