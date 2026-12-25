import type { Metadata } from "next";
import GuideIndex from "@/components/GuideIndex";
import { PawPrint } from "@/components/PetIcons";
import { guides } from "@/data/guides";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Guides for Dog & Cat Parents",
  description: "Friendly, practical guides for life with dogs and cats: packing checklists, car ride prep, sizing and cleaning guides.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <>
      <header className="paw-scatter border-b-2 border-coal bg-blush">
        <div className="mx-auto max-w-site px-4 py-12 text-center sm:px-6 lg:px-8 lg:py-16">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-coal bg-paper px-3 py-1 text-sm font-bold text-coal">
            <PawPrint className="h-4 w-4 text-trail" /> {guides.length} editorial guides
          </span>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-5xl font-semibold leading-tight text-coal sm:text-6xl">
            Packing checklists, car ride prep &amp; sizing guides
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-ink">
            Practical, evergreen reading for walks, road trips and cozy days at home with dogs and cats.
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-site px-4 py-12 sm:px-6 lg:px-8">
        <p className="mb-8 max-w-3xl rounded-2xl border-2 border-forest/20 bg-forest-mist px-4 py-3 text-sm leading-relaxed text-forest-deep">{site.vetDisclaimer}</p>
        <GuideIndex guides={guides} />
      </div>
    </>
  );
}
