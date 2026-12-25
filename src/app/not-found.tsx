import Link from "next/link";
import { PawIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-forest text-trail">
        <PawIcon className="h-9 w-9" />
      </span>
      <h1 className="mt-6 font-display text-4xl font-black tracking-tight text-forest">This trail goes nowhere</h1>
      <p className="mt-3 text-ink-soft">The page you were looking for has wandered off. Let&rsquo;s get you back on the path.</p>
      <Link href="/" className="mt-8 rounded-full bg-trail px-6 py-3 font-bold text-white transition-colors hover:bg-trail-deep">
        Back to the trailhead
      </Link>
    </div>
  );
}
