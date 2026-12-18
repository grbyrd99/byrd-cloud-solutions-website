"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import BookCallLink from "./BookCallLink";
import { btnPrimary } from "@/lib/ui";

const navItems = [
  { href: "/services", label: "Services" },
  { href: "/safe-start", label: "Copilot Safe Start" },
  { href: "/writing", label: "Field Notes" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  // With trailingSlash on, paths may end in "/": compare without it.
  const pathname = usePathname().replace(/(.)\/+$/, "$1");
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = (href: string) =>
    pathname === href
      ? "text-navy-800 underline decoration-accent decoration-2 underline-offset-8"
      : "text-slate-700 hover:text-navy-800";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-navy-800"
      >
        Skip to content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" onClick={close} className="shrink-0">
          <Image
            src="/logo-header.png"
            alt="Byrd Cloud Solutions, LLC home"
            width={560}
            height={175}
            loading="eager"
            className="h-10 w-auto sm:h-12"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-5 whitespace-nowrap md:flex lg:gap-7">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`text-sm font-medium ${linkClass(item.href)}`}
            >
              {item.label}
            </Link>
          ))}
          <BookCallLink className={`${btnPrimary} px-4 py-2 text-sm`}>Book a call</BookCallLink>
        </nav>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-navy-800 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
          Menu
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-2 md:hidden"
        >
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`block border-b border-slate-100 py-3 text-base font-medium ${linkClass(item.href)}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <BookCallLink className={`${btnPrimary} mt-4 w-full`} onClick={close} />
        </nav>
      )}
    </header>
  );
}
