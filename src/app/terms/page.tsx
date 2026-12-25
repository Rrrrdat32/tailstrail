import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms for using TailsTrail.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="25 December 2026">
      <h2>About this site</h2>
      <p>
        TailsTrail is an editorial guide to pet gear for dogs and cats. By using the site you agree to these terms.
      </p>
      <h2>General information only</h2>
      <p>
        Everything here is general gear and everyday care information. It is not medical or veterinary advice, and it
        is not a substitute for advice from a licensed veterinarian. Always check sizing, fit and suitability for your
        own pet, and supervise pets with new toys and gear.
      </p>
      <h2>Affiliate links and purchases</h2>
      <p>
        {site.disclosure} Purchases are made on Amazon and are governed by Amazon&rsquo;s terms. We do not sell
        products, process orders or handle returns, and we cannot guarantee prices or availability shown on Amazon.
      </p>
      <h2>Content</h2>
      <p>
        The text and design of TailsTrail are owned by the site operator. Product names and trademarks belong to their
        owners. You may share links to our pages, but please do not copy our content wholesale.
      </p>
      <h2>Liability</h2>
      <p>
        The site is provided as is. To the extent allowed by law, we are not liable for any loss arising from use of the
        site or of products bought through third-party links.
      </p>
      <h2>Contact</h2>
      <p>
        TailsTrail is part of the <a href={site.parent.url} target="_blank" rel="noopener noreferrer">{site.parent.name}</a>{" "}
        portfolio. Contact us through Ofaba.com.
      </p>
    </LegalPage>
  );
}
