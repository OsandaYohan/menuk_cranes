/**
 * Sanity Studio, where Menuk Cranes staff add and edit cranes.
 * Open https://<site>/studio and sign in with the Sanity account they were invited with.
 */
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export { metadata, viewport } from "next-sanity/studio";

/** Built once as /studio; public/_redirects serves it for every /studio/* path. */
export const dynamic = "force-static";
export function generateStaticParams() {
  return [{ tool: [] }];
}

export default function StudioPage() {
  return <NextStudio config={config} />;
}
