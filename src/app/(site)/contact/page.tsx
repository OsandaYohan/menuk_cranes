import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { whatsappLink } from "@/lib/crane";
import { localBusinessJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Call, WhatsApp or visit Menuk Cranes at ${site.address.full}. Phone ${site.phoneDisplay}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const cards = [
    { icon: WhatsAppIcon, title: "WhatsApp", value: site.phoneDisplay, href: whatsappLink(), external: true },
    { icon: PhoneIcon, title: "Phone", value: site.phoneDisplay, href: site.phoneHref },
    { icon: MailIcon, title: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: PinIcon, title: "Visit", value: site.address.full, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`, external: true },
  ];
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <PageHeader slot="headerContact" title="Contact Us" intro="Call, WhatsApp or visit our yard. We reply fastest on WhatsApp." crumbs={[{ label: "Contact" }]} />
      <section className="py-12 sm:py-16">
        <div className="container-x">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c) => (
              <li key={c.title}>
                <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex h-full flex-col rounded-lg border border-steel-100 bg-white p-5 transition hover:border-ink hover:shadow-md">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-soft text-brand-dark"><c.icon className="h-5 w-5" /></span>
                  <span className="mt-4 text-sm text-steel-500">{c.title}</span>
                  <span className="mt-1 font-semibold break-words">{c.value}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <EnquiryForm kind="contact" title="Send us a message" />
            <div className="flex flex-col gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-steel-100 bg-steel-100">
                <iframe
                  title="Map to Menuk Cranes"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
              <div className="rounded-lg bg-steel-50 p-5 text-sm">
                <h2 className="text-lg font-bold">Directions</h2>
                <p className="mt-1 text-steel-700">{site.address.full}.</p>
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-semibold text-brand-dark hover:underline">
                  Get directions in Google Maps
                </a>
                {/* Opening hours: add here once Menuk confirms them (also add to localBusinessJsonLd). */}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
