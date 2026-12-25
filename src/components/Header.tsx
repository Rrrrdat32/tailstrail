"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import BrandLogo from "./BrandLogo";
import UtilityBar from "./UtilityBar";
import SiteSearch from "./SiteSearch";
import { productCategories } from "@/data/categories";
import { CloseIcon, MenuIcon } from "./Icons";

export default function Header() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50">
      <UtilityBar />
      <div className="border-b-2 border-coal bg-sand">
        <div className="mx-auto flex h-16 max-w-site items-stretch px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="TailsTrail home" className="flex shrink-0 items-center pr-5 lg:border-r-2 lg:border-coal">
            <BrandLogo priority className="w-[150px] sm:w-[170px]" />
          </Link>

          <nav aria-label="Gear categories" className="hidden flex-1 lg:flex">
            <ul className="flex flex-1 items-stretch">
              {productCategories.map((c, i) => {
                const active = pathname === "/category/" + c.slug;
                return (
                  <li key={c.slug} className="flex flex-1 border-r border-line last:border-r-0">
                    <Link
                      href={"/category/" + c.slug}
                      aria-current={active ? "page" : undefined}
                      className={
                        "flex w-full flex-col justify-center px-4 transition-colors " +
                        (active ? "bg-forest text-sand" : "text-coal hover:bg-sand-deep")
                      }
                    >
                      <span className={"stencil " + (active ? "text-trail" : "text-trail-deep")}>{"0" + (i + 1)}</span>
                      <span className="font-display text-[17px] font-bold uppercase leading-tight tracking-wide">{c.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link
            href="/guides"
            className={
              "ml-auto hidden items-center border-x-2 border-coal px-5 font-display text-lg font-bold uppercase tracking-wide transition-colors lg:flex " +
              (pathname.startsWith("/guides") ? "bg-trail text-white" : "bg-coal text-sand hover:bg-forest")
            }
          >
            Field notes
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="ml-auto flex items-center gap-2 self-center border-2 border-coal bg-paper px-3 py-2 font-display font-bold uppercase lg:hidden"
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            Menu
          </button>
        </div>

        {open && (
          <div id="mobile-nav" className="border-t-2 border-coal bg-sand lg:hidden">
            <div className="mx-auto max-w-site space-y-4 px-4 py-5 sm:px-6">
              <SiteSearch onNavigate={() => setOpen(false)} />
              <ul className="grid gap-2 sm:grid-cols-2">
                {productCategories.map((c, i) => (
                  <li key={c.slug}>
                    <Link
                      href={"/category/" + c.slug}
                      className="flex items-center gap-3 border-2 border-coal bg-paper px-4 py-3 font-display text-lg font-bold uppercase"
                    >
                      <span className="stencil text-trail-deep">{"0" + (i + 1)}</span>
                      {c.name}
                    </Link>
                  </li>
                ))}
                <li className="sm:col-span-2">
                  <Link
                    href="/guides"
                    className="flex items-center justify-between border-2 border-coal bg-coal px-4 py-3 font-display text-lg font-bold uppercase text-sand"
                  >
                    Field notes
                    <span className="stencil text-trail">Checklists</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
