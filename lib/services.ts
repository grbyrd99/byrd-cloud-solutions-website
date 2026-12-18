// /services content. Descriptions come from docs/brief.md (Services) and the
// Safe Start flyer. "Good fit if" lines are drafts built from brief facts.
// Launch focus (decided Dec 10): three featured services, the rest under
// "Also available on request."

import type { LucideIcon } from "lucide-react";
import {
  ClipboardCheck,
  Clock,
  Cloud,
  FileCheck,
  Fingerprint,
  KeyRound,
  MessageSquareText,
  ShieldCheck,
  Building2,
  Layers,
} from "lucide-react";

export type Service = {
  id: string;
  icon: LucideIcon;
  title: string;
  text: string;
  fit?: string;
  href?: string;
  hrefLabel?: string;
};

export const featured: Service[] = [
  {
    id: "copilot-safe-start",
    icon: ShieldCheck,
    title: "Copilot Safe Start",
    text: "Readiness review, quick fixes, pilot and training, in about three weeks for a fixed fee.",
    fit: "Good fit if you’re weighing Copilot, or bought a few seats, with no one on staff who owns security.",
    href: "/safe-start",
    hrefLabel: "See Copilot Safe Start",
  },
  {
    id: "ai-use-policy",
    icon: FileCheck,
    title: "AI use policy and quick check",
    text: "A short AI use policy and a light review of how your team uses AI today.",
    fit: "Good fit if you’re not ready for a full Safe Start.",
  },
  {
    id: "consulting",
    icon: Clock,
    title: "Hourly AI and cloud consulting",
    text: "Hourly help with AI tools, Azure, AWS and Microsoft 365.",
    fit: "Good fit if you have a specific question or a small project.",
  },
];

export const onRequest: Service[] = [
  {
    id: "claude-for-business",
    icon: MessageSquareText,
    title: "Claude for business",
    text: "The same readiness review for Claude business plans: who can reach what, connector access and data-sharing settings.",
    fit: "Good fit if your team uses, or is adding, a Claude business plan.",
  },
  {
    id: "identity-hardening",
    icon: KeyRound,
    title: "Identity and access hardening",
    text: "MFA, Conditional Access, single sign-on (SAML) for business apps, admin role cleanup, guest access.",
    fit: "Good fit if sign-ins lack MFA or too many people are admins.",
  },
  {
    id: "m365-security-review",
    icon: ClipboardCheck,
    title: "Microsoft 365 security review",
    text: "Secure Score, sharing settings, audit logging, Defender, and a plain-English fix list.",
    fit: "Good fit if you want to know what to fix in Microsoft 365, in plain English.",
  },
  {
    id: "ai-agent-identity",
    icon: Fingerprint,
    title: "AI agent identity and governance",
    text: "Giving AI agents their own identities and access rules (Entra Agent ID, Agent 365).",
    fit: "Good fit if you’re rolling out AI agents.",
  },
  {
    id: "cloud-foundation",
    icon: Cloud,
    title: "Cloud foundation",
    text: "Azure, AWS and Microsoft 365 setup and support.",
    fit: "Good fit if you need cloud work done alongside your security work.",
  },
];

export const coming: (Service & { when: string })[] = [
  {
    id: "enterprise",
    when: "Coming spring 2027",
    icon: Building2,
    title: "Enterprise editions and data protection for AI",
    text: "Copilot Safe Start and the Microsoft 365 security review extended to Enterprise E3 and E5, with data protection for AI.",
  },
  {
    // Gary's wording, Dec 14, 2026. Ask Gary before naming Gemini.
    id: "beyond-copilot",
    when: "Coming in 2027",
    icon: Layers,
    title: "Beyond Copilot",
    text: "The same review for ChatGPT business plans, with other AI tools to follow.",
  },
];
