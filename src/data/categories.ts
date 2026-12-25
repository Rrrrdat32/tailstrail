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
};

export const categories: Category[] = [
  {
    slug: "walking-travel",
    name: "Walking & Travel",
    short: "Harnesses, leashes, carriers and trail bowls",
    description:
      "Kit for daily walks, weekend hikes and longer trips: secure harnesses, leashes that suit the way you move, carriers that travel well and bowls that fold flat in a pocket.",
    examples: ["Harnesses", "Leashes", "Travel carriers", "Collapsible bowls"],
  },
  {
    slug: "home-comfort",
    name: "Home & Comfort",
    short: "Beds, seat covers and easy-clean mats",
    description:
      "Where muddy paws come home. Supportive beds, back-seat protection for the drive to the trailhead and mats that catch the mess before it reaches the sofa.",
    examples: ["Pet beds", "Car seat covers", "Easy-clean mats"],
  },
  {
    slug: "training-play",
    name: "Training & Play",
    short: "Chew toys, puzzles and training treats",
    description:
      "Tough toys for strong chewers, puzzle games that keep busy minds working and bite-size treats that make practice sessions on the trail and at home easier.",
    examples: ["Chew toys", "Puzzle toys", "Training treats"],
  },
  {
    slug: "grooming-care",
    name: "Grooming & Care",
    short: "Brushes, wipes and quick-dry towels",
    description:
      "Everyday grooming only: brushes for loose hair, gentle wipes for after a walk and towels that dry a wet coat fast. No medical products and no health claims.",
    examples: ["Deshedding brushes", "Pet wipes", "Quick-dry towels"],
  },
  {
    slug: "editorial-guides",
    name: "Editorial Guides",
    short: "Trail checklists, packing lists and care tips",
    description:
      "Evergreen, practical reading: what to pack for a hike, how to set up the car for a road trip and simple everyday care routines. General information, never veterinary advice.",
    examples: ["Trail checklists", "Packing lists", "Everyday care tips"],
  },
];

export const productCategories = categories.filter(
  (c) => c.slug !== "editorial-guides"
) as (Category & { slug: ProductCategorySlug })[];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
