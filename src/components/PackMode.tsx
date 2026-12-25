"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { isPackModeId, type PackModeId } from "@/data/packModes";

const STORAGE_KEY = "tailstrail-pack-mode";

type PackModeState = { mode: PackModeId; setMode: (mode: PackModeId) => void };

const PackModeContext = createContext<PackModeState>({ mode: "day-hike", setMode: () => {} });

export function PackModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<PackModeId>("day-hike");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && isPackModeId(saved)) setModeState(saved);
    } catch {
      // Storage can be blocked; the default mode is fine.
    }
  }, []);

  const setMode = useCallback((next: PackModeId) => {
    setModeState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore blocked storage.
    }
  }, []);

  return <PackModeContext.Provider value={{ mode, setMode }}>{children}</PackModeContext.Provider>;
}

export function usePackMode() {
  return useContext(PackModeContext);
}
