import { defineArrayMember, defineField, defineType } from "sanity";

/** A job or machine at work, shown on the Projects page and the home page strip. */
export const projectType = defineType({
  name: "project",
  title: "Project / gallery item",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "caption", title: "Short caption", type: "text", rows: 2 }),
    defineField({
      name: "images",
      title: "Photos",
      description: "Landscape 3:2, 1800 × 1200 px.",
      type: "array",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
        }),
      ],
    }),
    defineField({ name: "videoUrl", title: "YouTube or Facebook video link", type: "url" }),
    defineField({ name: "date", title: "Date", type: "date" }),
  ],
  orderings: [{ title: "Newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "caption", media: "images.0" } },
});
