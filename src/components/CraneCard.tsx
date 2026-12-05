import Link from "next/link";
import { craneName, formatNumber, tempCranePhoto, typeLabel, whatsappLink } from "@/lib/crane";
import type { CraneCard as CraneCardT } from "@/lib/types";
import { ImageSlot } from "./ImageSlot";
import { StatusBadge } from "./StatusBadge";
import { WhatsAppIcon } from "./icons";

export function CraneCard({ crane, priority }: { crane: CraneCardT; priority?: boolean }) {
  const name = craneName(crane);
  const href = `/cranes/${crane.slug}`;
  const facts = [
    crane.capacityTonnes != null && { label: "Capacity", value: `${crane.capacityTonnes} t` },
    crane.year && { label: "Year", value: String(crane.year) },
    crane.hours != null && { label: "Hours", value: formatNumber(crane.hours) },
    crane.location && { label: "Location", value: crane.location },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-steel-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={href} className="relative block" tabIndex={-1} aria-hidden>
        <ImageSlot ratio="4/3" image={crane.mainImage?.asset ? crane.mainImage : tempCranePhoto(crane.brand)} alt={name} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" priority={priority} compact />
        <StatusBadge status={crane.status} className="absolute top-3 left-3" />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        {crane.craneType && <p className="text-xs font-medium tracking-wide text-steel-500 uppercase">{typeLabel(crane.craneType)}</p>}
        <h3 className="mt-1 text-xl font-bold">
          <Link href={href} className="hover:text-brand-dark">{name}</Link>
        </h3>
        {crane.reference && <p className="text-xs text-steel-500">Ref {crane.reference}</p>}
        {facts.length > 0 && (
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-xs text-steel-500">{f.label}</dt>
                <dd className="font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <p className="mt-4 text-sm font-semibold text-brand-dark">Contact for price</p>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
          <a
            href={whatsappLink(crane)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-whatsapp-dark px-3 py-2.5 text-sm font-semibold text-white hover:bg-[#0f7a41]"
          >
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp
          </a>
          <Link href={href} className="inline-flex items-center justify-center rounded-md border border-steel-300 px-3 py-2.5 text-sm font-semibold hover:border-ink">
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}

/** Same footprint as a card, for loading states. */
export function CraneCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border border-steel-100 bg-white">
      <div className="placeholder-surface aspect-[4/3] animate-pulse" />
      <div className="space-y-3 p-5">
        <div className="h-3 w-24 rounded bg-steel-100" />
        <div className="h-5 w-40 rounded bg-steel-100" />
        <div className="h-16 rounded bg-steel-50" />
      </div>
    </div>
  );
}
