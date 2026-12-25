export const site = {
  name: "TailsTrail",
  domain: "TailsTrail.com",
  tagline: "Outdoor-ready gear picks for dogs and cats",
  description:
    "TailsTrail is a friendly, outdoor-inspired guide to pet gear: harnesses, travel kit, beds, toys and everyday grooming picks for dogs and cats, with practical notes and links to Amazon.",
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
