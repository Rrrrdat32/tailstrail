import Link from "next/link";
import { site } from "@/lib/site";

type Props = { className?: string; tone?: "light" | "dark" };

export default function Disclosure({ className = "", tone = "light" }: Props) {
  const dark = tone === "dark";
  return (
    <p
      className={
        "flex items-start gap-3 border-l-4 border-trail px-4 py-3 text-sm leading-relaxed " +
        (dark ? "bg-coal-soft text-sand/85 " : "bg-paper text-ink ") +
        className
      }
    >
      <span className={"stencil mt-0.5 shrink-0 " + (dark ? "text-trail" : "text-trail-deep")}>Affiliate</span>
      <span>
        {site.disclosure}{" "}
        <Link
          href="/disclosure"
          className={
            "font-semibold underline decoration-trail decoration-2 underline-offset-2 " +
            (dark ? "text-sand hover:text-trail" : "text-forest hover:text-trail-deep")
          }
        >
          How links work
        </Link>
      </span>
    </p>
  );
}
