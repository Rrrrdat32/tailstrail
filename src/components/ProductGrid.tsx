"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { priceTierOrder, type PetType, type Product } from "@/data/products";
import { productCategories } from "@/data/categories";
import ProductCard from "./ProductCard";
import { SearchIcon } from "./Icons";

type Sort = "featured" | "newest" | "price-asc" | "price-desc" | "az";
type PetFilter = "all" | Exclude<PetType, "Both">;

const sortOptions: { value: Sort; label: string }[] = [
  { value: "featured", label: "Featured first" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price tier: low to high" },
  { value: "price-desc", label: "Price tier: high to low" },
  { value: "az", label: "Name: A to Z" },
];

const petOptions: PetFilter[] = ["all", "Dog", "Cat"];

type Props = {
  products: Product[];
  showCategoryTabs?: boolean;
};

export default function ProductGrid({ products, showCategoryTabs = false }: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [pet, setPet] = useState<PetFilter>("all");
  const [sort, setSort] = useState<Sort>("featured");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = products
      .map((p, i) => ({ p, i }))
      .filter(({ p }) => {
        if (category !== "all" && p.category !== category) return false;
        if (pet !== "all" && p.petType !== pet && p.petType !== "Both") return false;
        if (!q) return true;
        const haystack = [p.title, p.note, p.badge ?? "", p.petType, ...p.specs, ...p.bestFor].join(" ").toLowerCase();
        return haystack.includes(q);
      });
    const tier = (p: Product) => priceTierOrder.indexOf(p.priceTier);
    filtered.sort((a, b) => {
      switch (sort) {
        case "newest":
          return b.p.addedAt.localeCompare(a.p.addedAt) || a.i - b.i;
        case "price-asc":
          return tier(a.p) - tier(b.p) || a.i - b.i;
        case "price-desc":
          return tier(b.p) - tier(a.p) || a.i - b.i;
        case "az":
          return a.p.title.localeCompare(b.p.title);
        default:
          return Number(Boolean(b.p.featured)) - Number(Boolean(a.p.featured)) || a.i - b.i;
      }
    });
    return filtered.map(({ p }) => p);
  }, [products, query, category, pet, sort]);

  const reset = () => {
    setQuery("");
    setCategory("all");
    setPet("all");
    setSort("featured");
  };

  const tabs = [{ slug: "all", name: "All gear" }, ...productCategories.map((c) => ({ slug: c.slug as string, name: c.name }))];

  return (
    <div>
      {showCategoryTabs && (
        <div
          role="tablist"
          aria-label="Filter by category"
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {tabs.map((t) => {
            const active = category === t.slug;
            return (
              <button
                key={t.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(t.slug)}
                className={
                  "relative shrink-0 rounded-full px-4 py-2 text-sm font-bold transition-colors " +
                  (active ? "text-white" : "bg-white text-forest ring-1 ring-forest/10 hover:bg-forest-soft")
                }
              >
                {active && (
                  <motion.span
                    layoutId="active-category-tab"
                    className="absolute inset-0 rounded-full bg-trail"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{t.name}</span>
              </button>
            );
          })}
          <Link
            href="/guides"
            className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-bold text-forest ring-1 ring-forest/10 transition-colors hover:bg-forest-soft"
          >
            Editorial Guides &rarr;
          </Link>
        </div>
      )}

      <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto_auto]">
        <label className="relative block">
          <span className="sr-only">Search gear</span>
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/50" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search harnesses, beds, brushes..."
            className="w-full rounded-full border border-forest/15 bg-white py-2.5 pl-11 pr-4 text-sm outline-none placeholder:text-ink-soft/60 focus:border-trail focus:ring-2 focus:ring-trail/20"
          />
        </label>
        <div className="flex rounded-full bg-white p-1 ring-1 ring-forest/15" role="group" aria-label="Filter by pet">
          {petOptions.map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={pet === v}
              onClick={() => setPet(v)}
              className={
                "flex-1 rounded-full px-4 py-1.5 text-sm font-bold transition-colors " +
                (pet === v ? "bg-forest text-white" : "text-forest hover:bg-forest-soft")
              }
            >
              {v === "all" ? "All pets" : v + "s"}
            </button>
          ))}
        </div>
        <label className="relative block">
          <span className="sr-only">Sort picks</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="w-full appearance-none rounded-full border border-forest/15 bg-white py-2.5 pl-4 pr-10 text-sm font-semibold text-forest outline-none focus:border-trail focus:ring-2 focus:ring-trail/20"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <span aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-forest">
            &#9660;
          </span>
        </label>
      </div>

      <p className="mt-4 text-sm text-ink-soft" aria-live="polite">
        {visible.length} {visible.length === 1 ? "pick" : "picks"}
      </p>

      {visible.length === 0 ? (
        <div className="mt-4 rounded-3xl border border-dashed border-forest/20 bg-white p-10 text-center">
          <p className="font-display text-xl font-extrabold text-forest">No gear on this trail yet.</p>
          <p className="mt-2 text-sm text-ink-soft">Try a different search or filter.</p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 rounded-full bg-trail px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-trail-deep"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
              >
                <ProductCard product={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
