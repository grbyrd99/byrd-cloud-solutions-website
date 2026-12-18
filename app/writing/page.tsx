import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { displayTitle, formatDate, getFeaturedArticles } from "@/lib/writing";

export const metadata = pageMetadata({
  title: "Field Notes",
  description:
    "Articles by Gary Byrd, CISSP, on using AI tools like Microsoft Copilot safely at work.",
  path: "/writing",
});

export default function FieldNotes() {
  const articles = getFeaturedArticles();

  return (
    <>
      <section className="on-dark relative overflow-hidden bg-navy-900 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(91,184,180,0.28),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Field Notes</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
            Using AI tools like Microsoft Copilot safely at work.
          </p>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          {articles.length > 0 ? (
            <ul className="grid max-w-3xl gap-6">
              {articles.map((a) => (
                <li
                  key={a.slug}
                  className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8"
                >
                  {a.image && (
                    <Image
                      src={a.image.src}
                      alt={a.image.alt}
                      width={a.image.width}
                      height={a.image.height}
                      className="mb-5 h-auto w-full rounded-xl"
                    />
                  )}
                  <h2 className="text-xl font-semibold text-navy-800">
                    <Link
                      href={`/writing/${a.slug}`}
                      className="underline decoration-accent decoration-2 underline-offset-4 hover:no-underline"
                    >
                      {displayTitle(a.title)}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    <time dateTime={a.date}>{formatDate(a.date)}</time>
                  </p>
                  <p className="mt-3 leading-7 text-slate-700">{a.summary}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-lg text-slate-700">New articles are on the way.</p>
          )}
        </div>
      </section>
    </>
  );
}
