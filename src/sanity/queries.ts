import { groq } from "next-sanity";

const craneCardFields = /* groq */ `
  _id,
  brand,
  model,
  year,
  "slug": slug.current,
  reference,
  status,
  craneType,
  featured,
  summary,
  capacityTonnes,
  hours,
  location,
  mainImage{..., alt}
`;

export const allCranesQuery = groq`*[_type == "crane" && defined(slug.current)] | order(_createdAt desc){${craneCardFields}}`;

export const craneBySlugQuery = groq`*[_type == "crane" && slug.current == $slug][0]{
  ${craneCardFields},
  description,
  boomLength,
  maxLiftHeight,
  engine,
  drive,
  operatingWeight,
  condition,
  extraSpecs,
  gallery[]{..., alt},
  videoUrl,
  "loadChartUrl": loadChart.asset->url
}`;

export const projectsQuery = groq`*[_type == "project"] | order(coalesce(date, _createdAt) desc){
  _id, title, caption, images[]{..., alt}, videoUrl, date
}`;
