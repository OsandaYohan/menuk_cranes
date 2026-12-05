import type { ReactNode } from "react";
import { PageHeader } from "./PageHeader";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHeader title={title} crumbs={[{ label: title }]} />
      <section className="py-12 sm:py-16">
        <div className="container-x max-w-3xl space-y-4 leading-relaxed text-steel-700 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
          {children}
        </div>
      </section>
    </>
  );
}
