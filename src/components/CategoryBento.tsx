import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { guides } from "@/data/guides";
import { ArrowIcon, BrushIcon, CategoryIcon, SparkIcon } from "./Icons";
import { PawPrint } from "./PetIcons";

const layout: Record<string, { span: string; tint: string }> = {
  "walking-travel": { span: "lg:col-span-7", tint: "bg-forest-mist" },
  "home-comfort": { span: "lg:col-span-5", tint: "bg-butter" },
  "training-play": { span: "lg:col-span-5", tint: "bg-trail-glow" },
  "grooming-care": { span: "lg:col-span-7", tint: "bg-sky" },
  "editorial-guides": { span: "lg:col-span-12", tint: "bg-blush" },
};

function GroomingArt() {
  return (
    <div className="paw-scatter relative flex h-full items-center justify-center gap-4 bg-sky" aria-hidden="true">
      {[BrushIcon, SparkIcon, PawPrint].map((Icon, i) => (
        <span
          key={i}
          className={
            "flex h-20 w-20 items-center justify-center rounded-full border-2 border-coal bg-paper text-forest shadow-pop-sm " +
            (i === 1 ? "-translate-y-4 rotate-6" : i === 2 ? "translate-y-2 -rotate-6" : "")
          }
        >
          <Icon className="h-9 w-9" />
        </span>
      ))}
    </div>
  );
}

/** The four shops plus the guides, each with a lifestyle image slot. */
export default function CategoryBento() {
  return (
    <ul className="grid gap-6 lg:grid-cols-12">
      {categories.map((c) => {
        const l = layout[c.slug];
        const isGuides = c.slug === "editorial-guides";
        const count = isGuides ? guides.length : getProductsByCategory(c.slug).length;
        return (
          <li key={c.slug} className={l.span}>
            <Link
              href={"/category/" + c.slug}
              className={
                "group flex h-full overflow-hidden rounded-blob border-2 border-coal bg-paper shadow-pop transition-all hover:-translate-y-1 hover:shadow-pop-trail " +
                (isGuides ? "flex-col md:flex-row" : "flex-col")
              }
            >
              <div className={"relative overflow-hidden " + (isGuides ? "aspect-[16/9] md:aspect-auto md:w-1/2" : "aspect-[16/9]") + " " + l.tint}>
                {c.image ? (
                  <Image
                    src={c.image.src}
                    alt={c.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <GroomingArt />
                )}
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border-2 border-coal bg-paper px-3 py-1 text-xs font-bold text-coal">
                  <CategoryIcon slug={c.slug} className="h-4 w-4 text-forest" />
                  {count} {isGuides ? "guides" : "picks"}
                </span>
              </div>
              <div className={"flex flex-1 flex-col p-6 " + (isGuides ? "md:justify-center md:p-10" : "")}>
                <h3 className="font-display text-3xl font-semibold leading-tight text-coal">{c.name}</h3>
                <p className="mt-2 text-ink-soft">{c.short}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {c.examples.map((e) => (
                    <li key={e} className={"rounded-full border border-coal/25 px-3 py-1 text-xs font-bold text-coal " + l.tint}>
                      {e}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 font-display text-lg font-semibold text-trail-deep">
                  {isGuides ? "Read the guides" : "Shop " + c.name}
                  <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
