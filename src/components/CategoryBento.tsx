import Link from "next/link";
import { productCategories } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { ArrowIcon, CategoryIcon } from "./Icons";

const tiles: Record<string, { span: string; surface: string; sub: string; chip: string }> = {
  "walking-travel": { span: "md:col-span-2 md:row-span-2", surface: "bg-forest text-sand contours-dark", sub: "text-sand/80", chip: "border-sand/35" },
  "home-comfort": { span: "md:col-span-2", surface: "bg-paper text-coal", sub: "text-ink-soft", chip: "border-coal/25" },
  "training-play": { span: "", surface: "bg-trail text-white", sub: "text-white/90", chip: "border-white/50" },
  "grooming-care": { span: "", surface: "bg-sand-deep text-coal contours", sub: "text-ink-soft", chip: "border-coal/25" },
};

/** Bento board of the four product categories, numbered like trail markers. */
export default function CategoryBento() {
  return (
    <section aria-labelledby="bento-title" className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b-2 border-coal pb-5 md:flex-row md:items-end">
        <div>
          <p className="stencil text-trail-deep">Section 03 · Trail map</p>
          <h2 id="bento-title" className="mt-2 font-display text-5xl font-extrabold uppercase leading-none tracking-tight text-coal sm:text-6xl">
            Four trails, one kit
          </h2>
        </div>
        <p className="max-w-md text-ink-soft">
          Every pick sits in one of four categories. Grooming &amp; Care is everyday grooming only, with no medical or veterinary claims.
        </p>
      </div>

      <ul className="mt-8 grid auto-rows-[minmax(16rem,auto)] gap-4 md:grid-cols-4">
        {productCategories.map((c, i) => {
          const t = tiles[c.slug] ?? tiles["home-comfort"];
          const count = getProductsByCategory(c.slug).length;
          const big = c.slug === "walking-travel";
          return (
            <li key={c.slug} className={t.span}>
              <Link
                href={"/category/" + c.slug}
                className={
                  "group relative flex h-full flex-col justify-between overflow-hidden border-2 border-coal p-6 transition-all hover:-translate-x-1 hover:-translate-y-1 hover:shadow-hard " +
                  t.surface
                }
              >
                <div className="flex items-start justify-between gap-4">
                  <span className={"font-display font-extrabold leading-none " + (big ? "text-8xl" : "text-6xl")}>{"0" + (i + 1)}</span>
                  <span className="flex h-12 w-12 items-center justify-center border-2 border-current">
                    <CategoryIcon slug={c.slug} className="h-6 w-6" />
                  </span>
                </div>
                <div className="mt-8">
                  <p className="stencil opacity-80">{count} picks</p>
                  <h3 className={"mt-1 font-display font-extrabold uppercase leading-none tracking-tight " + (big ? "text-5xl sm:text-6xl" : "text-3xl")}>
                    {c.name}
                  </h3>
                  <p className={"mt-3 leading-relaxed " + t.sub + (big ? " max-w-md text-base" : " text-sm")}>{big ? c.description : c.short}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {c.examples.map((e) => (
                      <li key={e} className={"border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wide " + t.chip}>
                        {e}
                      </li>
                    ))}
                  </ul>
                  {c.slug === "grooming-care" && <p className="stencil mt-3 text-forest">Everyday grooming only</p>}
                  <span className="mt-5 inline-flex items-center gap-2 font-display text-lg font-bold uppercase">
                    Open trail <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
