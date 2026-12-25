import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: "How TailsTrail earns money from Amazon affiliate links.",
  alternates: { canonical: "/disclosure" },
};

export default function DisclosurePage() {
  return (
    <LegalPage title="Affiliate Disclosure" updated="25 December 2026">
      <h2>Amazon Associates</h2>
      <p>
        <strong>{site.disclosure}</strong>
      </p>
      <p>
        TailsTrail is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program
        designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.
      </p>
      <h2>What this means for you</h2>
      <ul>
        <li>When you click a &ldquo;Check Price on Amazon&rdquo; button and buy something, we may earn a small commission.</li>
        <li>You pay the same price. The commission comes from Amazon, not from you.</li>
        <li>You buy directly from Amazon. We do not handle orders, payments, shipping or returns.</li>
        <li>Prices, availability and product details are set on Amazon and can change at any time.</li>
      </ul>
      <h2>How we choose gear</h2>
      <p>
        Commissions never decide what goes on the shelf. We pick items for fit, ease of cleaning and everyday
        usefulness, and we write our own short notes on each one.
      </p>
      <h2>Not veterinary advice</h2>
      <p>{site.vetDisclaimer}</p>
      <p>
        TailsTrail is part of the <a href={site.parent.url} target="_blank" rel="noopener noreferrer">{site.parent.name}</a>{" "}
        portfolio. See also our <Link href="/privacy">privacy policy</Link> and <Link href="/terms">terms of use</Link>.
      </p>
    </LegalPage>
  );
}
