"use client";

import { getPackMode, packModes, type PackModeId } from "@/data/packModes";
import { usePackMode } from "./PackMode";
import SiteSearch from "./SiteSearch";
import { BrushIcon, CarIcon, HomeIcon, TrailIcon } from "./Icons";

const modeIcons: Record<PackModeId, typeof TrailIcon> = {
  "day-hike": TrailIcon,
  "road-trip": CarIcon,
  "home-base": HomeIcon,
  grooming: BrushIcon,
};

/** Coal utility bar: pack-mode switcher, current conditions and search. */
export default function UtilityBar() {
  const { mode, setMode } = usePackMode();
  const current = getPackMode(mode);

  return (
    <div className="bg-coal text-sand">
      <div className="mx-auto flex h-11 max-w-site items-center gap-4 px-4 sm:px-6 lg:px-8">
        <span className="stencil hidden shrink-0 text-trail md:inline">Pack mode</span>
        <div role="radiogroup" aria-label="Pack mode" className="rail flex min-w-0 flex-1 items-center gap-1 overflow-x-auto md:flex-none">
          {packModes.map((m) => {
            const Icon = modeIcons[m.id];
            const on = m.id === mode;
            return (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setMode(m.id)}
                className={
                  "flex shrink-0 items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors " +
                  (on ? "bg-trail text-white" : "text-sand/70 hover:bg-coal-soft hover:text-sand")
                }
              >
                <Icon className="h-3.5 w-3.5" />
                {m.label}
              </button>
            );
          })}
        </div>
        <span className="hidden min-w-0 flex-1 truncate font-mono text-[11px] text-sand/50 xl:block" aria-live="polite">
          {current.conditions}
        </span>
        <div className="hidden w-64 shrink-0 sm:block">
          <SiteSearch tone="dark" />
        </div>
      </div>
    </div>
  );
}
