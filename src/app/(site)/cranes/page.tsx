import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalogue, CatalogueSkeleton } from "@/components/CatalogueSection";
import { PageHeader } from "@/components/PageHeader";
import { WhatsAppCallout } from "@/components/WhatsAppCallout";

export const metadata: Metadata = {
  title: "Cranes for Sale in Sri Lanka",
  description: "Used Kato, Tadano and Kobelco cranes for sale in Sri Lanka, imported from Japan. Filter by brand, type, capacity and year. Contact for price.",
  alternates: { canonical: "/cranes" },
};

export default function CranesPage() {
  return (
    <>
      <PageHeader slot="headerCranes" title="Cranes for Sale" intro="Used Japanese cranes in stock at our yard and arriving from Japan. Contact us for prices." crumbs={[{ label: "Cranes for Sale" }]} />
      <section className="py-12 sm:py-16">
        <div className="container-x">
          <Suspense fallback={<CatalogueSkeleton />}>
            <Catalogue />
          </Suspense>
        </div>
      </section>
      <WhatsAppCallout title="Can't find the crane you need?" text="We import on order. Tell us the brand, model or capacity and we will look for it in Japan." />
    </>
  );
}
