"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { products } from "@/data/products";
import { getTrip, matchesPackPet, packPets, trips, type PackPet, type TripType } from "@/data/packModes";
import { usePet } from "./PetContext";
import PetCard from "./PetCard";
import Disclosure from "./Disclosure";
import { CatIcon, DogIcon, PawPrint } from "./PetIcons";
import { BrushIcon, CarIcon, CheckIcon, HomeIcon, TrailIcon } from "./Icons";

const tripIcons: Record<TripType, (p: { className?: string }) => React.ReactElement> = {
  "park-walk": TrailIcon,
  "car-trip": CarIcon,
  "home-base": HomeIcon,
  "grooming-day": BrushIcon,
};

const tripColors: Record<TripType, string> = {
  "park-walk": "bg-forest-mist",
  "car-trip": "bg-sky",
  "home-base": "bg-butter",
  "grooming-day": "bg-blush",
};

function PetGlyph({ pet, className }: { pet: PackPet; className?: string }) {
  if (pet === "dog") return <DogIcon className={className} />;
  if (pet === "cat") return <CatIcon className={className} />;
  return <PawPrint className={className} />;
}

/** "Build Your Pet's Pack": pick a pet and a trip, and the matching gear lights up. */
export default function PetPackBuilder() {
  const { pet: shopPet } = usePet();
  const [pet, setPet] = useState<PackPet>("dog");
  const [trip, setTrip] = useState<TripType>("park-walk");

  useEffect(() => {
    if (shopPet === "dog") setPet("dog");
    if (shopPet === "cat") setPet("cat");
  }, [shopPet]);

  const current = getTrip(trip) ?? trips[0];

  const { pack, rest } = useMemo(() => {
    const forPet = products.filter((p) => matchesPackPet(p, pet));
    const pack = current.picks
      .map((slug) => forPet.find((p) => p.slug === slug))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
    const rest = forPet.filter((p) => !current.picks.includes(p.slug));
    return { pack, rest };
  }, [pet, current]);

  const petLabel = packPets.find((p) => p.id === pet)?.label ?? "Pet";

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <div className="space-y-5 lg:sticky lg:top-40">
          <fieldset className="sticker p-5">
            <legend className="sr-only">Pet type</legend>
            <p className="flex items-center gap-2 font-display text-lg font-semibold text-coal">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-trail text-sm text-white">1</span>
              Who&rsquo;s coming along?
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Pet type">
              {packPets.map((p) => {
                const active = pet === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setPet(p.id)}
                    className={
                      "flex flex-col items-center gap-1.5 rounded-2xl border-2 px-2 py-3 text-sm font-bold transition-all " +
                      (active ? "border-coal bg-forest text-white shadow-pop-sm" : "border-coal/20 bg-sand hover:border-coal")
                    }
                  >
                    <PetGlyph pet={p.id} className="h-7 w-7" />
                    {p.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="sticker p-5">
            <legend className="sr-only">Trip type</legend>
            <p className="flex items-center gap-2 font-display text-lg font-semibold text-coal">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-trail text-sm text-white">2</span>
              Where are you headed?
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Trip type">
              {trips.map((t) => {
                const Icon = tripIcons[t.id];
                const active = trip === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setTrip(t.id)}
                    className={
                      "flex items-center gap-2 rounded-2xl border-2 px-3 py-3 text-left text-sm font-bold transition-all " +
                      (active ? "border-coal shadow-pop-sm " + tripColors[t.id] : "border-coal/20 bg-sand hover:border-coal")
                    }
                  >
                    <Icon className="h-5 w-5 shrink-0 text-forest" />
                    {t.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="rounded-blob border-2 border-coal bg-forest p-5 text-white shadow-pop-trail" aria-live="polite">
            <p className="text-xs font-bold uppercase tracking-wide text-butter">Your pack</p>
            <p className="mt-1 font-display text-2xl font-semibold leading-tight">
              {petLabel} &middot; {current.label}
            </p>
            <p className="mt-1 text-sm text-white/80">{current.tagline}</p>
            <ul className="mt-4 space-y-2">
              {pack.map((p) => (
                <li key={p.slug} className="flex items-start gap-2 text-sm">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-trail">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  <Link href={"/products/" + p.slug} className="underline-offset-2 hover:underline">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-white/20 pt-3 text-xs font-bold uppercase tracking-wide text-butter">Don&rsquo;t forget</p>
            <ul className="mt-2 space-y-1 text-sm text-white/85">
              {current.reminders.map((r) => (
                <li key={r} className="flex gap-2">
                  <PawPrint className="mt-1 h-3 w-3 shrink-0 text-trail" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="lg:col-span-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="font-display text-xl font-semibold text-coal">
            <span className="text-trail">{pack.length} picks</span> light up for this trip
          </p>
          <span className="chip">
            <PawPrint className="h-3.5 w-3.5 text-trail" /> Faded items are still great, just not for this trip
          </span>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {pack.map((p) => (
            <li key={p.slug}>
              <PetCard product={p} state="match" />
            </li>
          ))}
          {rest.map((p) => (
            <li key={p.slug}>
              <PetCard product={p} state="dim" />
            </li>
          ))}
        </ul>
        <Disclosure className="mt-6" />
      </div>
    </div>
  );
}
