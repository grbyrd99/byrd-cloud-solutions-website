import type { Metadata } from "next";
import { site } from "./site";

// Per-page title, description, canonical URL and Open Graph tags.
// Page-level openGraph replaces the layout's whole openGraph object,
// so every page builds its own here.
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.legalName,
      type: "website",
      locale: "en_US",
    },
  };
}
