import Link from "next/link";
import type { Guide } from "@/data/guides";
import { ArrowIcon, BookIcon } from "./Icons";

const tagStyle: Record<Guide["tag"], string> = {
  "Trail checklist": "bg-forest-mist",
  "Packing list": "bg-butter",
  "Everyday care": "bg-sky",
  "Sizing guide": "bg-blush",
};

/** Friendly guide cards: packing checklists, car prep, sizing and cleaning. */
export default function GuideIndex({ guides }: { guides: Guide[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {guides.map((g) => (
        <li key={g.slug}>
          <Link
            href={"/guides/" + g.slug}
            className="group flex h-full flex-col rounded-blob border-2 border-coal bg-paper p-6 shadow-pop transition-all hover:-translate-y-1 hover:shadow-pop-trail"
          >
            <div className="flex items-center justify-between gap-3">
              <span className={"rounded-full border border-coal/25 px-3 py-1 text-xs font-bold text-coal " + tagStyle[g.tag]}>{g.tag}</span>
              <span className="flex items-center gap-1 text-xs font-bold text-ink-soft">
                <BookIcon className="h-4 w-4" /> {g.readMinutes} min
              </span>
            </div>
            <h3 className="mt-4 font-display text-2xl font-semibold leading-tight text-coal group-hover:text-trail-deep">{g.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{g.excerpt}</p>
            <span className="mt-auto inline-flex items-center gap-2 pt-5 font-display font-semibold text-forest">
              Read the guide <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
