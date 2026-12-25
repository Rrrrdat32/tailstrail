"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { PetType, Product } from "@/data/products";
import { getCategory } from "@/data/categories";
import ProductArt from "./ProductArt";
import AmazonButton from "./AmazonButton";
import { PawIcon } from "./Icons";

export function petLabel(pet: PetType): string {
  return pet === "Both" ? "Dog & Cat" : pet;
}

export default function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.category);
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-forest/5 transition-shadow hover:shadow-lift"
    >
      <div className="relative">
        <ProductArt product={product} className="aspect-[4/3]" />
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-trail px-3 py-1 text-xs font-bold text-white shadow-sm">
            {product.badge}
          </span>
        )}
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-forest shadow-sm">
          <PawIcon className="h-3.5 w-3.5 text-trail" />
          {petLabel(product.petType)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-trail">{category?.name}</p>
        <h3 className="mt-1.5 font-display text-lg font-extrabold leading-snug text-forest">
          <Link
            href={"/products/" + product.slug}
            className="after:absolute after:inset-0 focus:outline-none focus-visible:underline"
          >
            {product.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{product.note}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="rounded-full bg-forest-soft px-3 py-1 text-xs font-bold text-forest">{product.priceTier}</span>
          <AmazonButton url={product.amazonUrl} label="Check Price" />
        </div>
      </div>
    </motion.article>
  );
}
