# TailsTrail design system

TailsTrail.com is an outdoor **field-guide storefront** for dog and cat gear. It is part of the Ofaba.com portfolio, and it does not share a template with any other portfolio site.

## Portfolio rule: one site, one layout grammar

Every site in the Ofaba.com portfolio (LeaJewels.com, TreeJewellery.com, TailsTrail.com and any future site) must have its own:

- **Layout grammar**: hero composition, section order, grid rhythm.
- **Navigation structure**: header pattern, menu style, mobile pattern.
- **Card presentation**: product card geometry, shape language, hover behaviour.
- **Component code**: no copied component files, class recipes or CSS from a sister site.

Shared plumbing that the visitor never sees is fine: affiliate link validation, JSON-LD helpers, robots and llms.txt routes, legal page copy patterns. Anything visual is designed fresh for each brand.

The jewellery sites use a soft luxury lookbook grammar: centred heroes, rounded frames and even product grids. TailsTrail must never drift back towards that.

## TailsTrail grammar

| Area | TailsTrail pattern |
| --- | --- |
| Navigation | Sticky two-tier block. A coal utility bar holds the pack-mode switcher (Day Hike, Road Trip, Home Base, Grooming) and search. Below it, a sand bar with numbered category tabs (01 to 04) and a solid "Field notes" block. |
| Hero | Asymmetric 7/5 split on a survey grid. Left: condensed uppercase display type, CTA and a stat ledger. Right: the interactive Trail Kit Builder card. |
| Product presentation | **Gear tags**: luggage-tag cards with a clipped corner, a punched hole and spec meters. They are shown in a horizontal, scroll-snapping **gear rail**, never in a centred grid. Category pages use a **gear ledger**, a filterable comparison table. |
| Categories | Bento board: one tall tile, one wide tile and two compact tiles, each numbered like a trail marker. |
| Editorial | Field notes: tabbed packing checklists with tick boxes and progress, plus expandable field-test notes. Guide lists are numbered index rows, not cards. |
| Footer | Coal base with the reverse logo, an orange "pack it out" stripe and a dashed disclosure panel. |

## Tokens

- **Forest** `#114B1A` (hover and deep `#0B3612`): structure, active states, headings.
- **Trail Orange** `#FF5500` (deep `#D94800`): one action per view, meters, markers.
- **Sand** `#F6F4EF`, **Paper** `#FFFFFF`, **Coal** `#181C19`: surfaces. **Line** `#D6D1C4`: hairlines.
- **Type**: Barlow Condensed (display, uppercase, tight leading), IBM Plex Sans (body), IBM Plex Mono (stencil labels, specs, numbering).
- **Shape**: square corners. 2px coal borders for structure, 1px line borders inside. Hard offset shadows (`shadow-hard`) instead of soft blur. Clipped corners (`.notch`) on tags.
- **Texture**: `.grid-paper` survey grid and `.contours` topographic lines. No gradients on cards.
- **Motion**: transform and colour transitions only, and `prefers-reduced-motion` is respected.

## Logo

- `public/images/tailstrail-logo.png` is the transparent wordmark, for light surfaces.
- `public/images/tailstrail-logo-reverse.png` is the transparent wordmark with sand "Tails", for forest and coal surfaces.
- Both are 1000x293. Use them through `<BrandLogo variant="default" | "reverse" />` and never place them on a white chip or box.

## Compliance, always visible

- The Amazon Associates disclosure ("As an Amazon Associate I earn from qualifying purchases.") appears in the footer and next to every gear listing.
- The non-veterinary disclaimer appears in the footer, on product pages, on guides and in Grooming & Care. Grooming is everyday grooming only: no medical, diagnostic or veterinary claims.
- Amazon links are manual SiteStripe URLs in `src/data/products.ts`, validated to `amazon.com` or `amzn.to`, and opened in a new tab with `rel="nofollow sponsored noopener noreferrer"`. No scraping, no automated Amazon logins, no PA-API or Creators API.
- Field ratings (weight class, durability, packability, sizes) are TailsTrail's own general packing guide, not manufacturer specifications.
