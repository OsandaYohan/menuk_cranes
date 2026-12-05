import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Use", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use">
      <p>By using this website you agree to these terms.</p>
      <h2>Crane listings</h2>
      <p>
        We work to keep specifications, photos and availability accurate, but listings are for information only and may change without notice. Please confirm all details with {site.name} and inspect the crane before purchase.
      </p>
      <h2>Prices</h2>
      <p>Prices are not shown on this website. Contact us for a quotation. A quotation is not an offer until confirmed in writing by {site.name}.</p>
      <h2>Content</h2>
      <p>Photos and text on this website belong to {site.name} unless stated otherwise. Brand names belong to their owners.</p>
      <h2>Contact</h2>
      <p>Questions about these terms: <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </LegalPage>
  );
}
