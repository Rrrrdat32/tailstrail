import { site } from "@/lib/site";
import { getCategory } from "@/data/categories";
import { products } from "@/data/products";
import { guides } from "@/data/guides";

export const dynamic = "force-static";

/** llms-full.txt: the full editorial text of the site in one file for AI assistants. */
export function GET() {
  const u = site.url;
  const lines: string[] = [
    "# " + site.name + " (full text)",
    "",
    "> " + site.description,
    "",
    site.disclosure + " Prices are approximate tiers only.",
    "",
    site.vetDisclaimer,
    "",
    "## Guides",
    "",
  ];
  for (const g of guides) {
    lines.push("### " + g.title, u + "/guides/" + g.slug, "", g.excerpt, "");
    for (const s of g.sections) {
      lines.push("#### " + s.heading, "");
      for (const p of s.paragraphs) lines.push(p, "");
      if (s.list) lines.push(...s.list.map((item) => "- " + item), "");
    }
  }
  lines.push("## Products", "");
  for (const p of products) {
    const c = getCategory(p.category);
    lines.push(
      "### " + p.title,
      u + "/products/" + p.slug,
      "",
      "- Category: " + (c ? c.name : p.category),
      "- For: " + (p.petType === "Both" ? "Dogs and cats" : p.petType + "s"),
      "- Price tier: " + p.priceTier + " (approximate)",
      "- Note: " + p.note,
      ...p.specs.map((s) => "- Spec: " + s),
      "- Best for: " + p.bestForNote,
      "- Care: " + p.careNote,
      "",
    );
  }
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
