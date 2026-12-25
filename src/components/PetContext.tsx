"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { isPetFilter, type PetFilter } from "@/data/packModes";

const KEY = "tailstrail-pet";

type Ctx = { pet: PetFilter; setPet: (p: PetFilter) => void };

const PetCtx = createContext<Ctx>({ pet: "all", setPet: () => {} });

/** Shared pet choice: the header switcher, hero switcher, shelves and pack builder all read it. */
export function PetProvider({ children }: { children: React.ReactNode }) {
  const [pet, setPetState] = useState<PetFilter>("all");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(KEY);
      if (isPetFilter(saved)) setPetState(saved);
    } catch {}
  }, []);

  const setPet = useCallback((p: PetFilter) => {
    setPetState(p);
    try {
      window.localStorage.setItem(KEY, p);
    } catch {}
  }, []);

  return <PetCtx.Provider value={{ pet, setPet }}>{children}</PetCtx.Provider>;
}

export function usePet() {
  return useContext(PetCtx);
}
