import Image from "next/image";
import type { Product } from "@/data/products";
import { CategoryIcon, PawIcon } from "./Icons";

const tones: Record<string, string> = {
  "walking-travel": "from-forest to-forest-pine",
  "home-comfort": "from-trail-soft to-sand-deep",
  "training-play": "from-[#FFDCC8] to-trail-soft",
  "grooming-care": "from-forest-soft to-white",
};

type Props = {
  product: Product;
  className?: string;
  sizes?: string;
};

/** Product photo slot. Shows an illustrated placeholder until an image is added. */
export default function ProductArt({ product, className = "", sizes = "(max-width: 768px) 100vw, 33vw" }: Props) {
  if (product.image) {
    return (
      <div className={"relative overflow-hidden bg-white " + className}>
        <Image src={product.image.src} alt={product.image.alt} fill sizes={sizes} className="object-contain p-6" />
      </div>
    );
  }

  const dark = product.category === "walking-travel";
  return (
    <div
      role="img"
      aria-label={product.title + " (photo coming soon)"}
      className={"relative overflow-hidden bg-gradient-to-br " + (tones[product.category] ?? tones["grooming-care"]) + " " + className}
    >
      <svg
        viewBox="0 0 400 140"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={"absolute inset-x-0 bottom-0 h-1/2 w-full " + (dark ? "text-white/10" : "text-forest/10")}
      >
        <path d="M0 140 L90 50 L150 95 L230 15 L300 80 L345 50 L400 100 L400 140 Z" fill="currentColor" />
      </svg>
      <svg viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full">
        <path
          d="M10 290 C 120 250, 170 300, 250 220 S 370 160, 392 40"
          fill="none"
          stroke="#FF5500"
          strokeWidth="3"
          strokeDasharray="2 12"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className={
            "flex h-20 w-20 items-center justify-center rounded-3xl shadow-card " +
            (dark ? "bg-white/10 text-white ring-1 ring-white/25" : "bg-white text-forest")
          }
        >
          <CategoryIcon slug={product.category} className="h-10 w-10" />
        </span>
      </div>
      <PawIcon className={"absolute right-5 top-5 h-5 w-5 rotate-12 " + (dark ? "text-trail" : "text-trail/70")} />
      <PawIcon className={"absolute right-11 top-10 h-4 w-4 -rotate-6 " + (dark ? "text-trail/60" : "text-trail/40")} />
    </div>
  );
}
