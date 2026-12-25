import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { guides } from "@/data/guides";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/guides",
    "/disclosure",
    "/privacy",
    "/terms",
    ...categories.map((c) => "/category/" + c.slug),
    ...products.map((p) => "/products/" + p.slug),
    ...guides.map((g) => "/guides/" + g.slug),
  ];
  return paths.map((p) => ({ url: site.url + p, lastModified: new Date() }));
}
