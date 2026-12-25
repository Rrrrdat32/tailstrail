import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductArt from "@/components/ProductArt";
import PetCard from "@/components/PetCard";
import AmazonButton from "@/components/AmazonButton";
import Disclosure from "@/components/Disclosure";
import SizeTags from "@/components/SizeTags";
import PawDivider from "@/components/PawDivider";
import { CatIcon, DogIcon } from "@/components/PetIcons";
import { CarIcon, CheckIcon, HomeIcon, SparkIcon, TargetIcon, TrailIcon } from "@/components/Icons";
import { getCategory } from "@/data/categories";
import { getProduct, products, type BestFor } from "@/data/products";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ slug: string }> };

const scenarioIcons: Record<BestFor, typeof TrailIcon> = {
  Hiking: TrailIcon,
  "Car rides": CarIcon,
  Home: HomeIcon,
  Training: TargetIcon,
};

const scenarioLabel: Record<BestFor, string> = {
  Hiking: "Walks & hikes",
  "Car rides": "Car trips",
  Home: "At home",
  Training: "Training",
};

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.title,
    description: product.note,
    alternates: { canonical: "/products/" + product.slug },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);
  const petText = product.petType === "Both" ? "Dogs & Cats" : product.petType === "Dog" ? "Dogs" : "Cats";

  return (
    <div className="mx-auto max-w-site px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site.url },
            ...(category ? [{ "@type": "ListItem", position: 2, name: category.name, item: site.url + "/category/" + category.slug }] : []),
            { "@type": "ListItem", position: category ? 3 : 2, name: product.title, item: site.url + "/products/" + product.slug },
          ],
        }}
      />
      <nav aria-label="Breadcrumb" className="text-sm font-bold text-ink-soft">
        <Link href="/" className="hover:text-trail-deep">
          Shop
        </Link>
        <span className="mx-2" aria-hidden="true">
          &rsaquo;
        </span>
        {category && (
          <>
            <Link href={"/category/" + category.slug} className="hover:text-trail-deep">
              {category.name}
            </Link>
            <span className="mx-2" aria-hidden="true">
              &rsaquo;
            </span>
          </>
        )}
        <span className="text-coal">{product.title}</span>
      </nav>

      <article className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="relative lg:col-span-6">
          <div className="overflow-hidden rounded-[2.5rem] border-2 border-coal shadow-pop">
            <ProductArt product={product} className="aspect-square w-full" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
          {product.badge && (
            <span className="absolute -top-3 right-6 rotate-3 rounded-xl border-2 border-coal bg-butter px-3 py-1.5 font-display text-sm font-semibold text-coal">
              {product.badge}
            </span>
          )}
        </div>
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-coal bg-forest px-3 py-1 text-xs font-bold text-white">
              {product.petType !== "Cat" && <DogIcon className="h-4 w-4" />}
              {product.petType !== "Dog" && <CatIcon className="h-4 w-4" />}
              For {petText}
            </span>
            <span className="rounded-full border-2 border-coal bg-paper px-3 py-1 text-xs font-bold text-coal">{product.priceTier}</span>
            {category && <span className="text-xs font-bold uppercase tracking-wide text-forest">{category.name}</span>}
          </div>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-coal sm:text-5xl">{product.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">{product.note}</p>
          <div className="mt-5">
            <p className="text-xs font-bold uppercase tracking-wide text-ink-soft">Size fit</p>
            <SizeTags product={product} className="mt-2" />
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <AmazonButton url={product.amazonUrl} size="lg" />
            <span className="text-xs text-ink-soft">Prices and availability are set on Amazon.</span>
          </div>
          <Disclosure className="mt-5" />

          <section aria-labelledby="specs-title" className="sticker mt-8 p-6">
            <h2 id="specs-title" className="font-display text-2xl font-semibold text-coal">
              Good to know
            </h2>
            <ul className="mt-4 space-y-2.5">
              {product.specs.map((s) => (
                <li key={s} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest text-white">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section aria-labelledby="best-title" className="rounded-blob border-2 border-coal bg-forest p-6 text-white sm:p-8">
          <h2 id="best-title" className="font-display text-2xl font-semibold">
            Best for
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {product.bestFor.map((b) => {
              const Icon = scenarioIcons[b];
              return (
                <li key={b} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-sm font-bold">
                  <Icon className="h-4 w-4 text-butter" /> {scenarioLabel[b]}
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-white/85">{product.bestForNote}</p>
        </section>
        <section aria-labelledby="care-title" className="rounded-blob border-2 border-coal bg-paper p-6 sm:p-8">
          <h2 id="care-title" className="flex items-center gap-2 font-display text-2xl font-semibold text-coal">
            <SparkIcon className="h-5 w-5 text-trail" /> Looking after it
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink">{product.careNote}</p>
          <p className="mt-4 rounded-2xl bg-forest-mist px-4 py-3 text-xs leading-relaxed text-forest-deep">{site.vetDisclaimer}</p>
        </section>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mt-16">
          <PawDivider className="!px-0" />
          <h2 id="related-title" className="mt-8 font-display text-4xl font-semibold leading-tight text-coal">
            More from {category?.name}
          </h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <PetCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
