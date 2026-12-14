import type { Metadata } from "next";
import Link from "next/link";
import BookCallLink from "./components/BookCallLink";
import { btnOutlineOnLight, btnPrimary } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="text-3xl font-bold text-navy-800 sm:text-4xl">Page not found</h1>
      <p className="mt-4 text-lg text-slate-600">That page doesn&apos;t exist, or it has moved.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className={btnOutlineOnLight}>
          Go to the home page
        </Link>
        <BookCallLink className={btnPrimary} />
      </div>
    </section>
  );
}
