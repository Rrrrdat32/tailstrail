import Image from "next/image";
import type { Product } from "@/data/products";
import { CategoryIcon } from "./Icons";

const surfaces: Record<string, string> = {
  "walking-travel": "bg-forest text-sand",
  "home-comfort": "bg-sand-deep text-forest",
  "training-play": "bg-trail text-white",
  "grooming-care": "bg-forest-mist text-forest",
};

type Props = {
  product: Product;
  className?: string;
  sizes?: string;
};

/** Product photo slot. Shows a field-sheet placeholder until an image is added. */
export default function ProductArt({ product, className = "", sizes = "(max-width: 768px) 100vw, 33vw" }: Props) {
  if (product.image) {
    return (
      <div className={"relative overflow-hidden bg-paper " + className}>
        <Image src={product.image.src} alt={product.image.alt} fill sizes={sizes} className="object-contain p-5" />
      </div>
    );
  }

  const surface = surfaces[product.category] ?? surfaces["grooming-care"];
  const dark = product.category === "walking-travel";
  return (
    <div role="img" aria-label={product.title + " (photo coming soon)"} className={"relative overflow-hidden " + surface + " " + className}>
      <div className={"absolute inset-0 " + (dark ? "contours-dark" : "contours")} aria-hidden="true" />
      <svg
        viewBox="0 0 200 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-2/5 w-full opacity-20"
      >
        <path d="M0 120 L40 60 L70 85 L110 25 L145 70 L170 50 L200 80 L200 120 Z" fill="currentColor" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-14 w-14 items-center justify-center border-2 border-current">
          <CategoryIcon slug={product.category} className="h-7 w-7" />
        </span>
      </div>
    </div>
  );
}
