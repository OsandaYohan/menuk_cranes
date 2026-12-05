import { client } from "@/sanity/client";
import type { SanityImage } from "./types";

/**
 * Website photos (not crane or project photos).
 * Each slot uses the photo uploaded in Sanity Studio → "Website photos" when there is one,
 * otherwise a temporary free photo from Unsplash (Unsplash License; credits in docs/temporary-photos.md).
 */

type Temp = { id: string; alt: string; credit: string; page: string };
const u = (id: string, alt: string, credit: string, page: string): Temp => ({ id, alt, credit, page });

export const imageSlots = {
  homeHero: { title: "Home: hero banner", group: "home", temp: u("photo-1781356857510-0be2172fecc1", "Mobile crane in an industrial yard", "Jindřich Krumhanzl", "https://unsplash.com/photos/yellow-crane-in-a-sunny-industrial-yard-6fSfmrjqulw") },
  homeYard: { title: "Home: yard photo (Why Menuk)", group: "home", temp: u("photo-1770149683239-e22145da01ab", "Crane truck parked in a yard", "Bernd Dittrich", "https://unsplash.com/photos/a-white-crane-truck-parked-outdoors-near-trees-183kVHdJT_I") },

  aboutHero: { title: "About: hero banner", group: "about", temp: u("photo-1630235547004-48640091f9e5", "Crane working on a road in Japan", "Se. Tsuchiya", "https://unsplash.com/photos/yellow-and-black-crane-near-building-during-daytime-7BUncfhNhSI") },
  aboutYard: { title: "About: yard photo", group: "about", temp: u("photo-1770149683239-e22145da01ab", "Crane truck parked in a yard", "Bernd Dittrich", "https://unsplash.com/photos/a-white-crane-truck-parked-outdoors-near-trees-183kVHdJT_I") },
  aboutOffice: { title: "About: office photo", group: "about", temp: u("photo-1760310936486-4dd450aab2a8", "Workshop wall with tools", "camera obscura", "https://unsplash.com/photos/workshop-wall-with-tools-and-workbench-v-LAxH7JSzI") },
  aboutTeam: { title: "About: team photo", group: "about", temp: u("photo-1670645948617-f06d0d4a92d0", "Tools hanging in a workshop", "Cecep Rahmat", "https://unsplash.com/photos/a-bunch-of-tools-are-hanging-on-a-wall-CuW79v6t51U") },

  headerCranes: { title: "Page header: Cranes for Sale and brand pages", group: "headers", temp: u("photo-1642864258915-fa204759b23f", "Crane mounted on a truck", "Ernie Journeys", "https://unsplash.com/photos/a-crane-that-is-sitting-on-a-truck-GiQoWgtkNzQ") },
  headerSpareParts: { title: "Page header: Spare Parts", group: "headers", temp: u("photo-1766157669300-8ade8059b379", "Hydraulic cylinder close up", "Sergei Nikulin", "https://unsplash.com/photos/close-up-of-an-orange-hydraulic-cylinder-with-bolts-hlcmHZNTjP0") },
  headerServices: { title: "Page header: Services", group: "headers", temp: u("photo-1670121180530-cfcba4438038", "Cargo ship at a dock", "Nathan Cima", "https://unsplash.com/photos/a-large-cargo-ship-at-a-dock-MHXJ9p64Jw8") },
  headerProjects: { title: "Page header: Projects", group: "headers", temp: u("photo-1638517300487-1a7312ef0a33", "Crane lifting a tall structure", "Feng Shan", "https://unsplash.com/photos/a-crane-is-lifting-a-tall-tower-into-the-air-9MjndzkFUC4") },
  headerContact: { title: "Page header: Contact and Get a Quote", group: "headers", temp: u("photo-1781356857510-0be2172fecc1", "Mobile crane in an industrial yard", "Jindřich Krumhanzl", "https://unsplash.com/photos/yellow-crane-in-a-sunny-industrial-yard-6fSfmrjqulw") },
  headerDefault: { title: "Page header: other pages (FAQ, Sold, Privacy, Terms)", group: "headers", temp: u("photo-1593113616591-8baf0374ad42", "Crane against a blue sky", "Vick Bufano", "https://unsplash.com/photos/orange-and-black-crane-under-blue-sky-during-daytime--MpnfxtVelc") },

  serviceImportOnOrder: { title: "Service: Import on order", group: "services", temp: u("photo-1670121180530-cfcba4438038", "Cargo ship at a dock", "Nathan Cima", "https://unsplash.com/photos/a-large-cargo-ship-at-a-dock-MHXJ9p64Jw8") },
  serviceInspection: { title: "Service: Pre-delivery inspection", group: "services", temp: u("photo-1642864258915-fa204759b23f", "Crane mounted on a truck", "Ernie Journeys", "https://unsplash.com/photos/a-crane-that-is-sitting-on-a-truck-GiQoWgtkNzQ") },
  serviceHandover: { title: "Service: Delivery and handover", group: "services", temp: u("photo-1642927778267-4e8b787b325a", "Row of construction machines", "Izzuddin Azzam", "https://unsplash.com/photos/a-row-of-yellow-and-blue-construction-machines-HKBtu2w52DA") },
  serviceAfterSales: { title: "Service: After-sales and spare parts", group: "services", temp: u("photo-1637640125496-31852f042a60", "Box of wrenches and tools", "Isabela Kronemberger", "https://unsplash.com/photos/a-bunch-of-wrenches-and-other-tools-in-a-box-OegFhZfw6Ok") },
  serviceOperatorGuidance: { title: "Service: Operator guidance", group: "services", temp: u("photo-1743043254022-dd33ec3a2416", "Crane working on a city street", "Patrick", "https://unsplash.com/photos/a-crane-works-in-a-crowded-city-street-NEJ2bnwP66U") },

  partsFilters: { title: "Spare parts: Filters", group: "parts", temp: u("photo-1777118947168-b6e806cb80cf", "Pleated filter", "Nihat Kan", "https://unsplash.com/photos/a-yellow-pleated-oil-filter-with-gray-ends-0_TINhcZOK0") },
  partsHydraulics: { title: "Spare parts: Hydraulics", group: "parts", temp: u("photo-1766157669300-8ade8059b379", "Hydraulic cylinder close up", "Sergei Nikulin", "https://unsplash.com/photos/close-up-of-an-orange-hydraulic-cylinder-with-bolts-hlcmHZNTjP0") },
  partsWireRope: { title: "Spare parts: Wire rope", group: "parts", temp: u("photo-1783959842140-5ad60a654bcf", "Coiled steel wire rope", "Joel Simeon", "https://unsplash.com/photos/coiled-rusty-metal-cable-texture-dfehn5sFq4M") },
  partsEngine: { title: "Spare parts: Engine parts", group: "parts", temp: u("photo-1486262715619-67b85e0b08d3", "Engine close up", "Chad Kirchoff", "https://unsplash.com/photos/gray-and-black-engine-xe-e69j6-Ds") },
  partsElectrical: { title: "Spare parts: Electrical", group: "parts", temp: u("photo-1601462904263-f2fa0c851cb9", "Electrical wires", "Frames For Your Heart", "https://unsplash.com/photos/yellow-blue-and-black-coated-wires-iOLHAIaxpDA") },
  partsTyres: { title: "Spare parts: Tyres", group: "parts", temp: u("photo-1753030148890-56e451016a0f", "Rugged tyre tread", "Rob Wingate", "https://unsplash.com/photos/close-up-of-a-tire-with-a-rugged-tread-P4HZDduoRCg") },
} as const;

