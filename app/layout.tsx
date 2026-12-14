import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import MobileBookBar from "./components/MobileBookBar";
import { site } from "@/lib/site";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.positioning}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Byrd Cloud Solutions helps small and mid-sized businesses turn on AI safely by locking down who, and what, can reach their data.",
  // BETA PREVIEW: keeps every page out of search while the rework is on the
  // pull request preview. Remove this line at cutover (docs/brief.md, section 7).
  robots: { index: false, follow: false },
};

// ProfessionalService schema: St. Louis area served, no street address.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.legalName,
  url: site.url,
  logo: `${site.url}/ByrdCloudLI-clr.png`,
  description:
    "AI security and identity for small and mid-sized businesses, including Copilot Safe Start.",
  email: site.email,
  telephone: site.phone.tel,
  address: {
    "@type": "PostalAddress",
    addressLocality: "St. Louis",
    addressRegion: "MO",
    addressCountry: "US",
  },
  areaServed: {
    "@type": "City",
    name: "St. Louis",
    containedInPlace: { "@type": "State", name: "Missouri" },
  },
  ...(site.linkedinUrl ? { sameAs: [site.linkedinUrl] } : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileBookBar />
      </body>
      <Script
        id="application-insights"
        src="/appinsights-loader.js"
        strategy="beforeInteractive"
      />
    </html>
  );
}
