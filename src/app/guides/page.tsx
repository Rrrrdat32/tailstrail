import type { Metadata } from "next";
import GuideCard from "@/components/GuideCard";
import SectionHeading from "@/components/SectionHeading";
import { guides } from "@/data/guides";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Trail Guides",
  description: "Evergreen guides for life outdoors with dogs and cats: hiking checklists, car travel packing lists and everyday care tips.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-site px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Editorial guides"
        title="Trail checklists, packing lists and everyday care tips"
        intro="Practical, evergreen reading for walks, road trips and life at home with pets."
      />
      <p className="mt-4 max-w-2xl rounded-2xl bg-white px-4 py-3 text-sm leading-relaxed text-ink-soft ring-1 ring-forest/10">
        {site.vetDisclaimer}
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {guides.map((g) => (
          <GuideCard key={g.slug} guide={g} />
        ))}
      </div>
    </div>
  );
}
