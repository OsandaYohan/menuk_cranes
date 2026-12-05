import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { WhatsAppCallout } from "@/components/WhatsAppCallout";
import { CheckIcon } from "@/components/icons";
import { ImageSlot } from "@/components/ImageSlot";
import { services } from "@/lib/content";
import { getSiteImages, slotAlt } from "@/lib/siteImages";

export const metadata: Metadata = {
  title: "Services",
  description: "Import on order from Japan, pre-delivery inspection, handover, spare parts and after-sales support for crane buyers in Sri Lanka.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const images = await getSiteImages();
  return (
    <>
      <PageHeader slot="headerServices" title="Services" intro="Support from choosing the right crane to keeping it working." crumbs={[{ label: "Services" }]} />
      <section className="py-12 sm:py-16">
        <div className="container-x space-y-14 sm:space-y-20">
          {services.map((s, i) => (
            <article key={s.id} id={s.id} className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <ImageSlot ratio="3/2" image={images[s.image]} alt={slotAlt(s.image)} className={`rounded-lg ${i % 2 ? "lg:order-2" : ""}`} sizes="(min-width: 1024px) 50vw, 100vw" />
              <div>
                <p className="eyebrow mb-2">Service {i + 1}</p>
                <h2 className="text-3xl font-bold">{s.title}</h2>
                <p className="mt-3 text-steel-700">{s.text}</p>
                <ul className="mt-5 space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-dark" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <WhatsAppCallout title="Need a crane that is not in stock?" text="Tell us the brand, model or capacity and we will look for it in Japan." />
    </>
  );
}
