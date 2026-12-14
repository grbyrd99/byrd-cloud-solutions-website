// Copilot Safe Start content. Wording comes from the Safe Start flyer
// (Copilot Safe Start flyer.pdf) and docs/brief.md.

import { site } from "./site";

// "The risk": the flyer's paragraph, as is.
export const risk =
  "Copilot answers from everything a user can open. In most small offices that means old shares, “anyone with the link” files and Teams sites nobody cleaned up. Turn Copilot on, and the payroll sheet or a client file can show up in someone’s answer.";

export const audience = [
  "Firms of about 10 to 250 users on Microsoft 365 Business Basic, Standard or Premium",
  "Owners weighing Copilot — or who bought a few seats — with no one on staff who owns security",
  "Medical and benefits offices, accounting and law firms, and others that hold client data",
];

// The flyer's eight steps, grouped by week for the timeline.
export const timeline = [
  {
    label: "Week 1",
    title: "Review",
    steps: [
      { n: 1, title: "Kickoff", text: "Pick three to five jobs Copilot should help with." },
      {
        n: 2,
        title: "Tenant review",
        text: "Licenses, MFA and Conditional Access, Secure Score, sharing settings, guest access, audit logging, labels.",
      },
      { n: 3, title: "Oversharing check", text: "Test what a normal user can reach." },
    ],
  },
  {
    label: "Week 2",
    title: "Fixes and pilot setup",
    steps: [
      { n: 4, title: "Quick fixes", text: "Up to six hours, each one signed off by you." },
      { n: 5, title: "Pilot setup", text: "Copilot for five to ten pilot users." },
    ],
  },
  {
    label: "Week 3",
    title: "Training and readout",
    steps: [
      { n: 6, title: "Pilot training", text: "One live session and a one-page prompt guide." },
      {
        n: 7,
        title: "Readout",
        text: "What was found, what was fixed, what’s left, and a go or wait call.",
      },
    ],
  },
  {
    label: "After",
    title: "Follow-up",
    steps: [
      { n: 8, title: "Follow-up", text: "30 days of email questions from the pilot group." },
    ],
  },
];

// Draft prices (brief section 8). Which ones show is set by site.priceMode.
export const priceTiers = [
  { users: "Up to 25 users", price: "$3,500" },
  { users: "26 to 75 users", price: "$5,000" },
  { users: "76 to 150 users", price: "$7,000" },
  { users: "151 to 250 users", price: "Call for a quote" },
];
export const paymentTerms = "Half at kickoff, half at readout.";

// One-line price summary for the hero card and the page description.
export function priceSummary(): string {
  const first = priceTiers[0];
  switch (site.priceMode) {
    case "A":
    case "B":
      return `Fixed fee, starting at ${first.price} for ${first.users.toLowerCase()}`;
    case "C":
      return "Fixed fee by company size";
  }
}

export const notIncluded =
  "License sales, cleanup of every file, and compliance sign-off such as HIPAA or SOC 2.";

// FAQ answers draw on the flyer, the brief and Gary's Safe Start plan.
// `confirm: true` marks an answer Gary still has to confirm before launch.
export const faqs: { q: string; a: string; link?: { href: string; text: string }; confirm?: boolean }[] = [
  {
    q: "Do I need Copilot licenses first?",
    a: "No. Safe Start works whether you’re still weighing Copilot or already bought a few seats. The pilot runs Copilot for five to ten users, and you buy those licenses directly or through your reseller.",
  },
  {
    q: "Will you change anything without asking?",
    a: "No. Quick fixes are capped at six hours, and each one is signed off by you.",
  },
  {
    q: "What if we’re not ready?",
    a: "Then the readout says so. You get what was found, what was fixed, what’s left, and a clear go or wait call. If you’re not ready for a full Safe Start, there’s a lighter first step:",
    link: { href: "/services#ai-use-policy", text: "the AI use policy and quick check" },
  },
  {
    // TODO(confirm before launch): the brief marks this answer "to confirm".
    q: "Do you work with Google Workspace?",
    a: "Copilot Safe Start is built for Microsoft 365. The same review for Gemini business plans, which run on Google Workspace, is planned for later in 2027.",
    confirm: true,
  },
];
