"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav, site } from "@/lib/site";
import { CloseIcon, MenuIcon, PhoneIcon } from "./icons";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
    <header className="sticky top-0 z-30 border-b border-steel-100 bg-white/95 backdrop-blur">
      <div className="hidden bg-ink text-xs text-steel-200 md:block">
        <div className="container-x flex h-9 items-center justify-between">
          <span>Importer of used Japanese cranes since {site.since}</span>
          <div className="flex items-center gap-5">
            <a href={site.phoneHref} className="hover:text-white">{site.phoneDisplay}</a>
            <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
          </div>
        </div>
      </div>
      <div className="container-x flex h-16 items-center justify-between gap-6 md:h-20">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`relative rounded-md px-3 py-2 text-sm font-medium transition ${isActive(item.href) ? "text-ink" : "text-steel-700 hover:text-ink"}`}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                  {isActive(item.href) && <span className="absolute inset-x-3 -bottom-0.5 block h-0.5 rounded bg-brand" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={site.phoneHref} className="hidden items-center gap-2 text-sm font-semibold text-ink xl:flex">
            <PhoneIcon className="h-4 w-4 text-brand-dark" /> {site.phoneDisplay}
          </a>
          <Link href="/quote" className="hidden rounded-md bg-brand px-4 py-2.5 text-sm font-semibold text-ink hover:bg-brand-dark sm:inline-flex">
            Get a Quote
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </div>

    </header>

      {/* Rendered outside <header>: its backdrop-blur would otherwise trap this fixed overlay inside the 64px header. */}
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-ink text-white lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="container-x flex h-16 items-center justify-between">
            <Logo light />
            <button type="button" className="inline-flex h-10 w-10 items-center justify-center" onClick={() => setOpen(false)} aria-label="Close menu">
              <CloseIcon className="h-6 w-6" />
            </button>
          </div>
          <nav aria-label="Mobile" className="container-x flex-1 overflow-y-auto py-6">
            <ul className="space-y-1">
              {[{ href: "/", label: "Home" }, ...mainNav, { href: "/faq", label: "FAQ" }].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-md px-3 py-3 font-display text-2xl font-semibold ${item.href !== "/" && isActive(item.href) ? "text-brand" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <Link href="/quote" onClick={() => setOpen(false)} className="rounded-md bg-brand px-4 py-3 text-center font-semibold text-ink">
                Get a Quote
              </Link>
              <a href={site.phoneHref} className="rounded-md border border-white/20 px-4 py-3 text-center font-semibold">
                Call {site.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
