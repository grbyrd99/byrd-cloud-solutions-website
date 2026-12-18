import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Calculator,
  CircleCheck,
  FolderOpen,
  History,
  KeyRound,
  Link2,
  MapPin,
  Medal,
  Scale,
  Search,
  ShieldCheck,
  Stethoscope,
  Wrench,
} from "lucide-react";
import BookCallLink from "./components/BookCallLink";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { btnOutlineOnDark, btnPrimary } from "@/lib/ui";

export const metadata = pageMetadata({
  title: `${site.name} | ${site.positioning}`,
  description:
    "Copilot and other AI tools answer from everything a user can open. Byrd Cloud Solutions checks who, and what, can reach your data, fixes the gaps, and gets your team started safely.",
  path: "/",
});

const trust = [
  { icon: ShieldCheck, label: "CISSP" },
  { icon: BadgeCheck, label: "Azure Administrator (AZ-104)" },
  { icon: History, label: "20-plus years in IT" },
  { icon: Medal, label: "US Army veteran" },
  { icon: MapPin, label: "St. Louis, MO" },
];

const problems = [
  {
    icon: FolderOpen,
    title: "Old shares",
    text: "Files nobody cleaned up are still open to everyone.",
  },
  {
    icon: Link2,
    title: "“Anyone with the link”",
    text: "Shared once, reachable forever.",
  },
  {
    icon: KeyRound,
    title: "Loose sign-ins",
    text: "No MFA, no Conditional Access, too many admins.",
  },
];

const steps = [
  { icon: Search, title: "Review", text: "See what a normal user can reach today." },
  { icon: Wrench, title: "Fix", text: "Close the biggest gaps, each one signed off by you." },
  {
    icon: CircleCheck,
    title: "Start safely",
    text: "A small pilot, training and a clear go or wait call.",
  },
];

const audiences = [
  { icon: Stethoscope, label: "Medical and benefits offices" },
  { icon: Calculator, label: "Accounting firms" },
  { icon: Scale, label: "Law firms" },
  { icon: Building2, label: "Other Microsoft 365 businesses" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="on-dark relative overflow-hidden bg-navy-900 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(91,184,180,0.28),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-soft">
            {site.positioning}
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-bold leading-tight sm:text-5xl lg:max-w-none">
            Turn on AI without exposing your files.
          </h1>
          <p className="mt-3 text-xl font-semibold text-accent-soft sm:text-2xl">{site.tagline}</p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
            Copilot and other AI tools answer from everything a user can open. Byrd Cloud
            Solutions checks who — and what — can reach your data, fixes the gaps, and gets
            your team started safely.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookCallLink className={btnPrimary} />
            <Link href="/safe-start" className={btnOutlineOnDark}>
              See Copilot Safe Start
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section aria-label="Credentials" className="border-b border-slate-200 bg-mist">
        <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-x-8 gap-y-3 px-4 py-5 text-sm font-medium text-navy-800 sm:grid-cols-2 sm:px-6 lg:flex lg:flex-wrap lg:justify-between">
          {trust.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon aria-hidden="true" size={18} className="shrink-0 text-accent-strong" />
              {label}
            </li>
          ))}
        </ul>
      </section>

      {/* The problem */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="max-w-2xl text-3xl font-bold text-navy-800">
          AI finds what your permissions leave open.
        </h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {problems.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-xl border border-slate-200 p-6">
              <Icon aria-hidden="true" size={28} className="text-accent-strong" />
              <h3 className="mt-4 text-lg font-semibold text-navy-800">{title}</h3>
              <p className="mt-2 leading-7 text-slate-600">{text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl border-l-4 border-accent pl-4 text-lg font-medium text-navy-800">
          Turn Copilot on, and the payroll sheet can show up in someone&apos;s answer.
        </p>
      </section>

      {/* How it works */}
      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <h2 className="text-3xl font-bold text-navy-800">How it works</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-800 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <Icon aria-hidden="true" size={22} className="text-accent-strong" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-navy-800">{title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Featured offer */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="on-dark rounded-2xl bg-navy-800 px-6 py-10 text-white sm:px-10 md:flex md:items-center md:justify-between md:gap-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-soft">
              Featured offer
            </p>
            <h2 className="mt-2 text-3xl font-bold">Copilot Safe Start</h2>
            <p className="mt-3 text-lg leading-8 text-slate-200">
              Get ready for Microsoft 365 Copilot — without exposing files it shouldn&apos;t.
            </p>
            <p className="mt-3 font-medium text-white">About three weeks · Fixed fee</p>
          </div>
          <Link href="/safe-start" className={`${btnPrimary} mt-6 shrink-0 md:mt-0`}>
            See Copilot Safe Start
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </section>

      {/* Who it's for */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
        <h2 className="text-3xl font-bold text-navy-800">Who it&apos;s for</h2>
        <p className="mt-4 max-w-3xl text-pretty text-lg leading-8 text-slate-600">
          For firms of about 10 to 250 users on Microsoft 365 Business plans: medical and
          benefits offices, accounting and law firms, and other small and mid-sized businesses
          that hold client data.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-4 font-medium text-navy-800"
            >
              <Icon aria-hidden="true" size={22} className="shrink-0 text-accent-strong" />
              {label}
            </li>
          ))}
        </ul>
      </section>

      {/* Closing CTA */}
      <section className="on-dark bg-navy-900 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
          <h2 className="text-2xl font-bold sm:text-3xl">Not sure where you stand?</h2>
          <BookCallLink className={btnPrimary} />
        </div>
      </section>
    </>
  );
}
