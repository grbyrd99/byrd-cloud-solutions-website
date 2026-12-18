import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="on-dark bg-navy-950 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold text-white">{site.legalName}</p>
          <p className="mt-1 font-medium text-accent-soft">{site.tagline}</p>
          <p className="mt-2 text-sm leading-6">
            AI security and identity for small and mid-sized businesses.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white">Contact</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-white">
                <Mail aria-hidden="true" size={16} />
                {site.email}
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone.tel}`} className="inline-flex items-center gap-2 hover:text-white">
                <Phone aria-hidden="true" size={16} />
                {site.phone.display}
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <MapPin aria-hidden="true" size={16} />
              {site.location}
            </li>
            {site.linkedinUrl && (
              <li>
                <a href={site.linkedinUrl} className="hover:text-white">
                  LinkedIn
                </a>
              </li>
            )}
          </ul>
          <p className="mt-3 text-sm">{site.serviceArea}</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white">Site</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/services" className="hover:text-white">Services</Link></li>
            <li><Link href="/safe-start" className="hover:text-white">Copilot Safe Start</Link></li>
            <li><Link href="/writing" className="hover:text-white">Field Notes</Link></li>
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-slate-400 sm:px-6">
          © {new Date().getFullYear()} {site.legalName}
        </p>
      </div>
    </footer>
  );
}
