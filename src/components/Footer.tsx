import Link from "next/link";
import BrandLogo from "./BrandLogo";
import { CurrentYear } from "./CurrentYear";
import Disclosure from "./Disclosure";
import { site } from "@/lib/site";
import { productCategories } from "@/data/categories";
import { guides } from "@/data/guides";
import { PawPrint } from "./PetIcons";

type FooterLink = { href: string; label: string };

function FooterCol({ title, links, className = "" }: { title: string; links: FooterLink[]; className?: string }) {
  return (
    <div className={className}>
      <p className="font-display text-lg font-semibold text-butter">{title}</p>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-white/75 transition-colors hover:text-white hover:underline hover:decoration-trail hover:underline-offset-4">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-24">
      <div className="paw-track-orange h-8" aria-hidden="true" />
      <div className="rounded-t-[2.5rem] border-t-2 border-coal bg-forest text-white">
        <div className="mx-auto grid max-w-site gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" aria-label="TailsTrail home" className="inline-block">
              <BrandLogo variant="reverse" className="w-52" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">{site.description}</p>
            <p className="mt-5 text-xs font-bold uppercase tracking-wide text-white/60">
              Part of the{" "}
              <a href={site.parent.url} target="_blank" rel="noopener noreferrer" className="text-butter underline-offset-2 hover:underline">
                {site.parent.name}
              </a>{" "}
              portfolio
            </p>
          </div>
          <FooterCol
            title="Shop"
            className="lg:col-span-3"
            links={productCategories.map((c) => ({ href: "/category/" + c.slug, label: c.name }))}
          />
          <FooterCol
            title="Guides"
            className="lg:col-span-3"
            links={[{ href: "/guides", label: "All guides" }, ...guides.map((g) => ({ href: "/guides/" + g.slug, label: g.title }))]}
          />
          <FooterCol
            title="The small print"
            className="lg:col-span-2"
            links={[
              { href: "/disclosure", label: "Affiliate disclosure" },
              { href: "/privacy", label: "Privacy policy" },
              { href: "/terms", label: "Terms of use" },
            ]}
          />
        </div>
        <div className="mx-auto max-w-site px-4 pb-10 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-2">
            <Disclosure tone="dark" />
            <p className="flex items-start gap-3 rounded-2xl border-2 border-white/15 bg-white/5 px-4 py-3 text-sm leading-relaxed text-white/85">
              <span className="mt-0.5 shrink-0 rounded-full bg-butter px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-coal">Not vet advice</span>
              <span>{site.vetDisclaimer}</span>
            </p>
          </div>
          <p className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-white/50">
            <span className="flex items-center gap-2">
              <PawPrint className="h-3.5 w-3.5 text-trail" />
              &copy; <CurrentYear /> {site.name} &middot; {site.domain} &middot;{" "}
              <a href="mailto:deals@ofaba.com" className="text-butter underline-offset-2 hover:underline">deals@ofaba.com</a>
            </span>
            <span>Prices and availability are set on Amazon</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
