import type { ProductCategorySlug } from "./categories";

export type PetType = "Dog" | "Cat" | "Both";
export type PriceTier = "Under $15" | "Under $30" | "Under $60" | "$60+";
export type Badge = "Trail Pick" | "Editor's Choice" | "Easy Clean";
export type BestFor = "Hiking" | "Car rides" | "Home" | "Training";

export type Product = {
  slug: string;
  title: string;
  category: ProductCategorySlug;
  petType: PetType;
  priceTier: PriceTier;
  badge?: Badge;
  /** One or two practical sentences shown on the card. */
  note: string;
  /** Short spec lines for the detail page. */
  specs: string[];
  bestFor: BestFor[];
  bestForNote: string;
  /** Everyday care of the item itself. Never medical advice. */
  careNote: string;
  /**
   * Paste the full Amazon SiteStripe link here (https://link.amazon/..., https://amzn.to/... or
   * https://www.amazon.com/...). Leave "" until you have it: the button
   * shows a "link coming soon" state instead.
   */
  amazonUrl: string;
  image?: { src: string; alt: string };
  featured?: boolean;
  addedAt: string;
};

export const priceTierOrder: PriceTier[] = ["Under $15", "Under $30", "Under $60", "$60+"];

export const products: Product[] = [
  // Walking & Travel
  {
    slug: "reflective-no-pull-dog-harness",
    title: "PHOEPET No-Pull Reflective Dog Harness with Front Clip & Handle",
    category: "walking-travel",
    petType: "Dog",
    priceTier: "Under $30",
    badge: "Trail Pick",
    note: "Three buckles mean it goes on and off without slipping over your dog's head, and the front clip takes the edge off pulling on busy walks.",
    specs: [
      "3 buckles (lockable neck buckle, two at the chest): no over-the-head fitting",
      "2 sturdy metal leash rings: front clip to reduce pulling, back ring for everyday walks",
      "Reflective material for early mornings and after-dark walks",
      "Soft top handle for close control and lifting into the car",
      "Available in XS to XL and 12 colours",
    ],
    bestFor: ["Hiking", "Training"],
    bestForNote: "A great everyday harness for dogs that pull or wriggle out of fiddly over-the-head designs, from the school run to woodland trails.",
    careNote: "Hand wash in cool water and air dry. Re-check the fit at each buckle every few weeks, especially for growing dogs.",
    amazonUrl: "https://link.amazon/B0aAoRG8D",
    image: {
      src: "/images/products/phoepet-no-pull-dog-harness-pink.png",
      alt: "PHOEPET pink no-pull dog harness with reflective straps, front clip and top handle",
    },
    featured: true,
    addedAt: "2026-12-26",
  },
  {
    slug: "tug-retractable-dog-leash-16ft",
    title: "TUG Retractable Dog Leash, 16 ft Tangle-Free Tape",
    category: "walking-travel",
    petType: "Dog",
    priceTier: "Under $30",
    note: "A 16 ft tape that reels in smoothly from any angle, with a thumb lock to hold your dog close in a second when the path narrows.",
    specs: [
      "16 ft tape with 360° tangle-free retraction",
      "Quick thumb lock and release",
      "Ergonomic anti-slip handle for long walks",
      "Heavy-duty internal coil for consistent recoil",
      "Sizes: Small (under 35 lbs), Medium (under 55 lbs), Large (under 110 lbs)",
    ],
    bestFor: ["Hiking"],
    bestForNote: "Best for open parks, beaches and quiet trails where your dog can sniff around while you keep a steady hand on the lock.",
    careNote: "Wipe the tape clean and let it dry before retracting. Not for dogs that chew leashes; check the tape for wear regularly.",
    amazonUrl: "https://link.amazon/A07zDEJKH",
    image: {
      src: "/images/products/tug-retractable-dog-leash-white.png",
      alt: "White TUG retractable dog leash with black anti-slip handle",
    },
    addedAt: "2026-12-26",
  },
  {
    slug: "fuyec-3-in-1-dog-water-bottle",
    title: "FUYEC 34oz 3-in-1 Dog Water Bottle with 2 Detachable Bowls",
    category: "walking-travel",
    petType: "Dog",
    priceTier: "Under $30",
    note: "One stainless flask carries water and snacks, and the two bowls screw off the base so your dog can drink and eat at every stop.",
    specs: [
      "34 oz stainless steel water flask with carry handle",
      "2 detachable stainless bowls for water and food",
      "Leak-proof design for packs and car rides",
      "Available in green, pink and sky blue",
    ],
    bestFor: ["Hiking", "Car rides"],
    bestForNote: "Made for long walks, park days and hikes where you want water and a meal in one bottle, without loose bowls rattling in your bag.",
    careNote: "Rinse the flask and bowls after each trip and let them dry fully, apart, before reassembling.",
    amazonUrl: "https://link.amazon/B02aXVupI",
    image: {
      src: "/images/products/fuyec-3-in-1-dog-water-bottle-green.png",
      alt: "Green FUYEC 3-in-1 dog water bottle with two stainless steel bowls for water and food",
    },
    addedAt: "2026-12-26",
  },
  {
    slug: "axearte-dog-sling-carrier",
    title: "AXEARTE Hands-Free Dog & Cat Sling Carrier (5–16 lbs)",
    category: "walking-travel",
    petType: "Both",
    priceTier: "Under $30",
    note: "A soft over-the-shoulder sling that keeps small dogs and cats close on walks, errands and travel days, handy for pets that tire easily or are recovering.",
    specs: [
      "Fits small dogs and cats roughly 5–16 lbs",
      "Built-in safety hook clips to collar or harness",
      "Soft, breathable cotton-blend fabric",
      "Wide ergonomic shoulder strap",
      "Large front pocket for keys, phone and treats",
      "Several colours, with adjustable-strap versions",
    ],
    bestFor: ["Car rides", "Home"],
    bestForNote: "Best for toy breeds like Chihuahuas, Yorkies, Maltese and Pomeranians on city walks, shopping trips and commutes.",
    careNote: "Always clip the safety hook to a harness, keep sessions short in hot weather, and check the strap before each use.",
    amazonUrl: "https://link.amazon/B01AZpMQi",
    image: {
      src: "/images/products/axearte-dog-sling-carrier-grey-ripple.png",
      alt: "AXEARTE grey ripple sling carrier worn with a small puppy inside",
    },
    addedAt: "2026-12-26",
  },
  {
    slug: "wultek-double-pet-stroller",
    title: "Wultek Foldable Double Pet Stroller for 2 Dogs or Cats",
    category: "walking-travel",
    petType: "Both",
    priceTier: "$60+",
    note: "A two-level stroller that carries two small to medium pets at once, so a pair of cats or dogs can join longer walks, park days and errands without tiring out.",
    specs: [
      "Two separate mesh compartments, upper and lower",
      "Tear-resistant fabric with zip-open ventilation panels",
      "4 wheels with locks for parking",
      "Folds flat for the car boot or storage",
      "Padded handlebar with a cup and phone tray",
    ],
    bestFor: ["Hiking", "Car rides"],
    bestForNote: "Best for two-pet homes, senior or recovering pets, and small breeds that cannot keep up on long walks.",
    careNote: "Lock the wheels before loading, keep each pet's leash clipped inside, and wipe the mesh down after muddy outings.",
    amazonUrl: "https://link.amazon/B0f7RZmWv",
    image: {
      src: "/images/products/wultek-double-pet-stroller-black.png",
      alt: "Black Wultek double pet stroller with a puppy on top and a kitten below",
    },
    addedAt: "2026-12-26",
  },
  {
    slug: "cibaabo-dog-water-bottle-food-container",
    title: "Cibaabo Portable Dog Water Bottle with Food Container & Filter",
    category: "walking-travel",
    petType: "Dog",
    priceTier: "Under $15",
    badge: "Trail Pick",
    note: "Water and a snack in one bottle: a flip-down bowl for drinks and a clip-on 100g treat chamber, so a walk or a hike needs one thing in the bag instead of two.",
    specs: [
      "Built-in 100g food or treat container",
      "10oz (300ml) or 19oz (550ml) sizes",
      "Carbon filter for cleaner water",
      "Leak-proof lock, one-hand operation",
      "Unused water flows back into the bottle",
      "Food-grade, BPA-free ABS+PC; dishwasher safe",
    ],
    bestFor: ["Hiking", "Car rides", "Training"],
    bestForNote: "Pick the 10oz for puppies and short walks, the 19oz for large dogs on hikes, beach days and camping.",
    careNote: "Turn the lock back after every drink to stop leaks, and replace the carbon filter now and then.",
    amazonUrl: "https://link.amazon/B0fbS3k2K",
    image: {
      src: "/images/products/cibaabo-dog-water-bottle-food-container-blue.png",
      alt: "Blue Cibaabo dog water bottle with kibble in the top container, a dog drinking from it and the colour range",
    },
    addedAt: "2026-12-26",
  },
  {
    slug: "hands-free-bungee-running-leash",
    title: "Hands-Free Bungee Running Leash",
    category: "walking-travel",
    petType: "Dog",
    priceTier: "Under $30",
    note: "Clips around your waist so your hands stay free for poles, a map or a coffee, with a stretch section that softens sudden tugs.",
    specs: [
      "Adjustable waist belt with quick-release buckle",
      "Shock-absorbing bungee section",
      "Two padded traffic handles",
      "Reflective stitching along the length",
    ],
    bestFor: ["Hiking"],
    bestForNote: "Made for runners, canicross beginners and hikers who like a hands-free walk.",
    careNote: "Rinse off mud after use and let it dry fully before coiling it away.",
    amazonUrl: "",
    addedAt: "2026-12-25",
  },
  {
    slug: "collapsible-silicone-travel-bowls",
    title: "Collapsible Silicone Travel Bowls (2-Pack)",
    category: "walking-travel",
    petType: "Both",
    priceTier: "Under $15",
    badge: "Easy Clean",
    note: "Fold flat to the size of a coaster and clip to a pack, so water and snacks are ready at every rest stop.",
    specs: [
      "Food-grade silicone with a rigid rim",
      "Folds flat for pockets and day packs",
      "Carabiner clip included",
      "Two bowls: one for water, one for food",
    ],
    bestFor: ["Hiking", "Car rides"],
    bestForNote: "A trail staple for day hikes, road trips and long park afternoons.",
    careNote: "Top-rack dishwasher safe. Dry before folding to keep it fresh.",
    amazonUrl: "",
    addedAt: "2026-12-25",
  },
  {
    slug: "soft-sided-pet-travel-carrier",
    title: "Soft-Sided Pet Travel Carrier",
    category: "walking-travel",
    petType: "Cat",
    priceTier: "Under $60",
    note: "Mesh panels on three sides for airflow and a view, with a padded shoulder strap and a seat-belt loop for the car.",
    specs: [
      "Top and side zip openings",
      "Removable, washable fleece pad",
      "Seat-belt strap loop",
      "Folds flat for storage",
    ],
    bestFor: ["Car rides"],
    bestForNote: "Good for cats and small dogs on car journeys and short trips.",
    careNote: "Wipe the frame with a damp cloth and machine wash the pad on a gentle cycle.",
    amazonUrl: "",
    addedAt: "2026-12-25",
  },

  // Home & Comfort
  {
    slug: "supportive-bolster-dog-bed",
    title: "Supportive Foam Bolster Dog Bed",
    category: "home-comfort",
    petType: "Dog",
    priceTier: "$60+",
    badge: "Editor's Choice",
    note: "A firm foam base with raised sides to lean on, and a cover that zips off for washing after muddy weekends.",
    specs: [
      "Foam base with bolstered sides",
      "Removable, machine-washable cover",
      "Non-slip underside",
      "Several sizes from small to extra large",
    ],
    bestFor: ["Home"],
    bestForNote: "A comfortable recovery spot after a long day outdoors.",
    careNote: "Vacuum weekly and wash the cover cold. Let it dry completely before refitting.",
    amazonUrl: "",
    featured: true,
    addedAt: "2026-12-25",
  },
  {
    slug: "waterproof-back-seat-cover",
    title: "Waterproof Back Seat Cover with Mesh Window",
    category: "home-comfort",
    petType: "Dog",
    priceTier: "Under $60",
    badge: "Trail Pick",
    note: "A hammock-style cover that keeps wet paws and sand off the seats, with a mesh window so your dog can still see you.",
    specs: [
      "Waterproof, scratch-resistant layer",
      "Hammock or bench-seat setup",
      "Seat-belt openings and headrest straps",
      "Mesh viewing window",
    ],
    bestFor: ["Car rides", "Hiking"],
    bestForNote: "Made for the drive home from the beach, the lake or a muddy trailhead.",
    careNote: "Shake out, then wipe or hose down. Air dry rather than tumble dry.",
    amazonUrl: "",
    addedAt: "2026-12-25",
  },
  {
    slug: "quick-absorb-muddy-paw-door-mat",
    title: "Quick-Absorb Muddy Paw Door Mat",
    category: "home-comfort",
    petType: "Both",
    priceTier: "Under $30",
    badge: "Easy Clean",
    note: "Soft chenille strands trap water and dirt at the door, and the backing stays put on hard floors.",
    specs: [
      "Chenille microfiber surface",
      "Non-slip rubber backing",
      "Low profile, so doors open over it",
      "Machine washable",
    ],
    bestFor: ["Home"],
    bestForNote: "The first stop after every rainy walk.",
    careNote: "Shake out daily and machine wash cold when it looks tired. Line dry.",
    amazonUrl: "",
    addedAt: "2026-12-25",
  },
  {
    slug: "round-plush-cat-bed",
    title: "Round Plush Donut Cat Bed",
    category: "home-comfort",
    petType: "Cat",
    priceTier: "Under $30",
    note: "A raised plush rim for curling up and tucking in, sized for cats and small dogs who like to nest.",
    specs: [
      "Soft faux-fur surface",
      "Raised rim for leaning and nesting",
      "Non-slip base",
      "Machine washable",
    ],
    bestFor: ["Home"],
    bestForNote: "A cosy corner spot for indoor cats and nap-loving small dogs.",
    careNote: "Wash on a gentle cycle and fluff the filling by hand while it dries.",
    amazonUrl: "",
    addedAt: "2026-12-25",
  },

  // Training & Play
  {
    slug: "durable-rubber-chew-toy",
    title: "Durable Natural Rubber Chew Toy",
    category: "training-play",
    petType: "Dog",
    priceTier: "Under $15",
    badge: "Editor's Choice",
    note: "A tough, bouncy rubber toy with a hollow centre you can stuff with treats to make it last longer.",
    specs: [
      "Thick natural rubber",
      "Hollow centre for stuffing",
      "Unpredictable bounce for fetch",
      "Sizes for small to large dogs",
    ],
    bestFor: ["Home", "Training"],
    bestForNote: "Good for quiet time at home and for rewarding calm behaviour.",
    careNote: "Wash in warm soapy water or the top rack of the dishwasher. Replace it once it shows deep wear.",
    amazonUrl: "",
    featured: true,
    addedAt: "2026-12-25",
  },
  {
    slug: "sliding-treat-puzzle-board",
    title: "Sliding Treat Puzzle Board",
    category: "training-play",
    petType: "Both",
    priceTier: "Under $30",
    note: "Sliders, flaps and cups hide treats in different ways, so your pet has to sniff, nudge and think to find them.",
    specs: [
      "Several hiding styles on one board",
      "Non-slip feet",
      "Wide, stable base",
      "Easy to refill",
    ],
    bestFor: ["Training", "Home"],
    bestForNote: "A rainy-day brain game when the trail has to wait.",
    careNote: "Wipe clean after each session. Supervise play and put the board away afterwards.",
    amazonUrl: "",
    addedAt: "2026-12-25",
  },
  {
    slug: "soft-bite-size-training-treats",
    title: "Soft Bite-Size Training Treats",
    category: "training-play",
    petType: "Dog",
    priceTier: "Under $15",
    badge: "Trail Pick",
    note: "Small, soft and quick to eat, so you can reward often on a walk without breaking the rhythm.",
    specs: [
      "Small soft pieces",
      "Resealable pouch",
      "Easy to break smaller",
      "Fits a treat bag or pocket",
    ],
    bestFor: ["Training", "Hiking"],
    bestForNote: "Handy for recall practice on the trail and short lessons at home.",
    careNote: "Read the ingredient list for your dog, reseal after use and store somewhere cool and dry.",
    amazonUrl: "",
    addedAt: "2026-12-25",
  },
  {
    slug: "feather-wand-cat-toy",
    title: "Feather Wand Cat Toy with Refills",
    category: "training-play",
    petType: "Cat",
    priceTier: "Under $15",
    note: "A flexible wand that makes feathers dart and flutter, so play feels like a chase.",
    specs: [
      "Flexible wand with a string lead",
      "Swappable feather and fabric refills",
      "Lightweight handle",
      "Stores flat",
    ],
    bestFor: ["Home"],
    bestForNote: "Daily play for indoor cats who need a good chase.",
    careNote: "Store out of reach after play and replace frayed strings and refills.",
    amazonUrl: "",
    addedAt: "2026-12-25",
  },

  // Grooming & Care
  {
    slug: "self-cleaning-slicker-brush",
    title: "Self-Cleaning Slicker Brush",
    category: "grooming-care",
    petType: "Both",
    priceTier: "Under $30",
    badge: "Editor's Choice",
    note: "Fine pins lift loose hair from the coat, and one button pushes it off the brush in a single clean sheet.",
    specs: [
      "Fine bent pins for loose undercoat",
      "Push-button hair release",
      "Comfort-grip handle",
      "Works on short and long coats",
    ],
    bestFor: ["Home"],
    bestForNote: "Ten minutes a few times a week keeps hair off the sofa during shedding season.",
    careNote: "Brush gently with the lie of the coat. Clear the pins after every session.",
    amazonUrl: "",
    featured: true,
    addedAt: "2026-12-25",
  },
  {
    slug: "reusable-pet-hair-remover-roller",
    title: "Reusable Pet Hair Remover Roller",
    category: "grooming-care",
    petType: "Both",
    priceTier: "Under $30",
    badge: "Easy Clean",
    note: "Rolls loose hair off sofas, beds and car seats into a built-in chamber, with no sticky sheets to throw away.",
    specs: [
      "Back-and-forth rolling action",
      "Built-in hair chamber",
      "No refills or batteries",
      "Works on fabric and upholstery",
    ],
    bestFor: ["Home", "Car rides"],
    bestForNote: "Quick clean-ups at home and in the car after a trip.",
    careNote: "Empty the chamber after each use and wipe the roller with a dry cloth.",
    amazonUrl: "",
    addedAt: "2026-12-25",
  },
  {
    slug: "unscented-everyday-grooming-wipes",
    title: "Unscented Everyday Grooming Wipes",
    category: "grooming-care",
    petType: "Both",
    priceTier: "Under $15",
    badge: "Trail Pick",
    note: "Thick, soft wipes for a quick clean of paws and coat after a walk, before anyone jumps on the sofa.",
    specs: [
      "Large, thick wipes",
      "Unscented",
      "Resealable pack",
      "Fits a glovebox or day pack",
    ],
    bestFor: ["Hiking", "Car rides"],
    bestForNote: "A quick wipe-down at the car before the drive home.",
    careNote: "For everyday cleaning only. Keep the pack sealed so the wipes stay moist.",
    amazonUrl: "",
    addedAt: "2026-12-25",
  },
  {
    slug: "microfiber-quick-dry-pet-towel",
    title: "Microfiber Quick-Dry Pet Towel",
    category: "grooming-care",
    petType: "Dog",
    priceTier: "Under $30",
    note: "A thirsty microfiber towel with hand pockets on each end, so you can dry a wet dog fast without chasing them round the room.",
    specs: [
      "Absorbent microfiber",
      "Hand pockets at both ends",
      "Dries quickly between uses",
      "Packs small for the car",
    ],
    bestFor: ["Hiking", "Home"],
    bestForNote: "Ideal after rainy walks, lake swims and bath time.",
    careNote: "Wash without fabric softener so it keeps absorbing well. Air dry or tumble low.",
    amazonUrl: "",
    addedAt: "2026-12-25",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((p) => p.category === slug);
}
