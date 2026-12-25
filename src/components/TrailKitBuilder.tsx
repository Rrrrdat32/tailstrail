"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getPackMode, kitSlots, packModes, type KitSlotId } from "@/data/packModes";
import { getProduct } from "@/data/products";
import { getFieldSpec, weightLevel } from "@/data/fieldSpecs";
import { usePackMode } from "./PackMode";
import { DropIcon, LeashIcon, SeatIcon, SwapIcon, TowelIcon } from "./FieldIcons";

const slotIcons: Record<KitSlotId, typeof LeashIcon> = {
  carry: LeashIcon,
  hydration: DropIcon,
  car: SeatIcon,
  cleanup: TowelIcon,
};

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-2 py-3">
      <p className="stencil text-[10px] text-ink-soft">{label}</p>
      <p className="mt-1 font-display text-base font-bold uppercase leading-tight text-coal">{value}</p>
    </div>
  );
}

/** Interactive preview of a four-slot trail kit for the current pack mode. */
export default function TrailKitBuilder() {
  const { mode, setMode } = usePackMode();
  const pack = getPackMode(mode);
  const [picks, setPicks] = useState<Record<KitSlotId, string>>(pack.picks);

  useEffect(() => {
    setPicks(getPackMode(mode).picks);
  }, [mode]);

  const swap = (id: KitSlotId) => {
    const slot = kitSlots.find((s) => s.id === id);
    if (!slot) return;
    setPicks((prev) => {
      const i = slot.options.indexOf(prev[id]);
      return { ...prev, [id]: slot.options[(i + 1) % slot.options.length] };
    });
  };

  const items = kitSlots.map((slot) => ({ slot, product: getProduct(picks[slot.id]) }));
  const load = items.reduce((sum, it) => sum + (it.product ? weightLevel(getFieldSpec(it.product.slug).weight) : 0), 0);
  const loadLabel = load <= 8 ? "Light" : load <= 11 ? "Medium" : "Heavy";
  const tiers = Array.from(new Set(items.map((it) => it.product?.priceTier ?? ""))).filter(Boolean);

  return (
    <div className="relative border-2 border-coal bg-paper shadow-hard-forest">
      <div className="flex items-center justify-between gap-3 border-b-2 border-coal bg-forest px-4 py-3 text-sand">
        <p className="font-display text-xl font-bold uppercase tracking-wide">Trail Kit Builder</p>
        <span className="stencil text-trail">4 gear slots</span>
      </div>

      <div role="tablist" aria-label="Choose your trip" className="grid grid-cols-4 border-b-2 border-coal">
        {packModes.map((m) => {
          const on = m.id === mode;
          return (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setMode(m.id)}
              className={
                "border-r border-line px-1 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors last:border-r-0 sm:text-[11px] " +
                (on ? "bg-trail text-white" : "bg-sand text-ink-soft hover:bg-sand-deep hover:text-coal")
              }
            >
              {m.label}
            </button>
          );
        })}
      </div>

      <p className="border-b border-line px-4 py-3 text-sm leading-relaxed text-ink-soft" aria-live="polite">
        {pack.brief}
      </p>

      <ol>
        {items.map(({ slot, product }, i) => {
          const Icon = slotIcons[slot.id];
          const spec = product ? getFieldSpec(product.slug) : null;
          return (
            <li key={slot.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-line px-4 py-3">
              <span className="relative flex h-11 w-11 items-center justify-center border-2 border-coal bg-sand text-forest">
                <Icon className="h-5 w-5" />
                <span className="absolute -left-2 -top-2 bg-coal px-1 font-mono text-[9px] font-semibold text-sand">{"0" + (i + 1)}</span>
              </span>
              <div className="min-w-0">
                <p className="stencil text-ink-soft">{slot.label}</p>
                {product ? (
                  <Link href={"/products/" + product.slug} className="block truncate font-semibold text-coal hover:text-forest hover:underline">
                    {product.title}
                  </Link>
                ) : (
                  <span className="text-ink-soft">Empty slot</span>
                )}
                {product && spec && (
                  <p className="font-mono text-[11px] text-ink-soft">
                    {spec.weight} · {product.petType === "Both" ? "Dog + Cat" : product.petType} · {product.priceTier}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => swap(slot.id)}
                disabled={slot.options.length < 2}
                aria-label={"Swap the " + slot.label + " pick"}
                className="flex items-center gap-1 border-2 border-coal px-2 py-1.5 font-mono text-[11px] font-semibold uppercase transition-colors hover:bg-coal hover:text-sand disabled:opacity-40"
              >
                <SwapIcon className="h-3.5 w-3.5" />
                Swap
              </button>
            </li>
          );
        })}
      </ol>

      <div className="grid grid-cols-3 divide-x divide-line bg-sand text-center">
        <Stat label="Slots filled" value={items.filter((it) => it.product).length + "/4"} />
        <Stat label="Pack load" value={loadLabel} />
        <Stat label="Price tiers" value={tiers.length ? tiers.join(" · ") : "-"} />
      </div>

      <a
        href="#gear-rail"
        className="flex items-center justify-between border-t-2 border-coal bg-coal px-4 py-3 font-display text-lg font-bold uppercase tracking-wide text-sand transition-colors hover:bg-trail"
      >
        Compare the full gear rail
        <span aria-hidden="true">&rarr;</span>
      </a>
    </div>
  );
}
