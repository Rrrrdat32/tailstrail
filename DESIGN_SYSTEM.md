# TailsTrail Design System (v2: Joyful Pet Storefront)

TailsTrail.com is part of the Ofaba.com portfolio. It must read, within one second, as a **joyful dog & cat gear storefront**: not a SaaS page, not a corporate template and never a jewelry template.

## 1. Portfolio separation rule (do not break)

One site, one layout grammar. TailsTrail must **not** reuse the layout, card geometry or section rhythm of **LeaJewels.com** or **TreeJewellery.com**.

| | LeaJewels / TreeJewellery | TailsTrail |
| --- | --- | --- |
| Mood | Quiet luxury, editorial, product-as-jewel | Playful, warm, outdoorsy, pet-first |
| Corners | Sharp or hairline-rounded | Big friendly radius (2rem "blob" cards, pill buttons) |
| Borders and depth | Thin lines, soft drop shadows | 2px ink outlines with offset "sticker" shadows |
| Type | Serif display, airy tracking | Rounded display (Fredoka) + DM Sans body |
| Hero | Centered product or model photo | Split hero: pet headline + pet switcher, illustrated dog & cat collage with tilted stickers |
| Section rhythm | Long, even, symmetrical bands | Paw-print dividers, tinted tiles, staggered lifestyle strip, interactive pack builder |
| Product card | Image + name + price, minimal | Pet badge, price tier, size tags, practical note, full-width "View on Amazon" pill |
| Colour | Neutrals with metallic accents | Forest green + trail orange + pastel butter / sky / blush tints |

If a new section could be dropped into either jewelry site unchanged, it is wrong for TailsTrail.

## 2. Tokens

| Token | Value | Use |
| --- | --- | --- |
| forest | #114B1A | Primary brand, header ribbon, footer, pet badges |
| forest-deep (hover) | #0B3612 | Hover state for forest buttons |
| trail | #FF5500 | Calls to action, "View on Amazon", highlights, active pet pill |
| sand | #FAF9F6 | Page background (warm off-white) |
| paper | #FFFFFF | Cards |
| ink / coal | #1F2421 | Text, outlines, sticker shadows |
| butter / sky / blush / forest-mist | #FFE7A8 / #D7EBF5 / #FFDCCF / #E3EEE4 | Category and size-tag tints |

- Shadows: pop (4px 5px 0 ink), pop-sm, pop-trail (orange), pop-forest.
- Radius: rounded-blob (2rem) for cards, rounded-full for chips and buttons.
- Fonts: Fredoka 500–700 (display), DM Sans 400–700 (body).

## 3. Building blocks

- **PetSwitcher**: "All Pets / Dogs / Cats / Trail & Travel" radiogroup, in the header bar and the hero. It is shared through PetContext and saved in localStorage.
- **PawDivider**: a paw-print trail between sections, with an optional pill label.
- **SizeTags**: Small / Medium / Large / Cat-Friendly, derived from fieldSpecs.ts via sizeTags().
- **PetCard**: pet badge, price tier, optional pick badge, category, title, practical note, size tags and the AmazonButton.
- **PetPackBuilder** ("Build Your Pet's Pack"): pet (Dog, Cat, Dog & Cat) × trip (Park Walk, Car Trip, Home Base, Grooming Day). Matching items light up with an orange shadow and an "In your pack" tag, the rest fade. Includes a checklist and reminders. Data in packModes.ts.
- **CategoryBento**: four shops plus guides, each with a lifestyle image slot.
- **PetShelf / ProductBrowser**: product grids that follow the pet switcher (plus a size filter on category pages).

## 4. Categories (exact)

1. Walking & Travel: harnesses, leashes, travel carriers, collapsible water bowls.
2. Home & Comfort: pet beds, car seat protectors/covers, easy-to-clean mats.
3. Training & Play: durable chew toys, puzzle toys & brain games, popular training treats.
4. Grooming & Care: hair-removal/deshedding brushes, pet wipes, quick-dry towels. **Everyday grooming only, with no medical, diagnostic or veterinary claims.**
5. Editorial Guides: dog/cat packing checklists, car ride prep, sizing and cleaning guides.

## 5. Imagery

- Lifestyle slots live in `public/images/lifestyle/`: hero-dog-cat, park-walk, cat-nap, car-trip, play-puzzle.
- The current files are illustrated placeholders. Replace them with real lifestyle photos you have the rights to, using the same file names and a 3:2 ratio.
- Product images: add `image: { src, alt }` to a product in `src/data/products.ts`. Until then a tinted illustrated slot is shown.
- Logo: `/public/images/tailstrail-logo.png` (transparent) and `tailstrail-logo-reverse.png` for forest surfaces.

## 6. Amazon and compliance

- Links are manual Amazon SiteStripe URLs pasted into `amazonUrl` in `src/data/products.ts`. `src/lib/affiliate.ts` accepts only https links on amazon.com (any subdomain) or amzn.to; anything else shows "Link coming soon".
- No Amazon login automation, no scraping, no PA-API 5 / Creators API.
- Every Amazon button: `target="_blank"` and `rel="nofollow sponsored noopener noreferrer"`.
- "As an Amazon Associate I earn from qualifying purchases." appears in the footer and next to every product grid and product page.
- The non-veterinary disclaimer (site.vetDisclaimer) appears in the footer, on product pages, guides and the Grooming & Care shop.
- Prices are shown as tiers only (Under $15 … $60+), never as live prices.

## 7. Domain

TailsTrail.com stays **unattached** on Vercel until it is added manually. The site runs on tailstrail.vercel.app, and it is not submitted to Google Search Console or Bing yet.
