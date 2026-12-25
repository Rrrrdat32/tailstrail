import Link from "next/link";
import { site } from "@/lib/site";
import { ShieldIcon } from "./Icons";

export default function Disclosure({ className = "" }: { className?: string }) {
  return (
    <p
      className={
        "flex items-start gap-2.5 rounded-2xl bg-trail-soft/70 px-4 py-3 text-sm leading-relaxed text-ink " + className
      }
    >
      <ShieldIcon className="mt-0.5 h-4 w-4 shrink-0 text-trail-deep" />
      <span>
        {site.disclosure}{" "}
        <Link href="/disclosure" className="font-bold text-forest underline decoration-trail/60 underline-offset-2 hover:text-trail-deep">
          How links work
        </Link>
      </span>
    </p>
  );
}
