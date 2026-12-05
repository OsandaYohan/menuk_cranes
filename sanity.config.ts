"use client";

/**
 * Sanity Studio config. The Studio is mounted at /studio on the website,
 * so Menuk Cranes staff can sign in there to add and edit cranes.
 */
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";

export default defineConfig({
  basePath: "/studio",
  title: "Menuk Cranes",
  projectId: projectId || "missing-project-id",
  dataset,
  schema: {
    types: schemaTypes,
    // "Website photos" is a single document, opened from the sidebar; hide it from "Create new".
    templates: (templates) => templates.filter((t) => t.schemaType !== "siteImages"),
  },
  document: {
    actions: (actions, { schemaType }) =>
      schemaType === "siteImages" ? actions.filter((a) => a.action && ["publish", "discardChanges", "restore"].includes(a.action)) : actions,
  },
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: apiVersion })],
});
