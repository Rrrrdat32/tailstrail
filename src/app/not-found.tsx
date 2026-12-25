import Link from "next/link";
import { PawPrint } from "@/components/PetIcons";

export default function NotFound() {
  return (
    <div className="paw-scatter">
      <div className="mx-auto max-w-site px-4 py-24 text-center sm:px-6 lg:px-8">
        <div className="sticker mx-auto max-w-2xl p-8 sm:p-12">
          <PawPrint className="mx-auto h-14 w-14 text-trail" />
          <p className="mt-4 text-xs font-bold uppercase tracking-wide text-forest">Error 404</p>
          <h1 className="mt-2 font-display text-5xl font-semibold leading-tight text-coal">This page wandered off</h1>
          <p className="mt-4 text-ink-soft">We followed the paw prints but could not find it. Let&rsquo;s head back and sniff out something else.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-pop">
              Back to the shop
            </Link>
            <Link href="/guides" className="btn-soft">
              Read the guides
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
