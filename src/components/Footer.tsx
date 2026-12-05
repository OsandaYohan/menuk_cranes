import Link from "next/link";
import { brands } from "@/lib/options";
import { mainNav, site } from "@/lib/site";
import { FacebookIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";
import { Logo } from "./Logo";
import { whatsappLink } from "@/lib/crane";

export function Footer() {
  return (
    <footer className="bg-ink text-steel-200">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo light />
          <p className="text-sm leading-relaxed text-steel-300">
            Importer of used Kato, Tadano and Kobelco cranes from Japan, serving buyers across Sri Lanka since {site.since}.
          </p>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm hover:text-white">
            <FacebookIcon className="h-5 w-5" /> Follow us on Facebook
          </a>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">Cranes</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/cranes" className="hover:text-white">All cranes for sale</Link></li>
            {brands.map((b) => (
              <li key={b.value}><Link href={`/cranes/${b.value}`} className="hover:text-white">{b.title} cranes</Link></li>
            ))}
            <li><Link href="/cranes?status=arriving" className="hover:text-white">Arriving soon</Link></li>
            <li><Link href="/cranes/sold" className="hover:text-white">Sold cranes</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">Company</h2>
          <ul className="space-y-2 text-sm">
            {mainNav.filter((n) => n.href !== "/cranes").map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-white">{n.label}</Link></li>
            ))}
            <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link href="/quote" className="hover:text-white">Get a Quote</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">Contact</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {site.address.full}</li>
            <li><a href={site.phoneHref} className="flex gap-3 hover:text-white"><PhoneIcon className="h-4 w-4 shrink-0 text-brand" /> {site.phoneDisplay}</a></li>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white"><WhatsAppIcon className="h-4 w-4 shrink-0 text-brand" /> WhatsApp {site.phoneDisplay}</a></li>
            <li><a href={`mailto:${site.email}`} className="flex gap-3 break-all hover:text-white"><MailIcon className="h-4 w-4 shrink-0 text-brand" /> {site.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-steel-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
