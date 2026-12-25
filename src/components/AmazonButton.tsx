import { AFFILIATE_REL, amazonHref } from "@/lib/affiliate";
import { ExternalIcon } from "./Icons";

type Props = {
  url: string;
  size?: "sm" | "lg";
  label?: string;
  className?: string;
};

export default function AmazonButton({ url, size = "sm", label = "Check Price on Amazon", className = "" }: Props) {
  const href = amazonHref(url);
  const sizing = size === "lg" ? "px-6 py-3.5 text-base" : "px-4 py-2 text-sm";

  if (!href) {
    // Fallback until a SiteStripe link is pasted into products.ts
    return (
      <span
        aria-disabled="true"
        title="The Amazon link for this pick is being added"
        className={
          "inline-flex items-center justify-center gap-2 rounded-full border border-dashed border-forest/30 bg-forest-soft font-semibold text-forest/70 " +
          sizing +
          " " +
          className
        }
      >
        {size === "lg" ? "Amazon link coming soon" : "Link coming soon"}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel={AFFILIATE_REL}
      className={
        "relative z-10 inline-flex items-center justify-center gap-2 rounded-full bg-trail font-bold text-white shadow-sm transition-colors hover:bg-trail-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-trail " +
        sizing +
        " " +
        className
      }
    >
      {label}
      <ExternalIcon className="h-4 w-4" />
    </a>
  );
}
