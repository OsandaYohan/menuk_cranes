import { defineField, defineType } from "sanity";
import { imageSlotGroups, imageSlots } from "../../lib/siteImages";

/**
 * Singleton: one photo per fixed spot on the website.
 * An empty field keeps the temporary photo; upload a photo to replace it.
 */
export const siteImagesType = defineType({
  name: "siteImages",
  title: "Website photos",
  type: "document",
  groups: imageSlotGroups.map((g, i) => ({ name: g.name, title: g.title, default: i === 0 })),
  fields: Object.entries(imageSlots).map(([name, slot]) =>
    defineField({
      name,
      title: slot.title,
      description: "Leave empty to keep the temporary photo. Upload a landscape photo; you can set the focus point after uploading.",
      type: "image",
      group: slot.group,
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text (what the photo shows)", type: "string" })],
    }),
  ),
  preview: { prepare: () => ({ title: "Website photos" }) },
});
