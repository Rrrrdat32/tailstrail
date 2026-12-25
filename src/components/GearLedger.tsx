"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { priceTierOrder, type BestFor, type Product } from "@/data/products";
import { getFieldSpec, weightLevel } from "@/data/fieldSpecs";
import ProductArt from "./ProductArt";
import AmazonButton from "./AmazonButton";
import SpecMeter, { SizeChips } from "./SpecMeter";

type Pet = "All" | "Dog" | "Cat";
type Use = "All" | BestFor;
type Sort = "featured" | "lightest" | "toughest" | "price";

const pets: Pet[] = ["All", "Dog", "Cat"];
const uses: Use[] = ["All", "Hiking", "Car rides", "Home", "Training"];
const sorts: { id: Sort; label: string }[] = [
  { id: "featured", label: "Trail picks first" },
  { id: "lightest", label: "Lightest first" },
  { id: "toughest", label: "Toughest first" },
  { id: "price", label: "Price tier, low to high" },
];
const cols = "lg:grid-cols-[minmax(0,2.6fr)_1fr_1fr_1.2fr_1.1fr_auto]";

function Seg<T extends string>({ label, options, value, onChange }: { label: string; options: T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-1">
      <span className="stencil mr-1 text-ink-soft">{label}</span>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={o === value}
          onClick={() => onChange(o)}
          className={
            "border-2 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase transition-colors " +
            (o === value ? "border-coal bg-coal text-sand" : "border-transparent text-ink-soft hover:border-coal hover:text-coal")
          }
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function Cell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6rem_minmax(0,1fr)] items-center lg:block">
      <span className="stencil text-ink-soft lg:hidden">{label}</span>
      <div>{children}</div>
    </div>
  );
}

/** Filterable comparison ledger for a category page. */
export default function GearLedger({ products }: { products: Product[] }) {
  const [pet, setPet] = useState<Pet>("All");
  const [use, setUse] = useState<Use>("All");
  const [sort, setSort] = useState<Sort>("featured");

  const rows = useMemo(() => {
    const list = products.filter(
      (p) => (pet === "All" || p.petType === pet || p.petType === "Both") && (use === "All" || p.bestFor.includes(use))
    );
    const sorted = [...list];
    if (sort === "featured") sorted.sort((a, b) => Number(Boolean(b.featured || b.badge)) - Number(Boolean(a.featured || a.badge)));
    if (sort === "lightest") sorted.sort((a, b) => weightLevel(getFieldSpec(a.slug).weight) - weightLevel(getFieldSpec(b.slug).weight));
    if (sort === "toughest") sorted.sort((a, b) => getFieldSpec(b.slug).durability - getFieldSpec(a.slug).durability);
    if (sort === "price") sorted.sort((a, b) => priceTierOrder.indexOf(a.priceTier) - priceTierOrder.indexOf(b.priceTier));
    return sorted;
  }, [products, pet, use, sort]);

  return (
    <div>
      <div className="flex flex-col gap-3 border-2 border-coal bg-paper p-3 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
        <Seg label="Pet" options={pets} value={pet} onChange={setPet} />
        <Seg label="Use" options={uses} value={use} onChange={setUse} />
        <label className="flex items-center gap-2">
          <span className="stencil text-ink-soft">Sort</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="border-2 border-coal bg-sand px-2 py-1.5 font-mono text-xs uppercase"
          >
            {sorts.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={"mt-5 hidden gap-4 border-b-2 border-coal px-3 pb-2 lg:grid " + cols} aria-hidden="true">
        {["Gear", "Weight", "Durability", "Fits", "Pack", "Price"].map((h) => (
          <span key={h} className="stencil text-ink-soft">
            {h}
          </span>
        ))}
      </div>

      {rows.length === 0 ? (
        <p className="mt-6 border-2 border-dashed border-coal/40 p-6 text-ink-soft">No picks match these filters yet. Try another pet or use.</p>
      ) : (
        <ul className="mt-4 space-y-3 lg:mt-0 lg:space-y-0">
          {rows.map((p) => {
            const s = getFieldSpec(p.slug);
            return (
              <li
                key={p.slug}
                className={
                  "grid gap-4 border-2 border-coal bg-paper p-3 lg:items-center lg:border-x-0 lg:border-t-0 lg:border-b lg:border-line lg:bg-transparent lg:hover:bg-paper " +
                  cols
                }
              >
                <div className="flex min-w-0 items-center gap-4">
                  <ProductArt product={p} className="h-20 w-24 shrink-0 border-2 border-coal" sizes="96px" />
                  <div className="min-w-0">
                    {p.badge && <span className="stencil text-trail-deep">{p.badge}</span>}
                    <Link href={"/products/" + p.slug} className="block font-display text-xl font-bold uppercase leading-tight tracking-wide text-coal hover:text-forest">
                      {p.title}
                    </Link>
                    <p className="mt-1 line-clamp-2 text-sm text-ink-soft">{p.note}</p>
                  </div>
                </div>
                <Cell label="Weight">
                  <SpecMeter value={weightLevel(s.weight)} max={4} label={"Weight class: " + s.weight} className="w-20" />
                  <span className="mt-1 block font-mono text-[11px]">{s.weight}</span>
                </Cell>
                <Cell label="Durability">
                  {s.durability === 0 ? (
                    <span className="font-mono text-[11px]">Consumable</span>
                  ) : (
                    <>
                      <SpecMeter value={s.durability} max={5} label={"Durability " + s.durability + " of 5"} className="w-20" />
                      <span className="mt-1 block font-mono text-[11px]">{s.durability}/5</span>
                    </>
                  )}
                </Cell>
                <Cell label="Fits">
                  <SizeChips sizes={s.sizes} />
                  <span className="mt-1 block font-mono text-[11px]">{p.petType === "Both" ? "Dog + Cat" : p.petType}</span>
                </Cell>
                <Cell label="Pack">
                  <span className="flex flex-wrap gap-1">
                    {s.packability.map((t) => (
                      <span key={t} className="border border-coal/30 px-1.5 py-0.5 font-mono text-[10px] uppercase">
                        {t}
                      </span>
                    ))}
                  </span>
                </Cell>
                <div className="flex items-center justify-between gap-3 lg:flex-col lg:items-end">
                  <span className="font-mono text-xs font-semibold">{p.priceTier}</span>
                  <AmazonButton url={p.amazonUrl} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <p className="mt-4 font-mono text-[11px] text-ink-soft">Field ratings are TailsTrail&rsquo;s general packing guide, not manufacturer specifications.</p>
    </div>
  );
}