export type ImageSlotKey = keyof typeof imageSlots;
export type SiteImage = SanityImage | string;
export type SiteImages = Record<ImageSlotKey, SiteImage>;

export const imageSlotGroups = [
  { name: "home", title: "Home" },
  { name: "about", title: "About" },
  { name: "headers", title: "Page headers" },
  { name: "services", title: "Services" },
  { name: "parts", title: "Spare parts" },
] as const;

const tempUrl = (t: Temp) => `https://images.unsplash.com/${t.id}`;

let cache: Promise<SiteImages> | null = null;

/** Read once per build. Falls back to the temporary photo for any slot without an upload. */
export function getSiteImages(): Promise<SiteImages> {
  cache ??= (async () => {
    let uploaded: Partial<Record<ImageSlotKey, SanityImage>> = {};
    if (client) {
      try {
        uploaded = (await client.fetch(`*[_id == "siteImages"][0]`)) ?? {};
      } catch (err) {
        console.error("[sanity] site images query failed", err);
      }
    }
    const out = {} as SiteImages;
    for (const key of Object.keys(imageSlots) as ImageSlotKey[]) {
      const img = uploaded[key];
      out[key] = img?.asset ? img : tempUrl(imageSlots[key].temp);
    }
    return out;
  })();
  return cache;
}

export const slotAlt = (key: ImageSlotKey) => imageSlots[key].temp.alt;
