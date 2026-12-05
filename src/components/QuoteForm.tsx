"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm } from "./EnquiryForm";

/** Reads ?crane=<slug> in the browser (the site is static) and pre-selects that crane. */
export function QuoteForm({ options }: { options: { slug: string; label: string }[] }) {
  const slug = useSearchParams().get("crane");
  const selected = slug ? options.find((o) => o.slug === slug) : undefined;
  return <EnquiryForm key={selected?.slug ?? "none"} kind="quote" title="Quote request" crane={selected?.label} craneOptions={options.map((o) => o.label)} />;
}
