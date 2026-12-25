import { site } from "@/lib/site";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { guides } from "@/data/guides";

export const dynamic = "force-static";

/** llms.txt: a plain map of the site for AI assistants (https://llmstxt.org). */
export function GET() {
  const u = site.url;
  const lines = [
    "# " + site.name,
    "",
    "> " + site.description,
    "",
    site.name + " is an editorial pet gear guide for dogs and cats, part of " + site.parent.name + ". Product pages link to Amazon. " + site.disclosure + " Prices are shown as approximate tiers only.",
    "",
    site.vetDisclaimer,
    "",
    "## Categories",
    ...categories.map((c) => "- [" + c.name + "](" + u + "/category/" + c.slug + "): " + c.short),
    "",
    "## Guides",
    ...guides.map((g) => "- [" + g.title + "](" + u + "/guides/" + g.slug + "): " + g.excerpt),
    "",
    "## Products",
    ...products.map((p) => "- [" + p.title + "](" + u + "/products/" + p.slug + "): " + p.note),
    "",
    "## About",
    "- [Affiliate disclosure](" + u + "/disclosure)",
    "- [Privacy policy](" + u + "/privacy)",
    "- [Terms](" + u + "/terms)",
    "",
    "## Optional",
    "- [Full text of every guide and product note](" + u + "/llms-full.txt)",
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
