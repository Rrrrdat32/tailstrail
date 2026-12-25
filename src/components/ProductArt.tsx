import Image from "next/image";
import type { Product } from "@/data/products";
import { CategoryIcon } from "./Icons";
import { CatIcon, DogIcon } from "./PetIcons";

const surfaces: Record<string, string> = {
  "walking-travel": "bg-forest-mist",
  "home-comfort": "bg-butter",
  "training-play": "bg-trail-glow",
  "grooming-care": "bg-sky",
};

type Props = {
  product: Product;
  className?: string;
  sizes?: string;
};

/** Product photo slot. Shows a friendly illustrated placeholder until an image is added. */
export default function ProductArt({ product, className = "", sizes = "(max-width: 768px) 100vw, 33vw" }: Props) {
  if (product.image) {
    return (
      <div className={"relative overflow-hidden bg-paper " + className}>
        <Image src={product.image.src} alt={product.image.alt} fill sizes={sizes} className="object-contain p-5" />
      </div>
    );
  }

  const surface = surfaces[product.category] ?? surfaces["grooming-care"];
  return (
    <div role="img" aria-label={product.title + " (photo coming soon)"} className={"paw-scatter relative overflow-hidden " + surface + " " + className}>
      <span className="absolute -bottom-10 -right-8 h-36 w-36 rounded-full bg-paper/60" aria-hidden="true" />
      <span className="absolute -left-6 -top-8 h-24 w-24 rounded-full bg-paper/50" aria-hidden="true" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-coal bg-paper text-forest shadow-pop-sm">
          <CategoryIcon slug={product.category} className="h-9 w-9" />
        </span>
      </div>
      <span className="absolute bottom-3 left-3 flex gap-1 text-coal/70" aria-hidden="true">
        {product.petType !== "Cat" && <DogIcon className="h-5 w-5" />}
        {product.petType !== "Dog" && <CatIcon className="h-5 w-5" />}
      </span>
    </div>
  );
}
