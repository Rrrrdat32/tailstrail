import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductArt from "@/components/ProductArt";
import GearTag from "@/components/GearTag";
import AmazonButton from "@/components/AmazonButton";
import Disclosure from "@/components/Disclosure";
import SpecMeter, { SizeChips } from "@/components/SpecMeter";
import { CarIcon, HomeIcon, SparkIcon, TargetIcon, TrailIcon } from "@/components/Icons";
import { getCategory } from "@/data/categories";
import { getProduct, products, type BestFor } from "@/data/products";
import { getFieldSpec, weightLevel } from "@/data/fieldSpecs";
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

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-r border-line p-4">
      <dt className="stencil text-ink-soft">{label}</dt>
      <dd className="mt-2">{children}</dd>
    </div>
  );
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const spec = getFieldSpec(product.slug);
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);
  const petText = product.petType === "Both" ? "Dog + Cat" : product.petType;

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
      <nav aria-label="Breadcrumb" className="stencil text-ink-soft">
        <Link href="/" className="hover:text-trail-deep">
          Trailhead
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        {category && (
          <>
            <Link href={"/category/" + category.slug} className="hover:text-trail-deep">
              {category.name}
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
          </>
        )}
        <span className="text-coal">Field sheet</span>
      </nav>

      <article className="mt-6 grid border-2 border-coal bg-paper shadow-hard lg:grid-cols-12">
        <div className="relative border-b-2 border-coal lg:col-span-5 lg:border-b-0 lg:border-r-2">
          <ProductArt product={product} className="aspect-square h-full w-full" sizes="(max-width: 1024px) 100vw, 40vw" />
          {product.badge && (
            <span className="stencil absolute left-0 top-5 border-2 border-l-0 border-coal bg-trail px-3 py-1.5 text-white">{product.badge}</span>
          )}
        </div>
        <div className="lg:col-span-7">
          <div className="border-b-2 border-coal p-6 sm:p-8">
            <p className="stencil text-trail-deep">
              {category?.name} · {petText}
            </p>
            <h1 className="mt-2 font-display text-4xl font-extrabold uppercase leading-none tracking-tight text-coal sm:text-5xl">{product.title}</h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">{product.note}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <AmazonButton url={product.amazonUrl} size="lg" />
              <span className="font-mono text-[11px] text-ink-soft">Prices and availability are set on Amazon.</span>
            </div>
            <Disclosure className="mt-5" />
          </div>
          <dl className="grid grid-cols-2 sm:grid-cols-3">
            <Field label="Weight class">
              <SpecMeter value={weightLevel(spec.weight)} max={4} label={"Weight class: " + spec.weight} className="w-24" />
              <span className="mt-1 block font-mono text-xs">{spec.weight}</span>
            </Field>
            <Field label="Durability">
              {spec.durability === 0 ? (
                <span className="font-mono text-xs">Consumable</span>
              ) : (
                <>
                  <SpecMeter value={spec.durability} max={5} label={"Durability " + spec.durability + " of 5"} className="w-24" />
                  <span className="mt-1 block font-mono text-xs">{spec.durability}/5</span>
                </>
              )}
            </Field>
            <Field label="Fits">
              <SizeChips sizes={spec.sizes} />
            </Field>
            <Field label="Packability">
              <span className="flex flex-wrap gap-1">
                {spec.packability.map((t) => (
                  <span key={t} className="border border-coal/30 px-1.5 py-0.5 font-mono text-[10px] uppercase">
                    {t}
                  </span>
                ))}
              </span>
            </Field>
            <Field label="Pet">
              <span className="font-display text-xl font-bold uppercase">{petText}</span>
            </Field>
            <Field label="Price tier">
              <span className="font-display text-xl font-bold">{product.priceTier}</span>
            </Field>
          </dl>
          <section aria-labelledby="specs-title" className="p-6 sm:p-8">
            <h2 id="specs-title" className="stencil text-ink-soft">
              Practical specs
            </h2>
            <ol className="mt-3 space-y-2">
              {product.specs.map((s, i) => (
                <li key={s} className="grid grid-cols-[2rem_minmax(0,1fr)] text-sm leading-relaxed">
                  <span className="font-mono text-xs font-semibold text-trail-deep">{String(i + 1).padStart(2, "0")}</span>
                  {s}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </article>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section aria-labelledby="best-title" className="border-2 border-coal bg-forest p-6 text-sand contours-dark sm:p-8">
          <h2 id="best-title" className="font-display text-2xl font-bold uppercase tracking-wide">
            Best for
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {product.bestFor.map((b) => {
              const Icon = scenarioIcons[b];
              return (
                <li key={b} className="inline-flex items-center gap-1.5 border border-sand/40 px-2.5 py-1 font-mono text-xs uppercase">
                  <Icon className="h-4 w-4 text-trail" /> {b}
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-sand/85">{product.bestForNote}</p>
        </section>
        <section aria-labelledby="care-title" className="border-2 border-coal bg-paper p-6 sm:p-8">
          <h2 id="care-title" className="flex items-center gap-2 font-display text-2xl font-bold uppercase tracking-wide text-coal">
            <SparkIcon className="h-5 w-5 text-trail" /> Care note
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink">{product.careNote}</p>
          <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-ink-soft">{site.vetDisclaimer}</p>
        </section>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mt-14">
          <div className="flex items-end justify-between gap-4 border-b-2 border-coal pb-3">
            <h2 id="related-title" className="font-display text-4xl font-extrabold uppercase leading-none tracking-tight text-coal">
              More from {category?.name}
            </h2>
          </div>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <li key={p.slug}>
                <GearTag product={p} index={i} />
              </li>
            ))}
          </ul>
          <p className="mt-4 font-mono text-[11px] text-ink-soft">Field ratings are TailsTrail&rsquo;s general packing guide, not manufacturer specifications.</p>
        </section>
      )}
    </div>
  );
}
