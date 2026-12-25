"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { categories } from "@/data/categories";
import BrandLogo from "./BrandLogo";
import PetSwitcher from "./PetSwitcher";
import SiteSearch from "./SiteSearch";
import { CategoryIcon, CloseIcon, MenuIcon } from "./Icons";
import { PawPrint } from "./PetIcons";

const navLabel: Record<string, string> = {
  "walking-travel": "Walking & Travel",
  "home-comfort": "Home & Comfort",
  "training-play": "Training & Play",
  "grooming-care": "Grooming & Care",
  "editorial-guides": "Guides",
};

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (slug: string) =>
    pathname === "/category/" + slug || (slug === "editorial-guides" && pathname.startsWith("/guides"));

  return (
    <header className="sticky top-0 z-50 border-b-2 border-coal bg-sand/95 backdrop-blur">
      <div className="bg-forest text-white">
        <div className="mx-auto flex max-w-site items-center justify-between gap-4 px-4 py-1.5 text-xs font-bold sm:px-6 lg:px-8">
          <p className="flex items-center gap-2">
            <PawPrint className="h-3.5 w-3.5 text-trail" />
            Walks, road trips &amp; cozy naps for dogs &amp; cats
          </p>
          <Link href="/#pack" className="hidden items-center gap-1 text-butter hover:underline sm:inline-flex">
            Build your pet&rsquo;s pack &rarr;
          </Link>
        </div>
      </div>

      <div className="mx-auto flex max-w-site items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" aria-label="TailsTrail home" className="shrink-0">
          <BrandLogo priority className="w-36 sm:w-44" />
        </Link>
        <nav aria-label="Shop categories" className="hidden flex-1 justify-center xl:flex">
          <ul className="flex items-center gap-1">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={c.slug === "editorial-guides" ? "/guides" : "/category/" + c.slug}
                  aria-current={isActive(c.slug) ? "page" : undefined}
                  className={
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-display text-[15px] font-semibold transition-colors " +
                    (isActive(c.slug) ? "bg-forest text-white" : "text-coal hover:bg-butter")
                  }
                >
                  <CategoryIcon slug={c.slug} className="h-4 w-4" />
                  {navLabel[c.slug]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto hidden w-64 md:block xl:ml-0">
          <SiteSearch />
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-coal bg-paper md:ml-0 xl:hidden"
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      <div className="border-t-2 border-coal/10 bg-paper/70">
        <div className="mx-auto flex max-w-site items-center gap-3 px-4 py-2 sm:px-6 lg:px-8">
          <span className="hidden shrink-0 text-xs font-bold uppercase tracking-wide text-ink-soft sm:inline">Shop for</span>
          <PetSwitcher className="no-scrollbar overflow-x-auto py-0.5" label="Shop for" />
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t-2 border-coal bg-paper xl:hidden">
          <div className="mx-auto max-w-site space-y-4 px-4 py-5 sm:px-6">
            <div className="md:hidden">
              <SiteSearch onNavigate={() => setOpen(false)} />
            </div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={c.slug === "editorial-guides" ? "/guides" : "/category/" + c.slug}
                    className="flex items-center gap-3 rounded-2xl border-2 border-coal/15 px-4 py-3 font-display text-lg font-semibold text-coal hover:border-coal hover:bg-butter"
                  >
                    <CategoryIcon slug={c.slug} className="h-5 w-5 text-forest" />
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
