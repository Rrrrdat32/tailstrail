import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductArt from "@/components/ProductArt";
import ProductCard from "@/components/ProductCard";
import AmazonButton from "@/components/AmazonButton";
import Disclosure from "@/components/Disclosure";
import { CarIcon, CheckIcon, HomeIcon, PawIcon, SparkIcon, TargetIcon, TrailIcon } from "@/components/Icons";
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
  const petText = product.petType === "Both" ? "Dog & Cat" : product.petType;

  return (
    <div className="mx-auto max-w-site px-4 py-12 sm:px-6 lg:px-8">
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
      <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
        <Link href="/" className="hover:text-trail">Home</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        {category && (
          <>
            <Link href={"/category/" + category.slug} className="hover:text-trail">{category.name}</Link>
            <span className="mx-2" aria-hidden="true">/</span>
          </>
        )}
        <span className="font-semibold text-forest">{product.title}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="relative">
          <ProductArt
            product={product}
            className="aspect-square rounded-[2rem] shadow-lift"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          {product.badge && (
            <span className="absolute left-5 top-5 rounded-full bg-trail px-3.5 py-1.5 text-sm font-bold text-white shadow-sm">
              {product.badge}
            </span>
          )}
        </div>

        <div>
          <p className="text-sm font-extrabold uppercase tracking-wider text-trail">{category?.name}</p>
          <h1 className="mt-2 font-display text-3xl font-black leading-tight tracking-tight text-forest sm:text-4xl">
            {product.title}
          </h1>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-soft px-3 py-1 text-sm font-bold text-forest">
              <PawIcon className="h-4 w-4 text-trail" /> {petText}
            </span>
            <span className="rounded-full bg-forest-soft px-3 py-1 text-sm font-bold text-forest">{product.priceTier}</span>
          </div>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">{product.note}</p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <AmazonButton url={product.amazonUrl} size="lg" />
            <span className="text-xs text-ink-soft">Prices and availability are set on Amazon.</span>
          </div>
          <Disclosure className="mt-5" />

          <section aria-labelledby="specs-title" className="mt-8 rounded-3xl bg-white p-6 shadow-card ring-1 ring-forest/5">
            <h2 id="specs-title" className="font-display text-lg font-extrabold text-forest">Practical specs</h2>
            <ul className="mt-4 space-y-2.5">
              {product.specs.map((s) => (
                <li key={s} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-trail" />
                  {s}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <section aria-labelledby="best-title" className="rounded-3xl bg-forest p-6 text-white shadow-card sm:p-8">
          <h2 id="best-title" className="font-display text-lg font-extrabold">Best for</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {product.bestFor.map((b) => {
              const Icon = scenarioIcons[b];
              return (
                <li key={b} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-sm font-bold ring-1 ring-white/15">
                  <Icon className="h-4 w-4 text-trail" /> {b}
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-white/80">{product.bestForNote}</p>
        </section>
        <section aria-labelledby="care-title" className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-forest/5 sm:p-8">
          <h2 id="care-title" className="flex items-center gap-2 font-display text-lg font-extrabold text-forest">
            <SparkIcon className="h-5 w-5 text-trail" /> Care note
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink">{product.careNote}</p>
          <p className="mt-4 text-xs leading-relaxed text-ink-soft">{site.vetDisclaimer}</p>
        </section>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mt-16">
          <h2 id="related-title" className="font-display text-2xl font-black tracking-tight text-forest">
            More from {category?.name}
          </h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
