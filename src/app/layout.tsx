import type { Metadata, Viewport } from "next";
import { Inter, Nunito } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";

const display = Nunito({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "TailsTrail | Outdoor-ready gear for dogs and cats",
    template: "%s | TailsTrail",
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "TailsTrail | Outdoor-ready gear for dogs and cats",
    description: site.description,
    images: [{ url: "/images/tailstrail-logo.png", width: 1536, height: 1024, alt: "TailsTrail" }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#114B1A",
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
    <html lang="en" className={display.variable + " " + sans.variable}>
      <body className="min-h-screen bg-sand font-sans text-ink">
        <JsonLd data={siteLd} />
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-trail focus:px-4 focus:py-2 focus:font-bold focus:text-white"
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
