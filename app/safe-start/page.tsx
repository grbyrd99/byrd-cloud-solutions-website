import Link from "next/link";
import {
  Check,
  ChevronDown,
  CircleDollarSign,
  CircleSlash,
  Clock,
  FileDown,
  MapPin,
  QrCode,
  TriangleAlert,
  Users,
} from "lucide-react";
import BookCallLink from "../components/BookCallLink";
import PriceBlock from "./PriceBlock";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { audience, faqs, notIncluded, priceSummary, risk, timeline } from "@/lib/safe-start";
import { btnOutlineOnDark, btnPrimary } from "@/lib/ui";

export const metadata = pageMetadata({
  title: "Copilot Safe Start",
  description: `Get ready for Microsoft 365 Copilot without exposing files it shouldn't. Readiness review, quick fixes, pilot and training in about three weeks. ${priceSummary()}.`,
  path: "/safe-start",
});

const glance = [
  { icon: Clock, text: "About three weeks" },
  { icon: CircleDollarSign, text: priceSummary() },
  { icon: Users, text: "For firms of about 10 to 250 users on Microsoft 365" },
  { icon: MapPin, text: site.serviceArea },
];

export default function SafeStart() {
  return (
    <>
      {/* Hero */}
      <section className="on-dark relative overflow-hidden bg-navy-900 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(91,184,180,0.28),transparent_60%)]"
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1fr_22rem] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-accent-soft">
              <QrCode aria-hidden="true" size={16} />
              Scanned the flyer? Start here.
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">Copilot Safe Start</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
              Get ready for Microsoft 365 Copilot — without exposing files it shouldn&apos;t.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <BookCallLink className={btnPrimary} />
              {site.flyerPdf && (
                <a href={site.flyerPdf} className={btnOutlineOnDark}>
                  <FileDown aria-hidden="true" size={18} />
                  Get the one-pager (PDF)
                </a>
              )}
            </div>
          </div>

          <div className="rounded-xl bg-white/5 p-6 ring-1 ring-white/15">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-accent-soft">
              At a glance
            </h2>
            <ul className="mt-4 space-y-3">
              {glance.map(({ icon: Icon, text }) => (
                <li key={text} className="flex gap-3 text-slate-100">
                  <Icon aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-accent-soft" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The risk */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="max-w-3xl">
          <h2 className="flex items-center gap-3 text-3xl font-bold text-navy-800">
            <TriangleAlert aria-hidden="true" size={28} className="text-accent-strong" />
            The risk
          </h2>
          <p className="mt-5 border-l-4 border-accent pl-5 text-lg leading-8 text-slate-700">{risk}</p>
        </div>
      </section>

      {/* Who it's for */}
      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <h2 className="text-3xl font-bold text-navy-800">Who it&apos;s for</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {audience.map((item) => (
              <li key={item} className="flex gap-3 rounded-xl bg-white p-5 ring-1 ring-slate-200">
                <Check aria-hidden="true" size={22} className="mt-0.5 shrink-0 text-accent-strong" />
                <span className="leading-7 text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What you get: timeline */}
      <section id="what-you-get" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <h2 className="text-3xl font-bold text-navy-800">What you get — about three weeks</h2>
        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[18px] hidden h-0.5 bg-accent/50 md:block"
          />
          <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
            {timeline.map((week) => (
              <li
                key={week.label}
                className="border-l-2 border-accent/50 pl-5 md:border-l-0 md:pl-0"
              >
                <span className="inline-flex h-9 items-center rounded-full bg-navy-800 px-4 text-sm font-semibold text-white">
                  {week.label}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-navy-800">{week.title}</h3>
                <ol start={week.steps[0].n} className="mt-4 space-y-5">
                  {week.steps.map((step) => (
                    <li key={step.n} className="flex gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-navy-950">
                        {step.n}
                      </span>
                      <div>
                        <p className="font-semibold text-navy-800">{step.title}</p>
                        <p className="mt-1 leading-6 text-slate-600">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How it works, pricing, not included */}
      <section className="bg-mist">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-2">
          <div className="md:col-start-1 md:row-start-1">
            <h2 className="text-2xl font-bold text-navy-800">How it works</h2>
            <p className="mt-3 flex gap-3 text-lg leading-8 text-slate-700">
              <MapPin aria-hidden="true" size={22} className="mt-1.5 shrink-0 text-accent-strong" />
              {site.serviceArea}
            </p>
          </div>

          <div
            id="pricing"
            className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8 md:col-start-2 md:row-span-2 md:row-start-1"
          >
            <h2 className="text-2xl font-bold text-navy-800">Pricing</h2>
            <div className="mt-4">
              <PriceBlock />
            </div>
            <BookCallLink className={`${btnPrimary} mt-6 w-full sm:w-auto`} />
          </div>

          <div className="md:col-start-1 md:row-start-2">
            <h2 className="text-2xl font-bold text-navy-800">Not included</h2>
            <p className="mt-3 flex gap-3 text-lg leading-8 text-slate-700">
              <CircleSlash aria-hidden="true" size={22} className="mt-1.5 shrink-0 text-accent-strong" />
              {notIncluded}
            </p>
            <p className="mt-3 font-semibold text-navy-800">
              The review finds risks. It does not certify.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
        <h2 className="text-3xl font-bold text-navy-800">Questions</h2>
        <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((faq) => (
            <details key={faq.q} className="group py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold text-navy-800 [&::-webkit-details-marker]:hidden">
                {faq.q}
                <ChevronDown
                  aria-hidden="true"
                  size={20}
                  className="shrink-0 text-accent-strong transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="pb-4 leading-7 text-slate-700">
                {faq.a}
                {faq.link && (
                  <>
                    {" "}
                    <Link href={faq.link.href} className="font-medium text-accent-strong underline underline-offset-4">
                      {faq.link.text}
                    </Link>
                    .
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Download (shows once site.flyerPdf is set) */}
      {site.flyerPdf && (
        <section className="mx-auto max-w-3xl px-4 pb-14 sm:px-6">
          <a href={site.flyerPdf} className="inline-flex items-center gap-2 font-semibold text-accent-strong underline underline-offset-4">
            <FileDown aria-hidden="true" size={20} />
            Get the one-pager (PDF)
          </a>
        </section>
      )}

      {/* Closing CTA */}
      <section className="on-dark bg-navy-900 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
          <h2 className="text-2xl font-bold sm:text-3xl">Ready to start?</h2>
          <BookCallLink className={btnPrimary} />
        </div>
      </section>
    </>
  );
}
