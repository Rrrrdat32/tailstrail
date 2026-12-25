import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGrid from "@/components/ProductGrid";
import Disclosure from "@/components/Disclosure";
import GuideCard from "@/components/GuideCard";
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

  return (
    <div className="mx-auto max-w-site px-4 py-12 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
        <Link href="/" className="hover:text-trail">Home</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="font-semibold text-forest">{category.name}</span>
      </nav>

      <header className="mt-6 overflow-hidden rounded-[2rem] bg-forest p-8 text-white shadow-lift sm:p-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-trail ring-1 ring-white/20">
            <CategoryIcon slug={category.slug} className="h-8 w-8" />
          </span>
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-black tracking-tight sm:text-5xl">{category.name}</h1>
            <p className="mt-3 text-lg leading-relaxed text-white/80">{category.description}</p>
          </div>
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          {category.examples.map((e) => (
            <li key={e} className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-white ring-1 ring-white/15">
              {e}
            </li>
          ))}
        </ul>
      </header>

      {isGuides ? (
        <section className="mt-10">
          <p className="max-w-2xl text-sm leading-relaxed text-ink-soft">{site.vetDisclaimer}</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </section>
      ) : (
        <section className="mt-10">
          <Disclosure className="max-w-2xl" />
          {category.slug === "grooming-care" && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
              Everyday grooming only. {site.vetDisclaimer}
            </p>
          )}
          <div className="mt-6">
            <ProductGrid products={items} />
          </div>
        </section>
      )}
    </div>
  );
}
