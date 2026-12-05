import type { Metadata } from "next";
import { Suspense } from "react";
import { CraneCard } from "@/components/CraneCard";
import { PageHeader } from "@/components/PageHeader";
import { WhatsAppCallout } from "@/components/WhatsAppCallout";
import { ButtonLink } from "@/components/ui";
import { getAllCranes } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sold Cranes",
  description: "Cranes Menuk Cranes has sold to buyers across Sri Lanka.",
  alternates: { canonical: "/cranes/sold" },
};

export default function SoldPage() {
  return (
    <>
      <PageHeader title="Sold Cranes" intro="Cranes we have imported and sold to buyers in Sri Lanka." crumbs={[{ href: "/cranes", label: "Cranes for Sale" }, { label: "Sold" }]} />
      <section className="py-12 sm:py-16">
        <div className="container-x">
          <Suspense fallback={<div className="h-64 rounded-lg bg-steel-50" />}>
            <SoldList />
          </Suspense>
        </div>
      </section>
      <WhatsAppCallout title="Want one like these?" />
    </>
  );
}

async function SoldList() {
  const sold = (await getAllCranes()).filter((c) => c.status === "sold");
  if (sold.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-steel-300 bg-steel-50 px-6 py-14 text-center">
        <h2 className="text-2xl font-bold">Sold cranes will appear here</h2>
        <p className="mx-auto mt-2 max-w-xl text-steel-700">When a crane is sold it moves to this page instead of disappearing.</p>
        <ButtonLink href="/cranes" className="mt-6">See cranes for sale</ButtonLink>
      </div>
    );
  }
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {sold.map((c) => <li key={c._id}><CraneCard crane={c} /></li>)}
    </ul>
  );
}
