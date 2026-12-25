// Pet switcher and "Build Your Pet's Pack" data. Curated by hand: no live
// product data, no scraping. Product slugs come from products.ts.
import type { Product } from "./products";

export type PetFilter = "all" | "dog" | "cat" | "trail";

export const petFilters: { id: PetFilter; label: string; hint: string }[] = [
  { id: "all", label: "All Pets", hint: "Everything in the shop" },
  { id: "dog", label: "Dogs", hint: "Picks for dogs of every size" },
  { id: "cat", label: "Cats", hint: "Cat-friendly picks" },
  { id: "trail", label: "Trail & Travel", hint: "Walks, hikes and car rides" },
];

export function isPetFilter(value: unknown): value is PetFilter {
  return value === "all" || value === "dog" || value === "cat" || value === "trail";
}

/** Does a product belong on the shelf for the chosen pet filter? */
export function matchesPet(product: Product, filter: PetFilter): boolean {
  if (filter === "dog") return product.petType === "Dog" || product.petType === "Both";
  if (filter === "cat") return product.petType === "Cat" || product.petType === "Both";
  if (filter === "trail")
    return product.category === "walking-travel" || product.bestFor.includes("Hiking") || product.bestFor.includes("Car rides");
  return true;
}

export type PackPet = "dog" | "cat" | "both";

export const packPets: { id: PackPet; label: string }[] = [
  { id: "dog", label: "Dog" },
  { id: "cat", label: "Cat" },
  { id: "both", label: "Dog & Cat" },
];

export type TripType = "park-walk" | "car-trip" | "home-base" | "grooming-day";

export type Trip = {
  id: TripType;
  label: string;
  tagline: string;
  /** Product slugs that belong in this pack, in packing order. */
  picks: string[];
  /** Free extras worth remembering, not products. */
  reminders: string[];
};

export const trips: Trip[] = [
  {
    id: "park-walk",
    label: "Park Walk",
    tagline: "Leash on, water packed, treats in the pocket.",
    picks: [
      "reflective-no-pull-dog-harness",
      "hands-free-bungee-running-leash",
      "collapsible-silicone-travel-bowls",
      "soft-bite-size-training-treats",
      "durable-rubber-chew-toy",
      "unscented-everyday-grooming-wipes",
    ],
    reminders: ["Water for both of you", "Poop bags", "ID tag on the collar"],
  },
  {
    id: "car-trip",
    label: "Car Trip",
    tagline: "A clean back seat and a calm ride.",
    picks: [
      "waterproof-back-seat-cover",
      "soft-sided-pet-travel-carrier",
      "collapsible-silicone-travel-bowls",
      "soft-bite-size-training-treats",
      "reusable-pet-hair-remover-roller",
      "microfiber-quick-dry-pet-towel",
      "unscented-everyday-grooming-wipes",
    ],
    reminders: ["Plan stops every couple of hours", "Never leave pets alone in a parked car", "A familiar blanket"],
  },
  {
    id: "home-base",
    label: "Home Base",
    tagline: "Cozy naps, clean floors, busy brains.",
    picks: [
      "supportive-bolster-dog-bed",
      "round-plush-cat-bed",
      "quick-absorb-muddy-paw-door-mat",
      "sliding-treat-puzzle-board",
      "feather-wand-cat-toy",
      "durable-rubber-chew-toy",
    ],
    reminders: ["A quiet corner for the bed", "Rotate toys each week"],
  },
  {
    id: "grooming-day",
    label: "Grooming Day",
    tagline: "Brush, wipe, dry, reward.",
    picks: [
      "self-cleaning-slicker-brush",
      "unscented-everyday-grooming-wipes",
      "microfiber-quick-dry-pet-towel",
      "reusable-pet-hair-remover-roller",
      "quick-absorb-muddy-paw-door-mat",
      "soft-bite-size-training-treats",
    ],
    reminders: ["Keep sessions short and calm", "Everyday grooming only: ask a vet about anything health related"],
  },
];

export function getTrip(id: string): Trip | undefined {
  return trips.find((t) => t.id === id);
}

export function matchesPackPet(product: Product, pet: PackPet): boolean {
  if (pet === "dog") return product.petType === "Dog" || product.petType === "Both";
  if (pet === "cat") return product.petType === "Cat" || product.petType === "Both";
  return true;
}
