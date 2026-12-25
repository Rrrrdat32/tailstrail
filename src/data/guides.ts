export type GuideSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
};

export type Guide = {
  slug: string;
  title: string;
  excerpt: string;
  tag: "Trail checklist" | "Packing list" | "Everyday care";
  readMinutes: number;
  publishedAt: string;
  sections: GuideSection[];
  relatedProducts: string[];
};

export const guides: Guide[] = [
  {
    slug: "weekend-hiking-checklist-for-dogs",
    title: "The Weekend Hiking Checklist for Dogs",
    excerpt:
      "Everything worth packing for a day on the trail with your dog, from the harness check at the car to the towel waiting for the drive home.",
    tag: "Trail checklist",
    readMinutes: 6,
    publishedAt: "2026-12-25",
    sections: [
      {
        heading: "Start with the trail, not the gear",
        paragraphs: [
          "Before you pack, read the trail notes. Check whether dogs are allowed, whether leashes are required, how much shade there is and where water can be found. A short, shaded loop and an exposed ridge walk need very different kit.",
          "Match the distance to what your dog already does on a normal week. Build up gradually, and turn back early if the day is hotter than expected.",
        ],
      },
      {
        heading: "The core kit",
        paragraphs: ["These are the items we pack for every hike, however short."],
        list: [
          "A well-fitted harness with a grab handle, checked at the car",
          "A standard leash, or a hands-free leash if you like to move fast",
          "Two collapsible bowls: one for water, one for snacks",
          "More water than you think you need, for both of you",
          "Small, soft training treats for recall and good manners",
          "Poop bags, plus a spare bag to carry them out",
          "Grooming wipes for paws and coat at the end of the walk",
        ],
      },
      {
        heading: "Fit check before you set off",
        paragraphs: [
          "You should be able to slide two fingers under every strap of the harness, and it should not rub behind the front legs. Clip the leash on before you open the car door, so nobody bolts toward the trailhead.",
        ],
      },
      {
        heading: "On the trail",
        paragraphs: [
          "Offer water at every stop, not only when your dog looks thirsty. Keep to the path, give way to other walkers and livestock, and reward calm passing with a treat.",
          "Watch your dog rather than the clock. If they slow down, lag behind or start looking for shade, take a long break or head back.",
        ],
      },
      {
        heading: "Back at the car",
        paragraphs: [
          "Keep a quick-dry towel and a seat cover in the car, and you will not mind how muddy the trail was. A quick brush once you are home lifts out dust and loose burrs before they work their way into the coat.",
        ],
      },
    ],
    relatedProducts: [
      "reflective-no-pull-dog-harness",
      "collapsible-silicone-travel-bowls",
      "soft-bite-size-training-treats",
      "microfiber-quick-dry-pet-towel",
    ],
  },
  {
    slug: "car-travel-essentials-for-pets",
    title: "Car Travel Essentials for Dogs and Cats",
    excerpt:
      "A simple packing list and set-up for road trips with pets, so the journey is calm, clean and comfortable for everyone in the car.",
    tag: "Packing list",
    readMinutes: 5,
    publishedAt: "2026-12-25",
    sections: [
      {
        heading: "Set up the car first",
        paragraphs: [
          "A waterproof seat cover saves your upholstery from wet paws, sand and hair. Hammock-style covers also stop a dog from slipping into the footwell. For cats and small dogs, a carrier secured with the seat belt keeps everyone in place.",
          "Never let a pet ride loose on a lap or in the front seat, and never leave a pet alone in a parked car.",
        ],
      },
      {
        heading: "The packing list",
        paragraphs: ["Keep these in one bag so nothing gets left behind."],
        list: [
          "Seat cover or secured carrier",
          "Leash and harness, clipped on before doors open",
          "Collapsible bowls and a full water bottle",
          "Their usual food and a few favourite treats",
          "A familiar blanket or bed cover that smells like home",
          "Wipes, a towel and a hair remover roller",
          "Poop bags and a small bin bag",
        ],
      },
      {
        heading: "Plan the stops",
        paragraphs: [
          "Stop every couple of hours for a short walk, a drink and a stretch. Pick quiet laybys or parks over busy service areas, and keep the leash on: new places are full of tempting smells.",
        ],
      },
      {
        heading: "Arriving",
        paragraphs: [
          "Give your pet a few minutes to sniff and settle in a new place. Put out their bed and bowls first; familiar things in familiar spots help them relax.",
        ],
      },
    ],
    relatedProducts: [
      "waterproof-back-seat-cover",
      "soft-sided-pet-travel-carrier",
      "collapsible-silicone-travel-bowls",
      "reusable-pet-hair-remover-roller",
    ],
  },
  {
    slug: "choosing-easy-clean-home-mats",
    title: "How to Choose Easy-Clean Mats for a Pet Home",
    excerpt:
      "Door mats, bowl mats and crate mats compared: the materials that trap mud, the backings that stay put and the ones you can simply throw in the wash.",
    tag: "Everyday care",
    readMinutes: 4,
    publishedAt: "2026-12-25",
    sections: [
      {
        heading: "Start at the door",
        paragraphs: [
          "Most of the mess comes in on paws. A deep-pile chenille or microfiber mat at the door soaks up water and traps grit in the first few steps. Bigger is better: aim for a mat long enough that your pet takes at least two or three steps on it.",
        ],
      },
      {
        heading: "What to look for",
        paragraphs: ["Four things separate a good pet mat from a frustrating one."],
        list: [
          "Absorbency: chenille strands and microfiber hold far more water than flat coir",
          "Backing: rubber or silicone that grips hard floors without marking them",
          "Height: low enough for doors to swing over it",
          "Washability: machine washable, or wipe-clean for bowl mats",
        ],
      },
      {
        heading: "Under food and water bowls",
        paragraphs: [
          "Silicone bowl mats with a raised lip catch spills and kibble, and rinse clean in seconds. Pick one a few centimetres wider than the bowls on every side.",
        ],
      },
      {
        heading: "Keeping mats fresh",
        paragraphs: [
          "Shake door mats out daily and wash them weekly in wet weather. Skip fabric softener: it coats the fibres and makes them less absorbent. Let mats dry fully before putting them back down.",
        ],
      },
    ],
    relatedProducts: [
      "quick-absorb-muddy-paw-door-mat",
      "microfiber-quick-dry-pet-towel",
      "supportive-bolster-dog-bed",
    ],
  },
  {
    slug: "everyday-brushing-routine",
    title: "A Simple Everyday Brushing Routine for Dogs and Cats",
    excerpt:
      "How to fit a calm, ten-minute brushing habit into the week, keep loose hair under control and make grooming time something your pet looks forward to.",
    tag: "Everyday care",
    readMinutes: 4,
    publishedAt: "2026-12-25",
    sections: [
      {
        heading: "Why a routine helps",
        paragraphs: [
          "Regular brushing lifts loose hair before it lands on the sofa, keeps coats tidy after outdoor days and gives you a relaxed few minutes together. Short and frequent beats long and rare.",
          "This is general grooming information only. If you notice anything about your pet's skin or coat that worries you, ask your veterinarian.",
        ],
      },
      {
        heading: "Pick the right tool",
        paragraphs: ["Most homes only need two or three things."],
        list: [
          "A slicker brush for loose undercoat on most coat types",
          "A wide-tooth comb for longer coats and feathering",
          "Grooming wipes for quick clean-ups after walks",
          "A hair remover roller for the furniture afterwards",
        ],
      },
      {
        heading: "The ten-minute session",
        paragraphs: [
          "Choose a calm moment, such as after a walk. Start with gentle strokes along the back, following the direction the coat grows, then move to the sides and chest. Keep sessions short at first and reward with praise or a small treat.",
          "Stop before your pet gets restless. Ending on a good note makes the next session easier.",
        ],
      },
      {
        heading: "After outdoor days",
        paragraphs: [
          "After a hike, towel the coat dry, check for burrs or bits of plant caught in the fur, and give a quick brush once the coat is dry. Clean the brush every time so it is ready for next time.",
        ],
      },
    ],
    relatedProducts: [
      "self-cleaning-slicker-brush",
      "unscented-everyday-grooming-wipes",
      "reusable-pet-hair-remover-roller",
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
