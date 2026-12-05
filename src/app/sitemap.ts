import type { MetadataRoute } from "next";
import { getAllCranes } from "@/lib/data";
import { brands } from "@/lib/options";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cranes = await getAllCranes();
  const pages = ["", "/cranes", "/cranes/sold", "/spare-parts", "/services", "/about", "/projects", "/contact", "/quote", "/faq", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : p === "/cranes" ? 0.9 : 0.6 })),
    ...brands.map((b) => ({ url: `${site.url}/cranes/${b.value}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...cranes.map((c) => ({ url: `${site.url}/cranes/${c.slug}`, changeFrequency: "weekly" as const, priority: c.status === "sold" ? 0.3 : 0.8 })),
  ];
}
