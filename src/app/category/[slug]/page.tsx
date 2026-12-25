import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Disclosure from "@/components/Disclosure";
import GuideIndex from "@/components/GuideIndex";
import PawDivider from "@/components/PawDivider";
import ProductBrowser from "@/components/ProductBrowser";
import { CategoryIcon } from "@/components/Icons";
import { categories, getCategory } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { guides } from "@/data/guides";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ slug: string }> };

const tints: Record<string, string> = {
  "walking-travel": "bg-forest-mist",
  "home-comfort": "bg-butter",
  "training-play": "bg-trail-glow",
  "grooming-care": "bg-sky",
  "editorial-guides": "bg-blush",
};

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: category.name + " for Dogs & Cats",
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
  const tint = tints[category.slug];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site.url },
            { "@type": "ListItem", position: 2, name: category.name, item: site.url + "/category/" + category.slug },
          ],
        }}
      />
      <header className={"paw-scatter border-b-2 border-coal " + tint}>
        <div className="mx-auto grid max-w-site gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-14">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="text-sm font-bold text-ink-soft">
              <Link href="/" className="hover:text-trail-deep">
                Shop
              </Link>
              <span className="mx-2" aria-hidden="true">
                &rsaquo;
              </span>
              <span className="text-coal">{category.name}</span>
            </nav>
            <span className="mt-5 inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-coal bg-paper text-forest shadow-pop-sm">
              <CategoryIcon slug={category.slug} className="h-7 w-7" />
            </span>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-tight text-coal sm:text-6xl">{category.name}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink">{category.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {category.examples.map((e) => (
                <li key={e} className="chip">
                  {e}
                </li>
              ))}
              <li className="inline-flex items-center rounded-full border-2 border-coal bg-trail px-3 py-1 text-xs font-bold text-white">
                {isGuides ? guides.length + " guides" : items.length + " picks"}
              </li>
            </ul>
          </div>
          {category.image && (
            <div className="relative aspect-[3/2] overflow-hidden rounded-[2.5rem] border-2 border-coal bg-paper shadow-pop lg:col-span-5">
              <Image src={category.image.src} alt={category.image.alt} fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
            </div>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-site px-4 py-12 sm:px-6 lg:px-8">
        {isGuides ? (
          <section>
            <p className="mb-8 max-w-3xl rounded-2xl border-2 border-forest/20 bg-forest-mist px-4 py-3 text-sm leading-relaxed text-forest-deep">{site.vetDisclaimer}</p>
            <GuideIndex guides={guides} />
          </section>
        ) : (
          <section aria-label={category.name + " picks"}>
            <div className="mb-6 grid gap-3 lg:grid-cols-2">
              <Disclosure />
              {category.slug === "grooming-care" && (
                <p className="rounded-2xl border-2 border-forest/20 bg-forest-mist px-4 py-3 text-sm leading-relaxed text-forest-deep">
                  <strong>Everyday grooming only.</strong> {site.vetDisclaimer}
                </p>
              )}
            </div>
            <ProductBrowser products={items} />
          </section>
        )}
      </div>

      <PawDivider className="mt-4" />
    </>
  );
}
