import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import Disclosure from "@/components/Disclosure";
import { CheckIcon } from "@/components/Icons";
import { getGuide, guides } from "@/data/guides";
import { products } from "@/data/products";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ slug: string }> };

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
    <article className="mx-auto max-w-site px-4 py-12 sm:px-6 lg:px-8">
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
      <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
        <Link href="/" className="hover:text-trail">Home</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <Link href="/guides" className="hover:text-trail">Guides</Link>
      </nav>

      <header className="mx-auto mt-8 max-w-3xl text-center">
        <span className="rounded-full bg-trail-soft px-3 py-1 text-xs font-bold text-trail-deep">{guide.tag}</span>
        <h1 className="mt-4 font-display text-4xl font-black leading-tight tracking-tight text-forest sm:text-5xl">
          {guide.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{guide.excerpt}</p>
        <p className="mt-3 text-sm text-ink-soft">{guide.readMinutes} min read</p>
      </header>

      <div className="mx-auto mt-10 max-w-3xl rounded-[2rem] bg-white p-6 shadow-card ring-1 ring-forest/5 sm:p-10">
        {guide.sections.map((s) => (
          <section key={s.heading} className="mt-8 first:mt-0">
            <h2 className="font-display text-2xl font-extrabold text-forest">{s.heading}</h2>
            {s.paragraphs.map((p) => (
              <p key={p} className="mt-3 text-base leading-relaxed text-ink">
                {p}
              </p>
            ))}
            {s.list && (
              <ul className="mt-4 space-y-2.5">
                {s.list.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-base leading-relaxed text-ink">
                    <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-trail" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <p className="mt-10 rounded-2xl bg-sand px-4 py-3 text-sm leading-relaxed text-ink-soft">{site.vetDisclaimer}</p>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="gear-title" className="mt-16">
          <h2 id="gear-title" className="font-display text-2xl font-black tracking-tight text-forest">
            Gear mentioned in this guide
          </h2>
          <Disclosure className="mt-4 max-w-2xl" />
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
