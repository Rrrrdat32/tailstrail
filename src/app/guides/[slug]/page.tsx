import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PetCard from "@/components/PetCard";
import Disclosure from "@/components/Disclosure";
import { CheckIcon } from "@/components/Icons";
import { PawPrint } from "@/components/PetIcons";
import { getGuide, guides } from "@/data/guides";
import { products } from "@/data/products";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ slug: string }> };

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.excerpt,
    alternates: { canonical: "/guides/" + guide.slug },
    openGraph: { type: "article", title: guide.title, description: guide.excerpt },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const related = guide.relatedProducts
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <article>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: guide.title,
            description: guide.excerpt,
            datePublished: guide.publishedAt,
            mainEntityOfPage: site.url + "/guides/" + guide.slug,
            author: { "@type": "Organization", name: site.name, url: site.url },
            publisher: { "@type": "Organization", name: site.name, url: site.url },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: site.url },
              { "@type": "ListItem", position: 2, name: "Guides", item: site.url + "/guides" },
              { "@type": "ListItem", position: 3, name: guide.title, item: site.url + "/guides/" + guide.slug },
            ],
          },
        ]}
      />
      <header className="paw-scatter border-b-2 border-coal bg-butter">
        <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:px-6 lg:py-16">
          <nav aria-label="Breadcrumb" className="text-sm font-bold text-ink-soft">
            <Link href="/" className="hover:text-trail-deep">
              Shop
            </Link>
            <span className="mx-2" aria-hidden="true">
              &rsaquo;
            </span>
            <Link href="/guides" className="hover:text-trail-deep">
              Guides
            </Link>
          </nav>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-coal bg-paper px-3 py-1 text-sm font-bold text-coal">
            <PawPrint className="h-4 w-4 text-trail" /> {guide.tag} &middot; {guide.readMinutes} min read
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-coal sm:text-6xl">{guide.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-ink">{guide.excerpt}</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-site gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        <aside className="lg:col-span-4">
          <div className="sticker p-5 lg:sticky lg:top-40">
            <p className="font-display text-lg font-semibold text-coal">In this guide</p>
            <ol className="mt-3 space-y-1">
              {guide.sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={"#" + slugify(s.heading)} className="flex items-start gap-3 rounded-xl px-2 py-2 text-sm hover:bg-butter">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest text-xs font-bold text-white">{i + 1}</span>
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-4 rounded-2xl bg-forest-mist px-3 py-3 text-xs leading-relaxed text-forest-deep">{site.vetDisclaimer}</p>
          </div>
        </aside>

        <div className="space-y-10 lg:col-span-8">
          {guide.sections.map((s, i) => (
            <section key={s.heading} id={slugify(s.heading)}>
              <h2 className="flex items-center gap-3 font-display text-3xl font-semibold leading-tight text-coal">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-trail text-base text-white">{i + 1}</span>
                {s.heading}
              </h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="mt-3 text-base leading-relaxed text-ink">
                  {p}
                </p>
              ))}
              {s.list && (
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {s.list.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 rounded-2xl border-2 border-coal/10 bg-paper px-3 py-2.5 text-sm leading-relaxed text-ink">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest text-white">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="gear-title" className="border-t-2 border-coal bg-paper">
          <div className="mx-auto max-w-site px-4 py-14 sm:px-6 lg:px-8">
            <h2 id="gear-title" className="font-display text-4xl font-semibold leading-tight text-coal">
              Gear mentioned in this guide
            </h2>
            <Disclosure className="mt-5 max-w-2xl" />
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <li key={p.slug}>
                  <PetCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
