"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { products } from "@/data/products";
import { guides } from "@/data/guides";
import { productCategories } from "@/data/categories";
import { SearchIcon } from "./Icons";

type Entry = { href: string; title: string; kind: string; text: string };

const entries: Entry[] = [
  ...productCategories.map((c) => ({
    href: "/category/" + c.slug,
    title: c.name,
    kind: "Category",
    text: (c.name + " " + c.short + " " + c.examples.join(" ")).toLowerCase(),
  })),
  ...products.map((p) => ({
    href: "/products/" + p.slug,
    title: p.title,
    kind: "Product",
    text: (p.title + " " + p.note + " " + p.petType).toLowerCase(),
  })),
  ...guides.map((g) => ({
    href: "/guides/" + g.slug,
    title: g.title,
    kind: "Guide",
    text: (g.title + " " + g.excerpt).toLowerCase(),
  })),
];

type Props = { tone?: "light" | "dark"; onNavigate?: () => void };

export default function SiteSearch({ tone = "light", onNavigate }: Props) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const dark = tone === "dark";
  const inputId = "site-search-" + tone;

  const results = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return [];
    return entries.filter((e) => terms.every((t) => e.text.includes(t))).slice(0, 7);
  }, [query]);

  const close = () => {
    setOpen(false);
    setQuery("");
    onNavigate?.();
  };

  return (
    <div
      className="relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <label className="sr-only" htmlFor={inputId}>
        Search dog and cat gear and guides
      </label>
      <div
        className={
          "flex items-center gap-2 px-2.5 " +
          (dark
            ? "h-9 rounded-full border border-white/25 bg-white/10 text-white focus-within:border-trail"
            : "h-11 rounded-full border-2 border-coal bg-paper px-4 text-coal focus-within:border-trail")
        }
      >
        <SearchIcon className="h-4 w-4 shrink-0 opacity-70" />
        <input
          id={inputId}
          type="search"
          value={query}
          autoComplete="off"
          placeholder="Search harness, cat bed, towel..."
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
              e.currentTarget.blur();
            }
          }}
          className={"w-full bg-transparent text-sm outline-none " + (dark ? "placeholder:text-sand/40" : "placeholder:text-ink-soft/60")}
        />
      </div>
      {open && query.trim() !== "" && (
        <div className="absolute right-0 top-full z-[60] mt-2 w-full min-w-[18rem] overflow-hidden rounded-2xl border-2 border-coal bg-paper text-coal shadow-pop">
          {results.length > 0 ? (
            <ul>
              {results.map((r) => (
                <li key={r.href} className="border-b border-line last:border-b-0">
                  <Link href={r.href} onClick={close} className="flex items-baseline justify-between gap-3 px-3 py-2 text-sm hover:bg-sand">
                    <span className="font-medium">{r.title}</span>
                    <span className="stencil shrink-0 text-trail-deep">{r.kind}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3 py-3 text-sm text-ink-soft">No gear or guides match &ldquo;{query}&rdquo;.</p>
          )}
        </div>
      )}
    </div>
  );
}
