import Link from "next/link";
import BrandLogo from "./BrandLogo";
import Disclosure from "./Disclosure";
import { site } from "@/lib/site";
import { productCategories } from "@/data/categories";
import { guides } from "@/data/guides";

type FooterLink = { href: string; label: string };

function FooterCol({ title, links, className = "" }: { title: string; links: FooterLink[]; className?: string }) {
  return (
    <div className={className}>
      <p className="stencil text-trail">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-sand/75 transition-colors hover:text-sand hover:underline hover:decoration-trail hover:underline-offset-4">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 bg-coal text-sand">
      <div className="overflow-hidden border-y-2 border-coal bg-trail">
        <p className="mx-auto flex max-w-site items-center gap-5 whitespace-nowrap px-4 py-2.5 font-display text-lg font-bold uppercase tracking-wider text-white sm:px-6 lg:px-8">
          <span>Pack it in</span>
          <span aria-hidden="true">/</span>
          <span>Pack it out</span>
          <span aria-hidden="true">/</span>
          <span>Leave only paw prints</span>
        </p>
      </div>
      <div className="contours-dark">
        <div className="mx-auto grid max-w-site gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" aria-label="TailsTrail home" className="inline-block">
              <BrandLogo variant="reverse" className="w-52" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-sand/75">{site.description}</p>
            <p className="stencil mt-5 text-sand/60">
              Part of the{" "}
              <a href={site.parent.url} target="_blank" rel="noopener noreferrer" className="text-trail underline-offset-2 hover:underline">
                {site.parent.name}
              </a>{" "}
              portfolio
            </p>
          </div>
          <FooterCol
            title="Gear"
            className="lg:col-span-3"
            links={productCategories.map((c) => ({ href: "/category/" + c.slug, label: c.name }))}
          />
          <FooterCol
            title="Field notes"
            className="lg:col-span-3"
            links={[{ href: "/guides", label: "All field notes" }, ...guides.map((g) => ({ href: "/guides/" + g.slug, label: g.title }))]}
          />
          <FooterCol
            title="Trail office"
            className="lg:col-span-2"
            links={[
              { href: "/disclosure", label: "Affiliate disclosure" },
              { href: "/privacy", label: "Privacy policy" },
              { href: "/terms", label: "Terms of use" },
            ]}
          />
        </div>
        <div className="mx-auto max-w-site px-4 pb-10 sm:px-6 lg:px-8">
          <div className="grid gap-4 border-2 border-dashed border-sand/25 p-4 sm:p-5 md:grid-cols-2">
            <Disclosure tone="dark" />
            <p className="flex items-start gap-3 border-l-4 border-sand/40 bg-coal-soft px-4 py-3 text-sm leading-relaxed text-sand/85">
              <span className="stencil mt-0.5 shrink-0 text-sand">Not vet advice</span>
              <span>{site.vetDisclaimer}</span>
            </p>
          </div>
          <p className="stencil mt-6 flex flex-wrap justify-between gap-3 text-sand/45">
            <span>
              &copy; {year} {site.name} · {site.domain}
            </span>
            <span>Prices and availability are set on Amazon</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
