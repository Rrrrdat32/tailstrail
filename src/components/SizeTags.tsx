import { sizeTags, type SizeTag } from "@/data/fieldSpecs";
import type { Product } from "@/data/products";

export const sizeTagStyle: Record<SizeTag, string> = {
  Small: "bg-sky",
  Medium: "bg-butter",
  Large: "bg-blush",
  "Cat-Friendly": "bg-forest-mist",
};

type Props = { product: Product; className?: string };

export default function SizeTags({ product, className = "" }: Props) {
  const tags = sizeTags(product.slug, product.petType);
  return (
    <ul className={"flex flex-wrap gap-1.5 " + className} aria-label="Size fit">
      {tags.map((t) => (
        <li key={t} className={"rounded-full border border-coal/30 px-2.5 py-0.5 text-[11px] font-bold text-coal " + sizeTagStyle[t]}>
          {t}
        </li>
      ))}
    </ul>
  );
}
