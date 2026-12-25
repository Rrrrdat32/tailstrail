import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How TailsTrail handles visitor information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="25 December 2026">
      <h2>The short version</h2>
      <p>
        TailsTrail has no accounts, no sign-up forms and no checkout. We do not ask for or store your name, email
        address or payment details.
      </p>
      <h2>Hosting and basic logs</h2>
      <p>
        The site is hosted on Vercel. Like most hosts, Vercel may process standard technical data such as your IP
        address, browser type and the pages you request, to deliver the site and keep it secure.
      </p>
      <h2>Amazon links</h2>
      <p>
        Product buttons take you to Amazon. Once you are there, Amazon&rsquo;s own privacy notice and cookie policy
        apply. Amazon may use cookies to attribute a purchase to our affiliate account.
      </p>
      <h2>Cookies</h2>
      <p>TailsTrail itself does not set advertising or tracking cookies.</p>
      <h2>Changes and contact</h2>
      <p>
        We may update this policy from time to time and will change the date above when we do. Questions can be sent
        through <a href={site.parent.url} target="_blank" rel="noopener noreferrer">{site.parent.name}</a>.
      </p>
    </LegalPage>
  );
}
