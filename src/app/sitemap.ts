import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { guides } from "@/data/guides";
import { site } from "@/lib/site";

type Entry = MetadataRoute.Sitemap[number];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const latest = products.reduce((d, p) => (p.addedAt > d ? p.addedAt : d), "2026-01-01");
  const page = (path: string, priority: number, changeFrequency: Entry["changeFrequency"], lastModified: Date | string = now, images?: string[]): Entry => ({
    url: site.url + path,
    lastModified,
    changeFrequency,
    priority,
    ...(images && images.length ? { images: images.map((i) => site.url + i) } : {}),
  });

  return [
    page("/", 1, "daily", latest, ["/images/lifestyle/hero-dog-cat.png"]),
    page("/guides", 0.8, "weekly"),
    ...categories.map((c) => page("/category/" + c.slug, 0.8, "weekly", latest)),
    ...products.map((p) => page("/products/" + p.slug, 0.7, "weekly", p.addedAt, p.image ? [p.image.src] : undefined)),
    ...guides.map((g) => page("/guides/" + g.slug, 0.7, "monthly")),
    page("/llms.txt", 0.3, "weekly"),
    page("/disclosure", 0.3, "yearly"),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
