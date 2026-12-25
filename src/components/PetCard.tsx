import Link from "next/link";
import type { Product } from "@/data/products";
import { getCategory } from "@/data/categories";
import ProductArt from "./ProductArt";
import AmazonButton from "./AmazonButton";
import SizeTags from "./SizeTags";
import { CatIcon, DogIcon } from "./PetIcons";

const petBadge: Record<Product["petType"], { label: string; className: string }> = {
  Dog: { label: "Dogs", className: "bg-forest text-white" },
  Cat: { label: "Cats", className: "bg-coal text-white" },
  Both: { label: "Dogs & Cats", className: "bg-trail text-white" },
};

type Props = {
  product: Product;
  /** Pet pack builder: lift matching items and fade the rest. */
  state?: "default" | "match" | "dim";
  className?: string;
};

export default function PetCard({ product, state = "default", className = "" }: Props) {
  const badge = petBadge[product.petType];
  const category = getCategory(product.category);
  return (
    <article
      className={
        "group relative flex h-full flex-col overflow-hidden rounded-blob border-2 bg-paper transition-all duration-300 " +
        (state === "match"
          ? "border-coal shadow-pop-trail -translate-y-1 "
          : state === "dim"
            ? "border-coal/20 opacity-45 saturate-50 "
            : "border-coal shadow-pop hover:-translate-y-1 ") +
        className
      }
    >
      <div className="relative">
        <ProductArt product={product} className="aspect-[4/3] w-full" />
        <span className={"absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border-2 border-coal px-2.5 py-1 text-xs font-bold " + badge.className}>
          {product.petType !== "Cat" && <DogIcon className="h-3.5 w-3.5" />}
          {product.petType !== "Dog" && <CatIcon className="h-3.5 w-3.5" />}
          {badge.label}
        </span>
        <span className="absolute right-3 top-3 rounded-full border-2 border-coal bg-paper px-2.5 py-1 text-xs font-bold text-coal">{product.priceTier}</span>
        {product.badge && (
          <span className="absolute -bottom-3 right-4 rotate-3 rounded-lg border-2 border-coal bg-butter px-2.5 py-1 font-display text-xs font-semibold text-coal">
            {product.badge}
          </span>
        )}
        {state === "match" && (
          <span className="absolute bottom-3 left-3 rounded-full border-2 border-coal bg-trail px-2.5 py-1 text-xs font-bold text-white">In your pack</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-bold uppercase tracking-wide text-forest">{category?.name}</p>
        <h3 className="mt-1 font-display text-xl font-semibold leading-tight text-coal">
          <Link href={"/products/" + product.slug} className="after:absolute after:inset-0 hover:text-trail-deep focus-visible:outline-none">
            {product.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">{product.note}</p>
        <div className="mt-3">
          <p className="sr-only">Size fit</p>
          <SizeTags product={product} />
        </div>
        <div className="mt-auto pt-5">
          <AmazonButton url={product.amazonUrl} className="w-full" />
        </div>
      </div>
    </article>
  );
}
