"use client";

import { useMemo, useRef, useState } from "react";
import { products } from "@/data/products";
import { getPackMode } from "@/data/packModes";
import { usePackMode } from "./PackMode";
import GearTag from "./GearTag";
import Disclosure from "./Disclosure";
import { ChevronLeftIcon, ChevronRightIcon } from "./FieldIcons";

/** Horizontal, scroll-snapping comparison strip of gear tags. */
export default function GearRail() {
  const { mode } = usePackMode();
  const pack = getPackMode(mode);
  const [scope, setScope] = useState<"mode" | "all">("mode");
  const railRef = useRef<HTMLUListElement>(null);

  const list = useMemo(() => (scope === "all" ? products : products.filter((p) => pack.matches(p))), [scope, pack]);

  const scroll = (dir: 1 | -1) => railRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });

  const scopeBtn = (on: boolean) =>
    "px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors " +
    (on ? "bg-coal text-sand" : "bg-paper text-ink-soft hover:text-coal");

  return (
    <section id="gear-rail" aria-labelledby="rail-title" className="border-b-2 border-coal bg-sand-deep py-14">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="stencil text-trail-deep">Section 02 · Gear rail</p>
            <h2 id="rail-title" className="mt-2 font-display text-5xl font-extrabold uppercase leading-none tracking-tight text-coal sm:text-6xl">
              Compare before you pack
            </h2>
            <p className="mt-3 max-w-xl text-ink-soft">
              Weight class, durability, packability and pet size for every pick, side by side. Showing{" "}
              <strong className="text-coal">{scope === "all" ? "all gear" : pack.label + " gear"}</strong> ({list.length}).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div role="group" aria-label="Filter the gear rail" className="flex border-2 border-coal">
              <button type="button" aria-pressed={scope === "mode"} onClick={() => setScope("mode")} className={scopeBtn(scope === "mode")}>
                {pack.label}
              </button>
              <button type="button" aria-pressed={scope === "all"} onClick={() => setScope("all")} className={scopeBtn(scope === "all") + " border-l-2 border-coal"}>
                All gear
              </button>
            </div>
            <button type="button" aria-label="Scroll gear left" onClick={() => scroll(-1)} className="border-2 border-coal bg-paper p-2 transition-colors hover:bg-coal hover:text-sand">
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Scroll gear right" onClick={() => scroll(1)} className="border-2 border-coal bg-paper p-2 transition-colors hover:bg-coal hover:text-sand">
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
        <Disclosure className="mt-6 max-w-2xl" />
      </div>

      <ul
        ref={railRef}
        className="rail mt-8 flex gap-5 overflow-x-auto pb-4"
        style={{ paddingInline: "max(1rem, calc((100vw - 84rem) / 2 + 2rem))", scrollPaddingInline: "max(1rem, calc((100vw - 84rem) / 2 + 2rem))" }}
      >
        {list.map((p, i) => (
          <li key={p.slug} className="w-[17.5rem] shrink-0 snap-start sm:w-[19.5rem]">
            <GearTag product={p} index={i} />
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-2 max-w-site px-4 font-mono text-[11px] text-ink-soft sm:px-6 lg:px-8">
        Field ratings are TailsTrail&rsquo;s general packing guide, not manufacturer specifications.
      </p>
    </section>
  );
}
