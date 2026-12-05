import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHeader } from "@/components/PageHeader";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { craneTitle } from "@/lib/crane";
import { getAllCranes } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a Quote",
  description: "Request a price for a crane in stock, or ask Menuk Cranes to source one from Japan.",
  alternates: { canonical: "/quote" },
};

export default function QuotePage({ searchParams }: PageProps<"/quote">) {
  return (
    <>
      <PageHeader title="Get a Quote" intro="Tell us which crane you are interested in and we will get back to you with a price." crumbs={[{ label: "Get a Quote" }]} />
      <section className="py-12 sm:py-16">
        <div className="container-x grid gap-10 lg:grid-cols-[3fr_2fr]">
          <Suspense fallback={<EnquiryForm kind="quote" />}>
            <QuoteForm searchParams={searchParams} />
          </Suspense>
          <aside className="space-y-4">
            <div className="rounded-lg bg-ink p-6 text-white">
              <h2 className="text-2xl font-bold">Prefer WhatsApp?</h2>
              <p className="mt-2 text-steel-200">Most buyers get their answer fastest on WhatsApp at {site.phoneDisplay}.</p>
              <WhatsAppButton className="mt-5" />
            </div>
            <div className="rounded-lg border border-steel-100 p-6">
              <h2 className="text-lg font-bold">Crane not in stock?</h2>
              <p className="mt-2 text-sm text-steel-700">Describe the brand, model or capacity in the message and we will look for it in Japan.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

async function QuoteForm({ searchParams }: { searchParams: PageProps<"/quote">["searchParams"] }) {
  const [{ crane: slug }, cranes] = await Promise.all([searchParams, getAllCranes()]);
  const stock = cranes.filter((c) => c.status !== "sold");
  const label = (c: (typeof stock)[number]) => `${craneTitle(c)}${c.reference ? `, ref ${c.reference}` : ""}`;
  const selected = typeof slug === "string" ? stock.find((c) => c.slug === slug) : undefined;
  return <EnquiryForm kind="quote" title="Quote request" crane={selected ? label(selected) : undefined} craneOptions={stock.map(label)} />;
}
