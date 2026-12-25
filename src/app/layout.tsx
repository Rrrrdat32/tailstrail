import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "TailsTrail | Outdoor field guide to gear for dogs and cats",
    template: "%s | TailsTrail",
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "TailsTrail | Outdoor field guide to gear for dogs and cats",
    description: site.description,
    images: [{ url: "/images/tailstrail-logo.png", width: 1000, height: 293, alt: "TailsTrail" }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#181C19",
};

const siteLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": site.url + "/#organization",
    name: site.name,
    url: site.url,
    logo: site.url + "/images/tailstrail-logo.png",
    description: site.description,
    parentOrganization: { "@type": "Organization", name: site.parent.name, url: site.parent.url },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": site.url + "/#website",
    name: site.name,
    url: site.url,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": site.url + "/#organization" },
  },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={display.variable + " " + sans.variable + " " + mono.variable}>
      <body className="min-h-screen bg-sand font-sans text-ink">
        <JsonLd data={siteLd} />
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:border-2 focus:border-coal focus:bg-trail focus:px-4 focus:py-2 focus:font-bold focus:text-white"
          >
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
