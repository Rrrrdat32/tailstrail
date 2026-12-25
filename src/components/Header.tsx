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

  const navLinks = (compact: boolean) =>
    categories.map((c) => (
      <li key={c.slug} className="shrink-0">
        <Link
          href={c.slug === "editorial-guides" ? "/guides" : "/category/" + c.slug}
          aria-current={isActive(c.slug) ? "page" : undefined}
          className={
            "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-display font-semibold transition-colors " +
            (compact ? "px-2.5 py-2 text-[14px] xl:px-3 xl:text-[15px] " : "px-3 py-1.5 text-[15px] ") +
            (isActive(c.slug) ? "bg-forest text-white" : "text-coal hover:bg-butter")
          }
        >
          <CategoryIcon slug={c.slug} className={compact ? "hidden h-4 w-4 xl:block" : "h-4 w-4"} />
          {c.name}
        </Link>
      </li>
    ));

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

      <div className="mx-auto flex max-w-site items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" aria-label="TailsTrail home" className="shrink-0">
          <BrandLogo priority className="w-36 sm:w-40" />
        </Link>
        <nav aria-label="Shop categories" className="hidden min-w-0 flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-0.5">{navLinks(true)}</ul>
        </nav>
        <div className="ml-auto hidden w-52 shrink-0 xl:ml-0 xl:block">
          <SiteSearch />
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="ml-auto inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-coal bg-paper lg:ml-0 xl:hidden"
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          <span className="sr-only">{open ? "Close search" : "Open search"}</span>
        </button>
      </div>

      <nav aria-label="Shop categories" className="border-t-2 border-coal/10 bg-paper/70 lg:hidden">
        <ul className="no-scrollbar mx-auto flex max-w-site items-center gap-1 overflow-x-auto px-4 py-2 sm:px-6">{navLinks(false)}</ul>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t-2 border-coal bg-paper xl:hidden">
          <div className="mx-auto max-w-site px-4 py-5 sm:px-6 lg:px-8">
            <SiteSearch onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </header>
  );
}
