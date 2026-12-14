// Every placeholder from docs/brief.md (section 7) lives here.
// Change a value once and every page picks it up.

export type PriceMode = "A" | "B" | "C";

export const site = {
  name: "Byrd Cloud Solutions",
  legalName: "Byrd Cloud Solutions, LLC",
  url: "https://www.byrdcloud.io",
  positioning: "AI security and identity for small and mid-sized businesses",
  tagline: "Turn on AI without opening the vault.",

  // BOOKINGS_URL: "Bookings with me" page, live Dec 7, 2026.
  bookingsUrl:
    "https://bookings.cloud.microsoft/bookwithme/user/639dcf74b3ed430a9fa9bbec26505165@byrdcloud.io?anonymous&ismsaljsauthenabled",

  email: "gary@byrdcloud.io",

  // PHONE: Google Voice line. Confirmed by Gary, Dec 14, 2026: call or text.
  phone: { display: "(314) 400-8065", tel: "+13144008065" },

  location: "St. Louis, MO",
  // Wording from Gary, Dec 14, 2026 (replaces "site visits on request").
  serviceArea: "Remote delivery. In-person meetings available in the St. Louis area.",

  // From Gary, Dec 14, 2026. Set to null to hide the LinkedIn links.
  linkedinUrl: "https://www.linkedin.com/in/garybyrdcloud" as string | null,

  // FLYER_PDF: exported Safe Start flyer, e.g. "/copilot-safe-start.pdf".
  // The download link stays hidden until this is set.
  // Published Dec 14, 2026: the page shows the same launch pricing as the flyer.
  flyerPdf: "/copilot-safe-start.pdf" as string | null,

  // Headshot from Gary, Dec 14, 2026 (240x240; swap in a larger original if one turns up).
  headshot: "/gary-byrd.jpg" as string | null,

  // PRICE_MODE for /safe-start: "A" all tiers, "B" starting at, "C" no prices.
  priceMode: "A" as PriceMode,
};
