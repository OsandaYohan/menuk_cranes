import { brands, craneTypes, labelFor, statuses } from "./options";
import { site } from "./site";
import type { CraneCard } from "./types";

export function craneName(c: Pick<CraneCard, "brand" | "model">) {
  return `${labelFor(brands, c.brand)} ${c.model}`.trim();
}

export function craneTitle(c: Pick<CraneCard, "brand" | "model" | "year">) {
  return c.year ? `${craneName(c)} (${c.year})` : craneName(c);
}

export const statusLabel = (s?: string) => labelFor(statuses, s);
export const typeLabel = (t?: string) => labelFor(craneTypes, t);

/** wa.me link. With a crane, the message is pre-filled with its name, year and stock reference. */
export function whatsappLink(crane?: Pick<CraneCard, "brand" | "model" | "year" | "reference">, text?: string) {
  let message = text ?? "Hi Menuk Cranes, I'd like to know more about your cranes.";
  if (crane) {
    message = `Hi, I'm interested in the ${craneTitle(crane)}${crane.reference ? `, ref ${crane.reference}` : ""}.`;
  }
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const formatNumber = (n: number) => new Intl.NumberFormat("en-LK").format(n);

/**
 * Temporary photo per brand, shown until staff upload a main photo for the crane in Sanity.
 * Free Unsplash photos (credits in docs/temporary-photos.md). Not photos of the actual unit.
 */
const tempCranePhotos: Record<string, string> = {
  kato: "photo-1586458995526-09ce6839babe",
  tadano: "photo-1743043254022-dd33ec3a2416",
  kobelco: "photo-1770149683239-e22145da01ab",
};
export function tempCranePhoto(brand?: string) {
  return `https://images.unsplash.com/${tempCranePhotos[brand ?? ""] ?? tempCranePhotos.kato}`;
}
