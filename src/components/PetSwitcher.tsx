"use client";

import { petFilters, type PetFilter } from "@/data/packModes";
import { usePet } from "./PetContext";
import { CatIcon, DogIcon, PawPrint } from "./PetIcons";
import { TrailIcon } from "./Icons";

const icons: Record<PetFilter, (p: { className?: string }) => React.ReactElement> = {
  all: PawPrint,
  dog: DogIcon,
  cat: CatIcon,
  trail: TrailIcon,
};

type Props = { size?: "sm" | "lg"; className?: string; label?: string };

/** All Pets / Dogs / Cats / Trail & Travel. One shared choice for the whole site. */
export default function PetSwitcher({ size = "sm", className = "", label = "Shop for" }: Props) {
  const { pet, setPet } = usePet();
  const big = size === "lg";
  return (
    <div role="radiogroup" aria-label={label} className={"flex items-center gap-2 " + className}>
      {petFilters.map((f) => {
        const Icon = icons[f.id];
        const active = pet === f.id;
        return (
          <button
            key={f.id}
            type="button"
            role="radio"
            aria-checked={active}
            title={f.hint}
            onClick={() => setPet(f.id)}
            className={
              "inline-flex shrink-0 items-center gap-2 rounded-full border-2 font-display font-semibold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-trail " +
              (big ? "px-4 py-2.5 text-base sm:px-5 sm:text-lg " : "px-3 py-1 text-sm ") +
              (active
                ? "border-coal bg-trail text-white shadow-pop-sm"
                : "border-coal/25 bg-paper text-coal hover:border-coal hover:bg-butter")
            }
          >
            <Icon className={big ? "h-5 w-5" : "h-4 w-4"} />
            {f.label}
          </button>
        );
      })}
    </div>
  );
}
