import Link from "next/link";
import type { ReactNode } from "react";
import { ImageSlot, SlotTag } from "./ImageSlot";

type Crumb = { href?: string; label: string };

/** Top of inner pages: a 3:1 header photo slot (shorter on mobile) with the title over it. */
export function PageHeader({ title, intro, crumbs, eyebrow, imageLabel }: { title: string; intro?: ReactNode; crumbs?: Crumb[]; eyebrow?: string; imageLabel?: string }) {
  return (
    <section className="relative bg-ink">
      <ImageSlot
        ratio="3/1"
        ratioClassName="aspect-[3/2] sm:aspect-[3/1]"
        alt={`${title} header photo`}
        label={imageLabel ?? "Page header photo"}
        className="opacity-25"
        compact
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
      <SlotTag text="Header photo · 3:1 · 2400 × 800" />
      <div className="absolute inset-0 flex items-end">
        <div className="container-x pb-8 sm:pb-12">
          {crumbs && (
            <nav aria-label="Breadcrumb" className="mb-3 text-xs text-steel-300">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                {crumbs.map((c) => (
                  <li key={c.label} className="flex items-center gap-1.5">
                    <span aria-hidden>/</span>
                    {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span className="text-steel-200">{c.label}</span>}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {eyebrow && <p className="eyebrow mb-2 text-brand">{eyebrow}</p>}
          <h1 className="text-3xl font-bold text-white sm:text-5xl">{title}</h1>
          {intro && <div className="mt-3 max-w-2xl text-sm text-steel-200 sm:text-lg">{intro}</div>}
        </div>
      </div>
    </section>
  );
}
