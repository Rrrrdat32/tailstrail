import type { Metadata } from "next";
import GuideIndex from "@/components/GuideIndex";
import { guides } from "@/data/guides";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Field Notes",
  description: "Evergreen field notes for life outdoors with dogs and cats: hiking checklists, car travel packing lists and everyday care tips.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <>
      <header className="grid-paper border-b-2 border-coal">
        <div className="mx-auto grid max-w-site gap-6 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:items-end lg:px-8 lg:py-16">
          <div className="lg:col-span-8">
            <p className="stencil text-trail-deep">Field notes · {guides.length} entries</p>
            <h1 className="mt-2 font-display text-6xl font-extrabold uppercase leading-none tracking-tight text-coal sm:text-7xl">
              Checklists, packing lists &amp; everyday care
            </h1>
          </div>
          <p className="text-lg leading-relaxed text-ink-soft lg:col-span-4">
            Practical, evergreen reading for walks, road trips and life at home with pets.
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-site px-4 py-12 sm:px-6 lg:px-8">
        <p className="mb-8 max-w-2xl border-l-4 border-forest bg-paper px-4 py-3 text-sm leading-relaxed text-ink-soft">{site.vetDisclaimer}</p>
        <GuideIndex guides={guides} />
      </div>
    </>
  );
}
