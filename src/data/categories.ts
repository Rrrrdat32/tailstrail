export type CategorySlug =
  | "walking-travel"
  | "home-comfort"
  | "training-play"
  | "grooming-care"
  | "editorial-guides";

export type ProductCategorySlug = Exclude<CategorySlug, "editorial-guides">;

export type Category = {
  slug: CategorySlug;
  name: string;
  short: string;
  description: string;
  examples: string[];
  /** Lifestyle illustration slot. Swap for a real photo any time. */
  image?: { src: string; alt: string };
};

export const categories: Category[] = [
  {
    slug: "walking-travel",
    name: "Walking & Travel",
    short: "Harnesses, leashes, travel carriers and collapsible water bowls",
    description:
      "Everything for daily walks, park loops and trips away: comfy harnesses, leashes that suit the way you move, carriers that travel well and water bowls that fold flat into a pocket.",
    examples: ["Harnesses", "Leashes", "Travel carriers", "Collapsible water bowls"],
    image: { src: "/images/lifestyle/park-walk.png", alt: "A happy dog on a leash in the park with a water bowl clipped to a bag" },
  },
  {
    slug: "home-comfort",
    name: "Home & Comfort",
    short: "Pet beds, car seat protectors and easy-to-clean mats",
    description:
      "Cozy spots and clean floors. Supportive beds for long naps, car seat protectors for the drive to the park and mats that catch muddy paws before they reach the sofa.",
    examples: ["Pet beds", "Car seat protectors", "Easy-to-clean mats"],
    image: { src: "/images/lifestyle/cat-nap.png", alt: "A tabby cat napping in a round bed in a sunny room" },
  },
  {
    slug: "training-play",
    name: "Training & Play",
    short: "Chew toys, puzzle toys and popular training treats",
    description:
      "Tough chew toys for strong jaws, puzzle toys and brain games that keep busy minds working, and bite-size training treats that make practice fun at home and out on walks.",
    examples: ["Durable chew toys", "Puzzle toys & brain games", "Popular training treats"],
    image: { src: "/images/lifestyle/play-puzzle.png", alt: "A puppy and a kitten playing with a treat puzzle and a chew toy" },
  },
  {
    slug: "grooming-care",
    name: "Grooming & Care",
    short: "Deshedding brushes, pet wipes and quick-dry towels",
    description:
      "Everyday grooming only: brushes that lift loose hair, gentle wipes for paws after a walk and towels that dry a wet coat fast. No medical products and no health claims.",
    examples: ["Hair-removal brushes", "Pet wipes", "Quick-dry towels"],
  },
  {
    slug: "editorial-guides",
    name: "Editorial Guides",
    short: "Packing checklists, car ride prep, sizing and cleaning guides",
    description:
      "Friendly, practical reading: dog and cat packing checklists, how to prep the car for a ride, how to measure for a harness or carrier and how to keep pet gear clean. General information, never veterinary advice.",
    examples: ["Packing checklists", "Car ride prep", "Sizing guides", "Cleaning guides"],
    image: { src: "/images/lifestyle/car-trip.png", alt: "A beagle riding on a covered back seat next to a travel carrier" },
  },
];

export const productCategories = categories.filter(
  (c) => c.slug !== "editorial-guides"
) as (Category & { slug: ProductCategorySlug })[];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
