"use client";

import Link from "next/link";
import { products } from "@/data/products";
import { matchesPet, type PetFilter } from "@/data/packModes";
import { usePet } from "./PetContext";
import PetCard from "./PetCard";
import PetSwitcher from "./PetSwitcher";
import Disclosure from "./Disclosure";

const titles: Record<PetFilter, { title: string; line: string }> = {
  all: { title: "Fan favourites for every pet", line: "Our most-loved picks for dogs and cats, from first walk to last nap." },
  dog: { title: "Picks for happy dogs", line: "Harnesses, chews, beds and towels for pups of every size." },
  cat: { title: "Picks for curious cats", line: "Cozy beds, carriers, wand toys and gentle grooming for cats." },
  trail: { title: "Ready for the trail & the road", line: "Walking gear, travel bowls and car kit for days out together." },
};

/** Product shelf that follows the shared pet switcher. */
export default function PetShelf({ limit = 8 }: { limit?: number }) {
  const { pet, setPet } = usePet();
  const list = products
    .filter((p) => matchesPet(p, pet))
    .sort((a, b) => Number(Boolean(b.featured || b.badge)) - Number(Boolean(a.featured || a.badge)))
    .slice(0, limit);
  const copy = titles[pet];

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="font-display text-4xl font-semibold leading-tight text-coal sm:text-5xl">{copy.title}</h2>
          <p className="mt-2 max-w-xl text-lg text-ink-soft">{copy.line}</p>
        </div>
        <PetSwitcher className="no-scrollbar -mx-4 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0" label="Filter picks by pet" />
      </div>
      <Disclosure className="mt-6" />
      {list.length > 0 ? (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p) => (
            <li key={p.slug}>
              <PetCard product={p} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 rounded-blob border-2 border-dashed border-coal/30 p-8 text-center text-ink-soft">
          No picks here yet.{" "}
          <button type="button" onClick={() => setPet("all")} className="font-bold text-forest underline">
            Show all pets
          </button>
        </p>
      )}
      <div className="mt-8 flex justify-center">
        <Link href="/category/walking-travel" className="btn-soft">
          Browse every shop
        </Link>
      </div>
    </div>
  );
}
