import type { Product } from "./products";

export type PackModeId = "day-hike" | "road-trip" | "home-base" | "grooming";
export type KitSlotId = "carry" | "hydration" | "car" | "cleanup";

export type KitSlot = {
  id: KitSlotId;
  label: string;
  hint: string;
  /** Product slugs that can fill this slot, in the order the Swap button cycles them. */
  options: string[];
};

export type PackMode = {
  id: PackModeId;
  label: string;
  conditions: string;
  brief: string;
  picks: Record<KitSlotId, string>;
  matches: (product: Product) => boolean;
};

export const kitSlots: KitSlot[] = [
  {
    id: "carry",
    label: "Leash & harness",
    hint: "How you stay connected",
    options: ["reflective-no-pull-dog-harness", "hands-free-bungee-running-leash", "soft-sided-pet-travel-carrier"],
  },
  {
    id: "hydration",
    label: "Hydration & fuel",
    hint: "Water and rewards on the move",
    options: ["collapsible-silicone-travel-bowls", "soft-bite-size-training-treats"],
  },
  {
    id: "car",
    label: "Car protection",
    hint: "Where the mud ends up",
    options: ["waterproof-back-seat-cover", "quick-absorb-muddy-paw-door-mat", "reusable-pet-hair-remover-roller"],
  },
  {
    id: "cleanup",
    label: "Cleanup",
    hint: "Before anyone reaches the sofa",
    options: ["unscented-everyday-grooming-wipes", "microfiber-quick-dry-pet-towel", "self-cleaning-slicker-brush"],
  },
];

export const packModes: PackMode[] = [
  {
    id: "day-hike",
    label: "Day Hike",
    conditions: "Trail · 2 to 6 hours · mixed weather",
    brief: "Light kit for a few hours on the trail: a secure harness, water at every stop and a wipe-down at the car.",
    picks: {
      carry: "reflective-no-pull-dog-harness",
      hydration: "collapsible-silicone-travel-bowls",
      car: "waterproof-back-seat-cover",
      cleanup: "unscented-everyday-grooming-wipes",
    },
    matches: (p) => p.bestFor.includes("Hiking"),
  },
  {
    id: "road-trip",
    label: "Road Trip",
    conditions: "Car · long drive · rest stops",
    brief: "Set up the back seat, keep water within reach and carry small pets safely between stops.",
    picks: {
      carry: "soft-sided-pet-travel-carrier",
      hydration: "collapsible-silicone-travel-bowls",
      car: "waterproof-back-seat-cover",
      cleanup: "reusable-pet-hair-remover-roller",
    },
    matches: (p) => p.bestFor.includes("Car rides"),
  },
  {
    id: "home-base",
    label: "Home Base",
    conditions: "Indoors · rest days · rainy weather",
    brief: "Where muddy paws come home: a mat at the door, rewards for calm behaviour and a quick brush once the coat is dry.",
    picks: {
      carry: "reflective-no-pull-dog-harness",
      hydration: "soft-bite-size-training-treats",
      car: "quick-absorb-muddy-paw-door-mat",
      cleanup: "self-cleaning-slicker-brush",
    },
    matches: (p) => p.bestFor.includes("Home"),
  },
  {
    id: "grooming",
    label: "Grooming",
    conditions: "Everyday grooming · after the walk",
    brief: "Everyday grooming only: lift loose hair, dry a wet coat and keep seats clear. No medical products and no health claims.",
    picks: {
      carry: "reflective-no-pull-dog-harness",
      hydration: "collapsible-silicone-travel-bowls",
      car: "reusable-pet-hair-remover-roller",
      cleanup: "microfiber-quick-dry-pet-towel",
    },
    matches: (p) => p.category === "grooming-care",
  },
];

export function isPackModeId(value: string): value is PackModeId {
  return packModes.some((m) => m.id === value);
}

export function getPackMode(id: PackModeId): PackMode {
  return packModes.find((m) => m.id === id) ?? packModes[0];
}
