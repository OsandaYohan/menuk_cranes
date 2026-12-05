import type { Metadata } from "next";
import { ImageSlot } from "@/components/ImageSlot";
import { WhatsAppCallout } from "@/components/WhatsAppCallout";
import { Section, SectionHeading } from "@/components/ui";
import { importSteps, whyMenuk } from "@/lib/content";
import { site } from "@/lib/site";
import { getSiteImages, slotAlt } from "@/lib/siteImages";

export const metadata: Metadata = {
  title: "About Us",
  description: `Menuk Cranes has imported Japanese cranes and heavy machinery for Sri Lankan buyers since ${site.since}.`,
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const images = await getSiteImages();
  return (
    <>
      {/* About uses the 16:9 hero slot (4:5 on mobile) */}
      <section className="relative bg-ink">
        <ImageSlot ratio="16/9" ratioClassName="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]" image={images.aboutHero} alt={slotAlt("aboutHero")} priority className="opacity-45" compact />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="container-x pb-10 sm:pb-14">
            <p className="eyebrow mb-2 text-brand">About Menuk Cranes</p>
            <h1 className="max-w-3xl text-4xl font-extrabold text-white sm:text-6xl">Japanese cranes for Sri Lanka since {site.since}</h1>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-2">Our story</p>
            <h2 className="text-3xl font-bold sm:text-4xl">Quality cranes and support since {site.since}</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-steel-700">
              <p>
                Menuk Cranes has supplied Japanese cranes and heavy machinery to buyers in Sri Lanka since {site.since}. We import used Kato, Tadano and Kobelco cranes directly from Japan and sell them from our base in Makola.
              </p>
              <p>
                Our aim is simple: quality cranes, honest advice and support that continues after the sale, from genuine spare parts to technical help.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <ImageSlot ratio="3/2" image={images.aboutYard} alt={slotAlt("aboutYard")} className="col-span-2 rounded-lg" sizes="(min-width: 1024px) 50vw, 100vw" />
            <ImageSlot ratio="3/2" image={images.aboutOffice} alt={slotAlt("aboutOffice")} className="rounded-lg" sizes="25vw" />
            <ImageSlot ratio="3/2" image={images.aboutTeam} alt={slotAlt("aboutTeam")} className="rounded-lg" sizes="25vw" />
          </div>
        </div>
      </Section>

      <section className="bg-steel-50 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="What we stand for" title="Why buyers choose Menuk" />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyMenuk.map((w) => (
              <li key={w.title} className="rounded-lg border border-steel-100 bg-white p-6">
                <h3 className="text-lg font-bold">{w.title}</h3>
                <p className="mt-2 text-sm text-steel-700">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section>
        <SectionHeading eyebrow="Japan sourcing" title="How importing works" />
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {importSteps.map((s, i) => (
            <li key={s.title} className="border-t-4 border-brand pt-4">
              <span className="font-display text-sm font-bold text-brand-dark">Step {i + 1}</span>
              <h3 className="mt-1 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-steel-700">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <WhatsAppCallout title="Visit our yard" text={`Come and see the cranes in person at ${site.address.full}. Message us first on WhatsApp so the right person is there to meet you.`} />
    </>
  );
}
