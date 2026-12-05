/**
 * Sanity Studio, where Menuk Cranes staff add and edit cranes.
 * Open https://<site>/studio and sign in with the Sanity account they were invited with.
 */
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
