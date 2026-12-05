import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ImageSlot } from "@/components/ImageSlot";
import { PageHeader } from "@/components/PageHeader";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Section, SectionHeading } from "@/components/ui";
import { partCategories } from "@/lib/content";
import { getSiteImages } from "@/lib/siteImages";
import { brands } from "@/lib/options";

export const metadata: Metadata = {
  title: "Crane Spare Parts",
  description: "Genuine spare parts for Kato, Tadano and Kobelco cranes in Sri Lanka. Send a part number or photo and Menuk Cranes will reply.",
  alternates: { canonical: "/spare-parts" },
};

export default async function SparePartsPage() {
  const images = await getSiteImages();
  return (
    <>
      <PageHeader slot="headerSpareParts" title="Spare Parts" intro="Genuine spare parts and technical support for Kato, Tadano and Kobelco cranes." crumbs={[{ label: "Spare Parts" }]} />

      <Section>
        <SectionHeading eyebrow="Categories" title="Parts we can supply" intro="Not sure what the part is called? Send us a photo or the part number and we will find it." />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {partCategories.map((c) => (
            <li key={c.title} className="flex gap-4 rounded-lg border border-steel-100 bg-white p-4">
              <ImageSlot ratio="1/1" image={images[c.image]} sizes="112px" alt={`${c.title} spare parts`} className="w-24 shrink-0 rounded-md sm:w-28" compact />
              <div>
                <h3 className="text-lg font-bold">{c.title}</h3>
                <p className="mt-1 text-sm text-steel-700">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-3 rounded-lg bg-steel-50 p-5">
          <span className="text-sm font-semibold">Brands supported:</span>
          {brands.map((b) => (
            <span key={b.value} className="rounded-full bg-white px-3 py-1 text-sm font-semibold shadow-sm">{b.title}</span>
          ))}
        </div>
      </Section>

      <section id="enquiry" className="scroll-mt-24 bg-steel-50 py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[2fr_3fr]">
          <div>
            <p className="eyebrow mb-2">Parts enquiry</p>
            <h2 className="text-3xl font-bold sm:text-4xl">Tell us which part you need</h2>
            <p className="mt-3 text-steel-700">Include the machine model and, if you have it, the part number or a photo of the part. The fastest way is often a photo on WhatsApp.</p>
            <WhatsAppButton label="Send a photo on WhatsApp" className="mt-6" />
          </div>
          <EnquiryForm kind="parts" />
        </div>
      </section>
    </>
  );
}
