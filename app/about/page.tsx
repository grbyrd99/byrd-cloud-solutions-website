import Image from "next/image";
import BookCallLink from "../components/BookCallLink";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { btnPrimary } from "@/lib/ui";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Gary Byrd, CISSP-certified Azure and Microsoft 365 engineer based in the St. Louis area: 20-plus years in IT and 15-plus years in managed services for small and mid-sized businesses.",
  path: "/about",
});

// Stats from docs/brief.md (About).
const stats = [
  { value: "20+", label: "years in IT" },
  { value: "15+", label: "years in managed services" },
  { value: "CISSP", label: "certified" },
];

export default function About() {
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-navy-900 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(91,184,180,0.28),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">About</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
            Gary Byrd, founder of {site.legalName}.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-[16rem_1fr]">
        {/* HEADSHOT: set site.headshot in lib/site.ts when the photo arrives. */}
        {site.headshot ? (
          <Image
            src={site.headshot}
            alt="Gary Byrd"
            width={512}
            height={640}
            className="aspect-[4/5] w-48 rounded-2xl object-cover md:w-full"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex aspect-[4/5] w-48 items-center justify-center rounded-2xl bg-mist text-5xl font-bold text-navy-800/40 ring-1 ring-slate-200 md:w-full"
          >
            GB
          </div>
        )}

        <div className="max-w-3xl space-y-5 text-lg leading-8 text-slate-700">
          <h2 className="text-2xl font-bold text-navy-800">Gary Byrd</h2>
          <p>
            Started out in the US Army repairing satellite earth stations — troubleshooting
            everything from the internal electronics to the assembly leading up to the dish.
            Moved into IT when NetWare still ran most offices, then Windows servers, then Azure
            and Microsoft 365. Spent 15-plus years in managed services for small and mid-sized
            businesses, including doctors&apos; offices and benefits companies that answer to
            HIPAA. Spent eight years at an education software company, first as a systems
            engineer and then as its cloud engineer, running its Azure and Microsoft 365 estate
            and supervising a team of 15.
          </p>
          <p>
            Now the work is AI and identity. Copilot and AI agents only see what your
            permissions let them see. Getting those permissions right is the job.
          </p>
          <p className="font-semibold text-navy-800">
            CISSP-certified Azure and Microsoft 365 engineer, based in the St. Louis area.
          </p>
        </div>
      </section>

      <section className="bg-mist">
        <ul className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:grid-cols-3 sm:px-6">
          {stats.map((s) => (
            <li key={s.value} className="text-center">
              <p className="text-4xl font-bold text-navy-800">{s.value}</p>
              <p className="mt-1 text-slate-600">{s.label}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="on-dark bg-navy-900 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
          <h2 className="text-2xl font-bold sm:text-3xl">Want to talk it through?</h2>
          <BookCallLink className={btnPrimary} />
        </div>
      </section>
    </>
  );
}
