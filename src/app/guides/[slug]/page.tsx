import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import GearTag from "@/components/GearTag";
import Disclosure from "@/components/Disclosure";
import { CheckIcon } from "@/components/Icons";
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
      <header className="grid-paper border-b-2 border-coal">
        <div className="mx-auto max-w-site px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <nav aria-label="Breadcrumb" className="stencil text-ink-soft">
            <Link href="/" className="hover:text-trail-deep">
              Trailhead
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <Link href="/guides" className="hover:text-trail-deep">
              Field notes
            </Link>
          </nav>
          <p className="stencil mt-6 inline-block bg-coal px-2 py-1 text-sand">
            {guide.tag} · {guide.readMinutes} min read
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-5xl font-extrabold uppercase leading-[0.92] tracking-tight text-coal sm:text-7xl">{guide.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{guide.excerpt}</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-site gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        <aside className="lg:col-span-4">
          <div className="border-2 border-coal bg-paper lg:sticky lg:top-36">
            <p className="stencil border-b-2 border-coal px-4 py-3 text-ink-soft">On this trail</p>
            <ol className="p-2">
              {guide.sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={"#" + slugify(s.heading)} className="grid grid-cols-[2rem_minmax(0,1fr)] px-2 py-2 text-sm hover:bg-sand">
                    <span className="font-mono text-xs font-semibold text-trail-deep">{String(i + 1).padStart(2, "0")}</span>
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
            <p className="border-t border-line px-4 py-3 text-xs leading-relaxed text-ink-soft">{site.vetDisclaimer}</p>
          </div>
        </aside>

        <div className="lg:col-span-8">
          {guide.sections.map((s, i) => (
            <section key={s.heading} id={slugify(s.heading)} className="border-b-2 border-coal py-8 first:pt-0">
              <h2 className="flex items-baseline gap-3 font-display text-3xl font-bold uppercase leading-tight tracking-wide text-coal">
                <span className="font-mono text-sm text-trail-deep">{String(i + 1).padStart(2, "0")}</span>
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
                    <li key={item} className="flex items-start gap-2.5 border border-line bg-paper px-3 py-2.5 text-sm leading-relaxed text-ink">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border-2 border-forest text-forest">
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
        <section aria-labelledby="gear-title" className="border-t-2 border-coal bg-sand-deep">
          <div className="mx-auto max-w-site px-4 py-14 sm:px-6 lg:px-8">
            <p className="stencil text-trail-deep">Packed for this note</p>
            <h2 id="gear-title" className="mt-2 font-display text-4xl font-extrabold uppercase leading-none tracking-tight text-coal sm:text-5xl">
              Gear mentioned here
            </h2>
            <Disclosure className="mt-5 max-w-2xl" />
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p, i) => (
                <li key={p.slug}>
                  <GearTag product={p} index={i} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
