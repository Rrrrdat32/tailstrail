// Manual Amazon SiteStripe links only: no scraping, no PA-API.
const ALLOWED_HOSTS = ["amazon.com", "amzn.to", "link.amazon"];

export const AFFILIATE_REL = "nofollow sponsored noopener noreferrer";

/** True for https links on amazon.com (any subdomain), amzn.to or link.amazon. */
export function isValidAmazonUrl(url?: string | null): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    return ALLOWED_HOSTS.some((d) => host === d || host.endsWith("." + d));
  } catch {
    return false;
  }
}

/** The link to use, or null while the slot is empty or invalid. */
export function amazonHref(url?: string | null): string | null {
  return url && isValidAmazonUrl(url) ? url.trim() : null;
}
