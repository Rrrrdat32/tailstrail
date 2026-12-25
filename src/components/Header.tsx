"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { categories } from "@/data/categories";
import BrandLogo from "./BrandLogo";
import SiteSearch from "./SiteSearch";
import { CategoryIcon, CloseIcon, MenuIcon } from "./Icons";
import { PawPrint } from "./PetIcons";

const saleUrl = "https://www.ofaba.com/contact?type=Business%20Acquisition";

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
        <div className="mx-auto flex max-w-site items-center justify-center gap-2 px-4 py-1.5 text-center text-xs font-bold sm:px-6 lg:px-8">
          <PawPrint className="h-3.5 w-3.5 shrink-0 text-trail" />
          <p>
            This domain &amp; project is for sale.{" "}
            <a href={saleUrl} target="_blank" rel="noopener noreferrer" className="text-butter underline-offset-2 hover:underline">
              Contact us
            </a>
          </p>
        </div>
      </div>

      <div className="mx-auto flex max-w-site items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" aria-label="TailsTrail home" className="shrink-0">
          <BrandLogo priority className="w-36 sm:w-44" />
        </Link>
        <div className="ml-auto hidden w-72 md:block">
          <SiteSearch />
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-coal bg-paper md:ml-0 md:hidden"
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      <nav aria-label="Shop categories" className="border-t-2 border-coal/10 bg-paper/70">
        <ul className="no-scrollbar mx-auto flex max-w-site items-center gap-1 overflow-x-auto px-4 py-2 sm:px-6 lg:justify-center lg:px-8">
          {categories.map((c) => (
            <li key={c.slug} className="shrink-0">
              <Link
                href={c.slug === "editorial-guides" ? "/guides" : "/category/" + c.slug}
                aria-current={isActive(c.slug) ? "page" : undefined}
                className={
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-display text-[15px] font-semibold transition-colors " +
                  (isActive(c.slug) ? "bg-forest text-white" : "text-coal hover:bg-butter")
                }
              >
                <CategoryIcon slug={c.slug} className="h-4 w-4" />
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t-2 border-coal bg-paper md:hidden">
          <div className="mx-auto max-w-site px-4 py-5 sm:px-6">
            <SiteSearch onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </header>
  );
}
