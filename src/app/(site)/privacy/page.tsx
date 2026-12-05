import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>This policy explains how {site.name} uses the information you share with us through this website.</p>
      <h2>What we collect</h2>
      <ul>
        <li>The details you enter in our forms: name, phone number, email, the crane or part you ask about, your message, and any photo you attach.</li>
        <li>Basic usage data collected by Google Tag Manager and Google Analytics, such as pages visited and the buttons you tap.</li>
      </ul>
      <h2>How we use it</h2>
      <p>We use your details only to reply to your enquiry and to follow up about the crane or part you asked about. We do not sell your information.</p>
      <h2>Where it is kept</h2>
      <p>Enquiries are sent to our email inbox and may be kept in a private spreadsheet so that no enquiry is missed.</p>
      <h2>WhatsApp</h2>
      <p>When you tap a WhatsApp button, the conversation happens in WhatsApp and is covered by WhatsApp&apos;s own privacy policy.</p>
      <h2>Contact</h2>
      <p>To ask what information we hold about you, or to have it deleted, email <a className="underline" href={`mailto:${site.email}`}>{site.email}</a> or call {site.phoneDisplay}.</p>
    </LegalPage>
  );
}
