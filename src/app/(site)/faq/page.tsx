import type { Metadata } from "next";
import { Faq, faqJsonLd } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { WhatsAppCallout } from "@/components/WhatsAppCallout";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about buying an imported Japanese crane from Menuk Cranes.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHeader title="Frequently Asked Questions" crumbs={[{ label: "FAQ" }]} />
      <section className="py-12 sm:py-16">
        <div className="container-x max-w-3xl">
          <Faq items={faqs} />
        </div>
      </section>
      <WhatsAppCallout title="Still have a question?" />
    </>
  );
}
