import Link from "next/link";
import BrandLogo from "./BrandLogo";
import { site } from "@/lib/site";
import { productCategories } from "@/data/categories";
import { guides } from "@/data/guides";

type FooterLink = { href: string; label: string };

function FooterCol({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-trail">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-white/80 transition-colors hover:text-white">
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
    <footer className="mt-24 bg-forest text-white">
      <div className="mx-auto max-w-site px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="TailsTrail home" className="block w-48">
              <BrandLogo variant="dark" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              {site.tagline}. Practical notes on harnesses, travel kit, beds, toys and everyday grooming, picked for
              real walks and real homes.
            </p>
          </div>
          <FooterCol
            title="Gear"
            links={productCategories.map((c) => ({ href: "/category/" + c.slug, label: c.name }))}
          />
          <FooterCol
            title="Guides"
            links={[
              { href: "/guides", label: "All guides" },
              ...guides.slice(0, 3).map((g) => ({ href: "/guides/" + g.slug, label: g.title })),
            ]}
          />
          <FooterCol
            title="About"
            links={[
              { href: "/disclosure", label: "Affiliate disclosure" },
              { href: "/privacy", label: "Privacy policy" },
              { href: "/terms", label: "Terms of use" },
            ]}
          />
        </div>

        <div className="mt-12 space-y-3 rounded-3xl bg-forest-pine/70 p-6 text-sm leading-relaxed text-white/80 ring-1 ring-white/10">
          <p>
            <strong className="text-white">Affiliate disclosure:</strong> {site.disclosure} Prices and availability
            are set by Amazon and can change at any time.
          </p>
          <p>
            <strong className="text-white">Not veterinary advice:</strong> {site.vetDisclaimer}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.domain}. Part of the{" "}
            <a
              href={site.parent.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-white underline decoration-trail decoration-2 underline-offset-4 hover:text-trail"
            >
              {site.parent.name}
            </a>{" "}
            portfolio.
          </p>
          <p>
            Questions or partnerships? Contact us through{" "}
            <a
              href={site.parent.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-white underline decoration-trail decoration-2 underline-offset-4 hover:text-trail"
            >
              {site.parent.name}
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
