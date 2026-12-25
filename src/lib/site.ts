export const site = {
  name: "TailsTrail",
  domain: "TailsTrail.com",
  tagline: "Gear for happy tails on every trail",
  description:
    "TailsTrail is a joyful dog and cat gear storefront: harnesses, leashes, travel carriers, cozy beds, seat covers, chew toys, treat puzzles and everyday grooming picks for walks, road trips and naps at home, with practical notes, size tags and links to Amazon.",
  // Uses the Vercel URL until a custom domain is attached (see DEPLOY.md).
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : "http://localhost:3000"),
  parent: { name: "Ofaba.com", url: "https://ofaba.com" },
  disclosure: "As an Amazon Associate I earn from qualifying purchases.",
  vetDisclaimer:
    "TailsTrail shares general gear and everyday care information only. It is not medical or veterinary advice. For any question about your pet's health, talk to a licensed veterinarian.",
};
