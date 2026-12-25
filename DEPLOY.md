# Deploying TailsTrail

TailsTrail is a static-first Next.js (App Router) site. There is no database and no environment variable is required.

## 1. Vercel (current setup)

- The GitHub repository is connected to a Vercel project.
- Every push to `main` builds and deploys automatically to the project's default `*.vercel.app` URL.
- No custom domain is attached yet, and nothing in the code, middleware or config depends on TailsTrail.com.

Optional: set `NEXT_PUBLIC_SITE_URL` (for example `https://tailstrail.com`) once the domain is live, so canonical links, the sitemap and Open Graph tags use it. Without it the site uses the Vercel production URL automatically.

## 2. Attaching TailsTrail.com later

1. In Vercel, open the project, then **Settings > Domains**.
2. Add `tailstrail.com` and `www.tailstrail.com`. Choose which one is primary; Vercel redirects the other.
3. At your domain registrar, add the DNS records Vercel shows:
   - apex `tailstrail.com`: an `A` record to the IP Vercel lists (currently `76.76.21.21`), or move nameservers to Vercel;
   - `www`: a `CNAME` to the target Vercel lists (for example `cname.vercel-dns.com`).
4. Wait for Vercel to show the domain as valid; HTTPS certificates are issued automatically.
5. Add `NEXT_PUBLIC_SITE_URL=https://tailstrail.com` under **Settings > Environment Variables** (Production) and redeploy.

## 3. Adding Amazon SiteStripe links

Products live in `src/data/products.ts`. Each product has an `amazonUrl` slot:

```ts
{
  slug: "reflective-no-pull-dog-harness",
  title: "Reflective No-Pull Dog Harness with Front Clip",
  // ...
  amazonUrl: "",   // <- paste the SiteStripe link here
}
```

1. Sign in to Amazon Associates in your own browser and open the product page on Amazon.
2. In the SiteStripe bar at the top, choose **Get Link > Text** and copy the full link (short `https://amzn.to/...` or full `https://www.amazon.com/...?tag=...`).
3. Paste it as the `amazonUrl` value and commit. Vercel redeploys in about a minute.

Notes:
- Links are validated: only `https` links on `amazon.com` (any subdomain) or `amzn.to` become buttons. An empty or invalid slot shows a "link coming soon" state instead of a broken button.
- Because SiteStripe links already contain your store ID, **no `NEXT_PUBLIC_AMAZON_STORE_ID` environment variable is needed**.
- Every outbound Amazon link opens in a new tab with `rel="nofollow sponsored noopener noreferrer"`.
- This site does not scrape Amazon, automate Amazon logins or use PA-API / Creators API. Do not copy Amazon star ratings, review counts or exact prices into the data; use the price tier labels (`Under $15`, `Under $30`, `Under $60`, `$60+`).

## 4. Adding product photos

Save the image in `public/images/products/<slug>.png` (or .jpg/.webp) and add to the product:

```ts
image: { src: "/images/products/<slug>.png", alt: "Short description of the photo" },
```

Without an image, the card shows an illustrated placeholder in the category's colours.

## 5. Local development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build check
```
