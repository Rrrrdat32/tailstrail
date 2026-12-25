// TailsTrail field ratings: our own general packing guide for each pick, not
// manufacturer specifications. Keyed by product slug from products.ts.

export type WeightClass = "Featherweight" | "Light" | "Mid" | "Bulky";
export type PetSize = "XS" | "S" | "M" | "L" | "XL";

export type FieldSpec = {
  weight: WeightClass;
  /** 1 to 5. 0 means a consumable item (treats, wipes) where durability does not apply. */
  durability: 0 | 1 | 2 | 3 | 4 | 5;
  packability: string[];
  sizes: PetSize[];
};

export const weightScale: WeightClass[] = ["Featherweight", "Light", "Mid", "Bulky"];
export const petSizes: PetSize[] = ["XS", "S", "M", "L", "XL"];

const ALL: PetSize[] = ["XS", "S", "M", "L", "XL"];

export const fieldSpecs: Record<string, FieldSpec> = {
  "reflective-no-pull-dog-harness": { weight: "Light", durability: 4, packability: ["Wear-on", "Reflective"], sizes: ["S", "M", "L", "XL"] },
  "hands-free-bungee-running-leash": { weight: "Light", durability: 4, packability: ["Waist-worn", "Hands-free"], sizes: ["S", "M", "L"] },
  "collapsible-silicone-travel-bowls": { weight: "Featherweight", durability: 4, packability: ["Folds flat", "Clip-on"], sizes: ALL },
  "soft-sided-pet-travel-carrier": { weight: "Mid", durability: 3, packability: ["Folds flat", "Shoulder strap"], sizes: ["XS", "S"] },
  "supportive-bolster-dog-bed": { weight: "Bulky", durability: 4, packability: ["Stays home"], sizes: ["S", "M", "L", "XL"] },
  "waterproof-back-seat-cover": { weight: "Mid", durability: 4, packability: ["Rolls up", "Lives in the car"], sizes: ALL },
  "quick-absorb-muddy-paw-door-mat": { weight: "Mid", durability: 3, packability: ["Stays home", "Machine wash"], sizes: ALL },
  "round-plush-cat-bed": { weight: "Mid", durability: 3, packability: ["Stays home", "Machine wash"], sizes: ["XS", "S"] },
  "durable-rubber-chew-toy": { weight: "Light", durability: 5, packability: ["Pocketable"], sizes: ["S", "M", "L", "XL"] },
  "sliding-treat-puzzle-board": { weight: "Mid", durability: 3, packability: ["Stays home"], sizes: ["XS", "S", "M", "L"] },
  "soft-bite-size-training-treats": { weight: "Featherweight", durability: 0, packability: ["Pocketable", "Resealable"], sizes: ALL },
  "feather-wand-cat-toy": { weight: "Featherweight", durability: 2, packability: ["Stores flat"], sizes: ["XS", "S"] },
  "self-cleaning-slicker-brush": { weight: "Light", durability: 4, packability: ["Glovebox size"], sizes: ALL },
  "reusable-pet-hair-remover-roller": { weight: "Light", durability: 4, packability: ["Glovebox size", "No refills"], sizes: ALL },
  "unscented-everyday-grooming-wipes": { weight: "Light", durability: 0, packability: ["Glovebox size", "Resealable"], sizes: ALL },
  "microfiber-quick-dry-pet-towel": { weight: "Light", durability: 4, packability: ["Packs small", "Quick-dry"], sizes: ["S", "M", "L", "XL"] },
};

const fallback: FieldSpec = { weight: "Mid", durability: 3, packability: [], sizes: ALL };

export function getFieldSpec(slug: string): FieldSpec {
  return fieldSpecs[slug] ?? fallback;
}

export function weightLevel(weight: WeightClass): number {
  return weightScale.indexOf(weight) + 1;
}

export type SizeTag = "Small" | "Medium" | "Large" | "Cat-Friendly";
export const sizeTagOrder: SizeTag[] = ["Small", "Medium", "Large", "Cat-Friendly"];

/** Shopper-friendly size tags for the cards: dog sizes plus a cat-friendly flag. */
export function sizeTags(slug: string, petType: "Dog" | "Cat" | "Both"): SizeTag[] {
  const sizes = getFieldSpec(slug).sizes;
  const tags: SizeTag[] = [];
  if (petType !== "Cat") {
    if (sizes.includes("XS") || sizes.includes("S")) tags.push("Small");
    if (sizes.includes("M")) tags.push("Medium");
    if (sizes.includes("L") || sizes.includes("XL")) tags.push("Large");
  }
  if (petType !== "Dog") tags.push("Cat-Friendly");
  return tags;
}
