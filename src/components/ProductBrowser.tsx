"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import { matchesPet } from "@/data/packModes";
import { sizeTagOrder, sizeTags, type SizeTag } from "@/data/fieldSpecs";
import { usePet } from "./PetContext";
import PetCard from "./PetCard";
import PetSwitcher from "./PetSwitcher";
import { sizeTagStyle } from "./SizeTags";

/** Category grid with the pet switcher and size-tag filter. */
export default function ProductBrowser({ products }: { products: Product[] }) {
  const { pet, setPet } = usePet();
  const [size, setSize] = useState<SizeTag | "any">("any");

  const list = products.filter(
    (p) => matchesPet(p, pet) && (size === "any" || sizeTags(p.slug, p.petType).includes(size))
  );

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-blob border-2 border-coal bg-paper p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <PetSwitcher className="no-scrollbar overflow-x-auto pb-1" label="Filter by pet" />
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1" role="radiogroup" aria-label="Filter by size">
          <span className="shrink-0 text-xs font-bold uppercase tracking-wide text-ink-soft">Size</span>
          {(["any", ...sizeTagOrder] as const).map((s) => {
            const active = size === s;
            return (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSize(s)}
                className={
                  "shrink-0 rounded-full border-2 px-3 py-1 text-sm font-bold transition-all " +
                  (active ? "border-coal shadow-pop-sm " + (s === "any" ? "bg-coal text-white" : sizeTagStyle[s]) : "border-coal/20 bg-sand hover:border-coal")
                }
              >
                {s === "any" ? "Any" : s}
              </button>
            );
          })}
        </div>
      </div>

      {list.length > 0 ? (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <li key={p.slug}>
              <PetCard product={p} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 rounded-blob border-2 border-dashed border-coal/30 p-8 text-center text-ink-soft">
          Nothing matches that pet and size yet.{" "}
          <button
            type="button"
            onClick={() => {
              setPet("all");
              setSize("any");
            }}
            className="font-bold text-forest underline"
          >
            Clear filters
          </button>
        </p>
      )}
    </div>
  );
}
