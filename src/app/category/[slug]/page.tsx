import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Disclosure from "@/components/Disclosure";
import GearLedger from "@/components/GearLedger";
import GuideIndex from "@/components/GuideIndex";
import { CategoryIcon } from "@/components/Icons";
import { categories, getCategory } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { guides } from "@/data/guides";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: "/category/" + category.slug },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const isGuides = category.slug === "editorial-guides";
  const items = getProductsByCategory(category.slug);
  const number = String(categories.findIndex((c) => c.slug === category.slug) + 1).padStart(2, "0");

  return (
    <>
      <header className="grid-paper border-b-2 border-coal">
        <div className="mx-auto max-w-site px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <nav aria-label="Breadcrumb" className="stencil text-ink-soft">
            <Link href="/" className="hover:text-trail-deep">
              Trailhead
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-coal">{category.name}</span>
          </nav>
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="flex items-start gap-5 lg:col-span-8">
              <span className="font-display text-8xl font-extrabold leading-[0.8] text-trail">{number}</span>
              <div>
                <h1 className="font-display text-5xl font-extrabold uppercase leading-none tracking-tight text-coal sm:text-7xl">{category.name}</h1>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{category.description}</p>
              </div>
            </div>
            <div className="border-2 border-coal bg-paper lg:col-span-4">
              <div className="flex items-center justify-between border-b-2 border-coal px-4 py-3">
                <span className="stencil text-ink-soft">{isGuides ? "Field notes" : "Picks on this trail"}</span>
                <span className="flex items-center gap-2 font-display text-3xl font-extrabold text-coal">
                  <CategoryIcon slug={category.slug} className="h-6 w-6 text-forest" />
                  {isGuides ? guides.length : items.length}
                </span>
              </div>
              <ul className="flex flex-wrap gap-1.5 p-4">
                {category.examples.map((e) => (
                  <li key={e} className="border border-coal/30 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wide">
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-site px-4 py-12 sm:px-6 lg:px-8">
        {isGuides ? (
          <section>
            <p className="mb-8 max-w-2xl border-l-4 border-forest bg-paper px-4 py-3 text-sm leading-relaxed text-ink-soft">{site.vetDisclaimer}</p>
            <GuideIndex guides={guides} />
          </section>
        ) : (
          <section aria-label={category.name + " gear ledger"}>
            <div className="mb-6 grid gap-3 lg:grid-cols-2">
              <Disclosure />
              {category.slug === "grooming-care" && (
                <p className="border-l-4 border-forest bg-paper px-4 py-3 text-sm leading-relaxed text-ink-soft">
                  <strong className="text-coal">Everyday grooming only.</strong> {site.vetDisclaimer}
                </p>
              )}
            </div>
            <GearLedger products={items} />
          </section>
        )}
      </div>
    </>
  );
}
