import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import BookCallLink from "../components/BookCallLink";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { btnOutlineOnLight, btnPrimary } from "@/lib/ui";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Book a 20-minute call, email ${site.email}, or call or text ${site.phone.display}. ${site.serviceArea}`,
  path: "/contact",
});

// No contact form (brief section 7): the Bookings button, email and phone.
export default function Contact() {
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-navy-900 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(91,184,180,0.28),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Contact</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
            Book a 20-minute call, or reach out by email or phone.
          </p>
          <BookCallLink className={`${btnPrimary} mt-8 w-full px-8 py-4 text-lg sm:w-auto`} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <h2 className="text-2xl font-bold text-navy-800">Other ways to get in touch</h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          <li className="rounded-xl border border-slate-200 p-6">
            <Mail aria-hidden="true" size={28} className="text-accent-strong" />
            <h3 className="mt-4 text-lg font-semibold text-navy-800">Email</h3>
            <a
              href={`mailto:${site.email}`}
              className="mt-2 inline-block break-all text-lg font-medium text-accent-strong underline underline-offset-4"
            >
              {site.email}
            </a>
          </li>

          <li className="rounded-xl border border-slate-200 p-6">
            <Phone aria-hidden="true" size={28} className="text-accent-strong" />
            <h3 className="mt-4 text-lg font-semibold text-navy-800">Phone</h3>
            <p className="mt-2 text-lg text-slate-700">
              Call or text{" "}
              <a
                href={`tel:${site.phone.tel}`}
                className="font-medium whitespace-nowrap text-accent-strong underline underline-offset-4"
              >
                {site.phone.display}
              </a>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={`tel:${site.phone.tel}`} className={`${btnOutlineOnLight} px-4 py-2 text-sm`}>
                <Phone aria-hidden="true" size={16} />
                Call
              </a>
              <a href={`sms:${site.phone.tel}`} className={`${btnOutlineOnLight} px-4 py-2 text-sm`}>
                <MessageSquare aria-hidden="true" size={16} />
                Send a text
              </a>
            </div>
          </li>

          <li className="rounded-xl border border-slate-200 p-6">
            <MapPin aria-hidden="true" size={28} className="text-accent-strong" />
            <h3 className="mt-4 text-lg font-semibold text-navy-800">Where</h3>
            <p className="mt-2 text-lg text-slate-700">{site.location}</p>
            <p className="mt-1 leading-7 text-slate-600">{site.serviceArea}</p>
          </li>
        </ul>
      </section>
    </>
  );
}
