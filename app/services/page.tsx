import Link from "next/link";
import { ArrowRight, CalendarClock } from "lucide-react";
import BookCallLink from "../components/BookCallLink";
import { pageMetadata } from "@/lib/metadata";
import { cloudServices } from "@/lib/cloud-services";
import { coming, featured, onRequest, type Service } from "@/lib/services";
import { btnPrimary } from "@/lib/ui";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "AI security and identity for small and mid-sized businesses: Copilot Safe Start, an AI use policy and quick check, and hourly AI and cloud consulting.",
  path: "/services",
});

const bookLink =
  "inline-flex items-center gap-1 font-semibold text-accent-strong underline underline-offset-4 hover:no-underline";

function FeaturedCard({ s }: { s: Service }) {
  const Icon = s.icon;
  return (
    <li id={s.id} className="flex scroll-mt-24 flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
      <Icon aria-hidden="true" size={32} className="text-accent-strong" />
      <h3 className="mt-4 text-xl font-semibold text-navy-800">{s.title}</h3>
      <p className="mt-2 leading-7 text-slate-700">{s.text}</p>
      {s.fit && <p className="mt-3 text-sm leading-6 text-slate-600">{s.fit}</p>}
      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-6">
        {s.href && (
          <Link href={s.href} className={`${btnPrimary} px-4 py-2 text-sm`}>
            {s.hrefLabel}
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        )}
        <BookCallLink className={bookLink}>Book a call</BookCallLink>
      </div>
    </li>
  );
}

function SmallCard({ s }: { s: Service }) {
  const Icon = s.icon;
  return (
    <li id={s.id} className="flex scroll-mt-24 flex-col rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center gap-3">
        <Icon aria-hidden="true" size={22} className="shrink-0 text-accent-strong" />
        <h3 className="font-semibold text-navy-800">{s.title}</h3>
      </div>
      <p className="mt-2 text-sm leading-6 text-slate-700">{s.text}</p>
      {s.fit && <p className="mt-2 text-sm leading-6 text-slate-600">{s.fit}</p>}
      <div className="mt-auto pt-4">
        <BookCallLink className={`${bookLink} text-sm`}>Book a call</BookCallLink>
      </div>
    </li>
  );
}

export default function Services() {
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-navy-900 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(91,184,180,0.28),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Services</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
            AI security and identity for small and mid-sized businesses.
          </p>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <h2 className="text-3xl font-bold text-navy-800">Where most clients start</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {featured.map((s) => (
              <FeaturedCard key={s.id} s={s} />
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <h2 className="text-2xl font-bold text-navy-800">Also available on request</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {onRequest.map((s) => (
            <SmallCard key={s.id} s={s} />
          ))}
        </ul>

        <details className="group mt-8 rounded-xl border border-slate-200 p-5">
          <summary className="cursor-pointer font-semibold text-navy-800">
            What cloud foundation covers
          </summary>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {cloudServices.map((c) => (
              <li key={c.title}>
                <p className="font-medium text-navy-800">{c.title}</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">{c.description}</p>
              </li>
            ))}
          </ul>
        </details>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <h2 className="text-2xl font-bold text-navy-800">Coming next</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {coming.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.id} id={s.id} className="rounded-xl border border-dashed border-slate-300 bg-white p-5">
                  <p className="inline-flex items-center gap-2 text-sm font-semibold text-accent-strong">
                    <CalendarClock aria-hidden="true" size={16} />
                    {s.when}
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <Icon aria-hidden="true" size={22} className="shrink-0 text-slate-500" />
                    <h3 className="font-semibold text-navy-800">{s.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{s.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="on-dark bg-navy-900 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
          <h2 className="text-2xl font-bold sm:text-3xl">Not sure which fits?</h2>
          <BookCallLink className={btnPrimary} />
        </div>
      </section>
    </>
  );
}
