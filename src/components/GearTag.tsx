import Link from "next/link";
import type { Product } from "@/data/products";
import { getCategory } from "@/data/categories";
import { getFieldSpec, weightLevel } from "@/data/fieldSpecs";
import ProductArt from "./ProductArt";
import AmazonButton from "./AmazonButton";
import SpecMeter, { SizeChips } from "./SpecMeter";

type Props = { product: Product; index?: number; className?: string };

/** Luggage-tag gear card: clipped corner, punched hole, spec meters. */
export default function GearTag({ product, index, className = "" }: Props) {
  const spec = getFieldSpec(product.slug);
  const category = getCategory(product.category);
  const pet = product.petType === "Both" ? "Dog + Cat" : product.petType;

  return (
    <article className={"notch relative flex h-full flex-col border-2 border-coal bg-paper " + className}>
      <span aria-hidden="true" className="absolute right-8 top-3 z-10 h-3 w-3 rounded-full border-2 border-coal bg-sand" />
      <header className="border-b-2 border-coal px-4 py-2.5 pr-14">
        <span className="stencil block truncate text-forest">
          {index !== undefined ? "#" + String(index + 1).padStart(2, "0") + " · " : ""}
          {category?.name}
        </span>
      </header>
      <div className="relative">
        <ProductArt product={product} className="aspect-[16/10]" sizes="(max-width: 640px) 80vw, 310px" />
        {product.badge && <span className="stencil absolute left-0 top-3 bg-trail px-2.5 py-1 text-white">{product.badge}</span>}
      </div>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-3">
        <h3 className="font-display text-xl font-bold uppercase leading-tight tracking-wide text-coal">
          <Link href={"/products/" + product.slug} className="hover:text-forest focus-visible:underline">
            {product.title}
          </Link>
        </h3>
        <dl className="mt-3 divide-y divide-line border-y border-line text-sm">
          <div className="flex items-center justify-between gap-3 py-1.5">
            <dt className="stencil text-ink-soft">Weight</dt>
            <dd className="flex items-center gap-2">
              <SpecMeter value={weightLevel(spec.weight)} max={4} label={"Weight class: " + spec.weight} className="w-14" />
              <span className="w-[5.5rem] text-right font-mono text-[11px]">{spec.weight}</span>
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-1.5">
            <dt className="stencil text-ink-soft">Durability</dt>
            <dd className="flex items-center gap-2">
              {spec.durability === 0 ? (
                <span className="font-mono text-[11px]">Consumable</span>
              ) : (
                <>
                  <SpecMeter value={spec.durability} max={5} label={"Durability " + spec.durability + " of 5"} className="w-14" />
                  <span className="w-[5.5rem] text-right font-mono text-[11px]">{spec.durability}/5</span>
                </>
              )}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-1.5">
            <dt className="stencil text-ink-soft">Fits</dt>
            <dd>
              <SizeChips sizes={spec.sizes} />
            </dd>
          </div>
          <div className="flex items-start justify-between gap-3 py-1.5">
            <dt className="stencil pt-0.5 text-ink-soft">Pack</dt>
            <dd className="flex flex-wrap justify-end gap-1">
              {spec.packability.map((t) => (
                <span key={t} className="border border-coal/30 px-1.5 py-0.5 font-mono text-[10px] uppercase">
                  {t}
                </span>
              ))}
            </dd>
          </div>
        </dl>
        <p className="mt-3 flex items-center justify-between font-mono text-[11px] font-semibold uppercase text-ink-soft">
          <span>{pet}</span>
          <span>{product.priceTier}</span>
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <Link
            href={"/products/" + product.slug}
            className="font-display text-base font-bold uppercase tracking-wide text-forest underline decoration-trail decoration-2 underline-offset-4 hover:text-trail-deep"
          >
            Field data
          </Link>
          <AmazonButton url={product.amazonUrl} />
        </div>
      </div>
    </article>
  );
}
