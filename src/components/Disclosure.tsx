import Link from "next/link";
import { site } from "@/lib/site";

type Props = { className?: string; tone?: "light" | "dark" };

export default function Disclosure({ className = "", tone = "light" }: Props) {
  const dark = tone === "dark";
  return (
    <p
      className={
        "flex items-start gap-3 rounded-2xl border-2 px-4 py-3 text-sm leading-relaxed " +
        (dark ? "border-white/15 bg-white/5 text-sand/85 " : "border-coal/15 bg-paper text-ink ") +
        className
      }
    >
      <span className={"mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide " + (dark ? "bg-trail text-white" : "bg-trail-glow text-trail-deep")}>
        Affiliate
      </span>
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
