import Link from "next/link";
import { CompassIcon } from "@/components/FieldIcons";

export default function NotFound() {
  return (
    <div className="grid-paper border-b-2 border-coal">
      <div className="mx-auto max-w-site px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-2xl border-2 border-coal bg-paper p-8 shadow-hard sm:p-12">
          <p className="stencil flex items-center gap-2 text-trail-deep">
            <CompassIcon className="h-4 w-4" /> Off trail · Error 404
          </p>
          <h1 className="mt-3 font-display text-6xl font-extrabold uppercase leading-none tracking-tight text-coal">This trail goes nowhere</h1>
          <p className="mt-4 text-ink-soft">The page you were looking for has wandered off the map. Head back to the trailhead and pick a new route.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn-trail">
              Back to the trailhead
            </Link>
            <Link href="/guides" className="btn-ghost">
              Field notes
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
