import type { PortableTextBlock } from "next-sanity";
import type { Brand, CraneType, Status } from "./options";

export type SanityImage = {
  _type: "image";
  asset?: { _ref: string; _type: "reference" };
  alt?: string;
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
};

export type CraneCard = {
  _id: string;
  brand: Brand;
  model: string;
  year?: number;
  slug: string;
  reference?: string;
  status: Status;
  craneType?: CraneType;
  featured?: boolean;
  summary?: string;
  capacityTonnes?: number;
  hours?: number;
  location?: string;
  mainImage?: SanityImage;
};

export type CraneDetail = CraneCard & {
  description?: PortableTextBlock[];
  boomLength?: string;
  maxLiftHeight?: string;
  engine?: string;
  drive?: string;
  operatingWeight?: string;
  condition?: string;
  extraSpecs?: { _key: string; label: string; value: string }[];
  gallery?: (SanityImage & { _key: string })[];
  videoUrl?: string;
  loadChartUrl?: string;
};

export type Project = {
  _id: string;
  title: string;
  caption?: string;
  images?: (SanityImage & { _key: string })[];
  videoUrl?: string;
  date?: string;
};
