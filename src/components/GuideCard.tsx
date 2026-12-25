import Link from "next/link";
import type { Guide } from "@/data/guides";
import { ArrowIcon } from "./Icons";

export default function GuideCard({ guide }: { guide: Guide }) {
  return (
    <article className="group relative flex h-full flex-col rounded-3xl bg-white p-6 shadow-card ring-1 ring-forest/5 transition-all hover:-translate-y-1 hover:shadow-lift">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-trail-soft px-3 py-1 text-xs font-bold text-trail-deep">{guide.tag}</span>
        <span className="text-xs font-semibold text-ink-soft">{guide.readMinutes} min read</span>
      </div>
      <h3 className="mt-4 font-display text-xl font-extrabold leading-snug text-forest">
        <Link href={"/guides/" + guide.slug} className="after:absolute after:inset-0 focus:outline-none focus-visible:underline">
          {guide.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{guide.excerpt}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-trail">
        Read the guide <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </article>
  );
}
