"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import BrandLogo from "./BrandLogo";
import { CloseIcon, MenuIcon } from "./Icons";

const nav = [
  { href: "/category/walking-travel", label: "Walking & Travel" },
  { href: "/category/home-comfort", label: "Home & Comfort" },
  { href: "/category/training-play", label: "Training & Play" },
  { href: "/category/grooming-care", label: "Grooming & Care" },
  { href: "/guides", label: "Guides" },
];

export default function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-site items-center justify-between gap-6 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link href="/" aria-label="TailsTrail home" className="w-36 shrink-0 sm:w-44">
          <BrandLogo priority />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={
                "rounded-full px-3.5 py-2 text-sm font-bold transition-colors " +
                (isActive(item.href) ? "bg-trail-soft text-trail-deep" : "text-forest hover:bg-forest-soft")
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/#gear"
            className="hidden rounded-full bg-trail px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-trail-deep sm:inline-flex"
          >
            Browse gear
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-full p-2 text-forest transition-colors hover:bg-forest-soft lg:hidden"
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-forest/10 bg-white lg:hidden"
          >
            <ul className="mx-auto max-w-site space-y-1 px-4 py-4 sm:px-6">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={
                      "block rounded-2xl px-4 py-3 font-bold transition-colors " +
                      (isActive(item.href) ? "bg-trail-soft text-trail-deep" : "text-forest hover:bg-forest-soft")
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#gear" className="mt-2 block rounded-2xl bg-trail px-4 py-3 text-center font-bold text-white">
                  Browse gear
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
