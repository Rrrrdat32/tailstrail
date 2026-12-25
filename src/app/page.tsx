import Link from "next/link";
import TrailKitBuilder from "@/components/TrailKitBuilder";
import GearRail from "@/components/GearRail";
import CategoryBento from "@/components/CategoryBento";
import FieldNotes from "@/components/FieldNotes";
import GuideIndex from "@/components/GuideIndex";
import { CompassIcon } from "@/components/FieldIcons";
import { productCategories } from "@/data/categories";
import { getCategory } from "@/data/categories";
import { products } from "@/data/products";
import { guides } from "@/data/guides";
import { site } from "@/lib/site";

export default function HomePage() {
  const checklists = guides.map((g) => ({
    slug: g.slug,
    title: g.title,
    tag: g.tag,
    items: g.sections.flatMap((s) => s.list ?? []).slice(0, 10),
  }));
  const notes = products
    .filter((p) => p.featured)
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      label: getCategory(p.category)?.name ?? "Field test",
      bestForNote: p.bestForNote,
      careNote: p.careNote,
    }));

  const stats = [
    { value: String(products.length), label: "Field-checked picks" },
    { value: String(productCategories.length), label: "Gear trails" },
    { value: String(guides.length), label: "Field notes" },
  ];

  return (
    <>
      <section aria-labelledby="hero-title" className="grid-paper border-b-2 border-coal">
        <div className="mx-auto grid max-w-site lg:grid-cols-12">
          <div className="border-coal px-4 py-12 sm:px-6 lg:col-span-7 lg:border-r-2 lg:px-8 lg:py-16">
            <p className="stencil inline-flex items-center gap-2 border-2 border-coal bg-paper px-2.5 py-1.5 text-forest">
              <CompassIcon className="h-4 w-4 text-trail" /> Field guide · Dogs &amp; cats outdoors
            </p>
            <h1
              id="hero-title"
              className="mt-6 font-display text-[clamp(3.25rem,6.6vw,6rem)] font-extrabold uppercase leading-[0.88] tracking-tight text-coal"
            >
              Pack light.
              <br />
              <span className="text-forest">Walk far.</span>
              <br />
              <span className="text-trail">Come home muddy.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              TailsTrail is a field guide to outdoor-ready pet gear. Pick your trip, build a four-slot trail kit and compare weight,
              durability and fit before you click through to Amazon.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#kit" className="btn-trail">
                Build your trail pack
              </a>
              <Link href="/guides" className="btn-ghost">
                Read the field notes
              </Link>
            </div>
            <dl className="mt-10 grid max-w-xl grid-cols-3 border-2 border-coal bg-paper">
              {stats.map((s, i) => (
                <div key={s.label} className={"px-4 py-3 " + (i > 0 ? "border-l-2 border-coal" : "")}>
                  <dt className="stencil text-ink-soft">{s.label}</dt>
                  <dd className="font-display text-4xl font-extrabold leading-none text-coal">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div id="kit" className="px-4 pb-12 sm:px-6 lg:col-span-5 lg:px-8 lg:py-16">
            <TrailKitBuilder />
          </div>
        </div>
      </section>

      <GearRail />
      <CategoryBento />
      <FieldNotes checklists={checklists} notes={notes} disclaimer={site.vetDisclaimer} />

      <section aria-labelledby="reading-title" className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="stencil text-trail-deep">Section 05 · Reading</p>
            <h2 id="reading-title" className="mt-2 font-display text-5xl font-extrabold uppercase leading-none tracking-tight text-coal sm:text-6xl">
              Trail reading
            </h2>
            <p className="mt-4 text-ink-soft">Checklists, packing lists and everyday care routines written for real walks, drives and muddy evenings.</p>
            <p className="mt-4 border-l-4 border-forest bg-paper px-4 py-3 text-xs leading-relaxed text-ink-soft">{site.vetDisclaimer}</p>
            <Link href="/guides" className="btn-ghost mt-6">
              All field notes
            </Link>
          </div>
          <div className="lg:col-span-8">
            <GuideIndex guides={guides} />
          </div>
        </div>
      </section>
    </>
  );
}
