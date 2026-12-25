import Link from "next/link";
import type { Guide } from "@/data/guides";
import { ArrowIcon } from "./Icons";

/** Numbered index rows for field notes (guides). */
export default function GuideIndex({ guides }: { guides: Guide[] }) {
  return (
    <ol className="border-t-2 border-coal">
      {guides.map((g, i) => (
        <li key={g.slug} className="border-b-2 border-coal">
          <Link
            href={"/guides/" + g.slug}
            className="group grid gap-3 py-6 transition-colors hover:bg-paper sm:grid-cols-[5rem_minmax(0,1fr)_auto] sm:items-center sm:gap-6 sm:px-4"
          >
            <span className="font-display text-5xl font-extrabold leading-none text-trail">{String(i + 1).padStart(2, "0")}</span>
            <span>
              <span className="stencil text-forest">
                {g.tag} · {g.readMinutes} min read
              </span>
              <span className="mt-1 block font-display text-2xl font-bold uppercase leading-tight tracking-wide text-coal sm:text-3xl">{g.title}</span>
              <span className="mt-2 block max-w-2xl text-sm leading-relaxed text-ink-soft">{g.excerpt}</span>
            </span>
            <span className="hidden h-12 w-12 items-center justify-center border-2 border-coal transition-colors group-hover:bg-trail group-hover:text-white sm:flex">
              <ArrowIcon className="h-5 w-5" />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
