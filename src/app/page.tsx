import Link from "next/link";
import HeroArt from "@/components/HeroArt";
import ProductGrid from "@/components/ProductGrid";
import Disclosure from "@/components/Disclosure";
import SectionHeading from "@/components/SectionHeading";
import GuideCard from "@/components/GuideCard";
import Reveal from "@/components/Reveal";
import { ArrowIcon, CategoryIcon, CheckIcon, ShieldIcon, SparkIcon, TargetIcon } from "@/components/Icons";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { guides } from "@/data/guides";

const pickSteps = [
  {
    title: "Fit and adjustability",
    text: "Gear has to fit real dogs and cats. We favour plenty of adjustment points, clear sizing and easy on-and-off.",
    Icon: TargetIcon,
  },
  {
    title: "Easy to clean",
    text: "Outdoor life is muddy. Washable covers, wipe-clean surfaces and quick-dry fabrics earn extra points.",
    Icon: SparkIcon,
  },
  {
    title: "Built for real use",
    text: "We look for sturdy hardware, sensible materials and designs that survive car boots, trails and daily walks.",
    Icon: CheckIcon,
  },
  {
    title: "Honest, non-medical notes",
    text: "Practical notes only. We never make health or veterinary claims, and we say plainly when a link earns us a commission.",
    Icon: ShieldIcon,
  },
];

export default function HomePage() {
  const pick = products.find((p) => p.featured && p.badge === "Trail Pick") ?? products[0];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-trail-soft blur-3xl"
        />
        <div className="relative mx-auto grid max-w-site items-center gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:pb-24 lg:pt-16">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-forest shadow-card ring-1 ring-forest/5">
              <span className="h-2 w-2 rounded-full bg-trail" aria-hidden="true" />
              Outdoor-ready gear guide for dogs &amp; cats
            </p>
            <h1 className="mt-6 font-display text-4xl font-black leading-[1.05] tracking-tight text-forest sm:text-5xl lg:text-6xl">
              Gear up for <span className="text-trail">every trail</span>, car ride and cosy night in.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              TailsTrail is a friendly field guide to pet gear that earns its place: harnesses and travel kit, comfy
              beds, tough toys and everyday grooming basics, with practical notes on who each pick suits.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#gear"
                className="inline-flex items-center gap-2 rounded-full bg-trail px-6 py-3.5 font-bold text-white shadow-sm transition-colors hover:bg-trail-deep"
              >
                Browse the gear <ArrowIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/guides"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-forest ring-1 ring-forest/15 transition-colors hover:bg-forest-soft"
              >
                Read trail guides
              </Link>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4">
              {[
                { value: String(products.length), label: "hand-picked items" },
                { value: "4", label: "gear categories" },
                { value: String(guides.length), label: "practical guides" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-white p-4 shadow-card ring-1 ring-forest/5">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl font-black text-forest">{s.value}</dd>
                  <dd className="mt-0.5 text-xs font-semibold text-ink-soft">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <HeroArt pick={pick} />
        </div>
      </section>

      {/* Quick categories */}
      <section aria-labelledby="categories-title" className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <h2 id="categories-title" className="sr-only">
          Shop by category
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((c, i) => {
            const count = products.filter((p) => p.category === c.slug).length;
            const isGuides = c.slug === "editorial-guides";
            return (
              <li key={c.slug}>
                <Reveal delay={i * 0.05} className="h-full">
                  <Link
                    href={"/category/" + c.slug}
                    className={
                      "group flex h-full flex-col rounded-3xl p-5 shadow-card ring-1 transition-all hover:-translate-y-1 hover:shadow-lift " +
                      (isGuides ? "bg-forest text-white ring-forest" : "bg-white ring-forest/5")
                    }
                  >
                    <span
                      className={
                        "flex h-12 w-12 items-center justify-center rounded-2xl transition-colors " +
                        (isGuides ? "bg-white/10 text-trail" : "bg-forest-soft text-forest group-hover:bg-trail group-hover:text-white")
                      }
                    >
                      <CategoryIcon slug={c.slug} className="h-6 w-6" />
                    </span>
                    <span className={"mt-4 font-display text-lg font-extrabold " + (isGuides ? "text-white" : "text-forest")}>
                      {c.name}
                    </span>
                    <span className={"mt-1 flex-1 text-sm leading-relaxed " + (isGuides ? "text-white/75" : "text-ink-soft")}>
                      {c.short}
                    </span>
                    <span className={"mt-4 text-xs font-bold " + (isGuides ? "text-trail" : "text-trail")}>
                      {isGuides ? guides.length + " guides" : count + " picks"} &rarr;
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Product grid */}
      <section id="gear" aria-labelledby="gear-title" className="mx-auto mt-20 max-w-site px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold uppercase tracking-wider text-trail">The gear shelf</p>
            <h2 id="gear-title" className="mt-2 font-display text-3xl font-black tracking-tight text-forest sm:text-4xl">
              Trail-ready picks for dogs and cats
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Search, filter by pet and sort the collection. Every pick has its own page with specs and care notes,
              and links to Amazon where you buy directly.
            </p>
          </div>
          <Disclosure className="lg:max-w-sm" />
        </div>
        <div className="mt-8">
          <ProductGrid products={products} showCategoryTabs />
        </div>
      </section>

      {/* How we pick */}
      <section aria-labelledby="how-title" className="mt-24 bg-white py-16 ring-1 ring-forest/5">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-start">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-wider text-trail">How we pick gear</p>
              <h2 id="how-title" className="mt-2 font-display text-3xl font-black tracking-tight text-forest sm:text-4xl">
                Four checks before anything makes the shelf
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                We read specs, sizing charts and care labels so you do not have to, then write short, plain notes on
                who each item suits.
              </p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2">
              {pickSteps.map(({ title, text, Icon }, i) => (
                <li key={title}>
                  <Reveal delay={i * 0.06} className="h-full">
                    <div className="h-full rounded-3xl bg-sand p-6 ring-1 ring-forest/5">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-trail text-white">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-display text-sm font-black text-trail">0{i + 1}</span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-extrabold text-forest">{title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Guides preview */}
      <section aria-labelledby="guides-title" className="mx-auto mt-20 max-w-site px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Trail guides"
            title="Checklists and tips for life outdoors"
            intro="Evergreen, practical reading for walks, road trips and everyday care. General information only, never veterinary advice."
          />
          <Link href="/guides" className="inline-flex items-center gap-1.5 font-bold text-trail hover:text-trail-deep">
            All guides <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {guides.slice(0, 3).map((g, i) => (
            <Reveal key={g.slug} delay={i * 0.06} className="h-full">
              <GuideCard guide={g} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
