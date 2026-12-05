/** Shared option lists, used by the Sanity schema, the filters and the labels on the site. */

export const brands = [
  { value: "kato", title: "Kato" },
  { value: "tadano", title: "Tadano" },
  { value: "kobelco", title: "Kobelco" },
] as const;

export const craneTypes = [
  { value: "rough-terrain", title: "Rough terrain crane" },
  { value: "truck", title: "Truck crane" },
  { value: "crawler", title: "Crawler crane" },
  { value: "boom-truck", title: "Boom truck" },
] as const;

export const statuses = [
  { value: "available", title: "Available" },
  { value: "reserved", title: "Reserved" },
  { value: "arriving", title: "Arriving soon" },
  { value: "sold", title: "Sold" },
] as const;

export const conditions = [
  { value: "imported-used", title: "Imported, used" },
  { value: "not-used-locally", title: "Not used locally" },
  { value: "locally-used", title: "Locally used" },
  { value: "reconditioned", title: "Reconditioned" },
] as const;

export type Brand = (typeof brands)[number]["value"];
export type CraneType = (typeof craneTypes)[number]["value"];
export type Status = (typeof statuses)[number]["value"];

export function labelFor(list: readonly { value: string; title: string }[], value?: string | null) {
  return list.find((o) => o.value === value)?.title ?? value ?? "";
}

export const brandSlugs = brands.map((b) => b.value) as readonly string[];
