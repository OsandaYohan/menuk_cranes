import { defineArrayMember, defineField, defineType } from "sanity";
import { brands, conditions, craneTypes, statuses, labelFor } from "../../lib/options";

/**
 * One crane in stock. There is deliberately no price field: the site always says "Contact for price".
 */
export const craneType = defineType({
  name: "crane",
  title: "Crane",
  type: "document",
  groups: [
    { name: "main", title: "Main", default: true },
    { name: "specs", title: "Specifications" },
    { name: "media", title: "Photos and files" },
  ],
  fields: [
    defineField({
      name: "brand",
      title: "Brand",
      type: "string",
      group: "main",
      options: { list: [...brands], layout: "radio", direction: "horizontal" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "model",
      title: "Model",
      description: 'For example "KR-22H". Do not repeat the brand name.',
      type: "string",
      group: "main",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "year",
      title: "Year of manufacture",
      type: "number",
      group: "main",
      validation: (r) => r.integer().min(1960).max(new Date().getFullYear() + 1),
    }),
    defineField({
      name: "slug",
      title: "Web address",
      description: 'Click "Generate" after filling brand, model and year.',
      type: "slug",
      group: "main",
      options: {
        source: (doc) => [doc.brand, doc.model, doc.year].filter(Boolean).join("-"),
        maxLength: 96,
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "reference",
      title: "Stock reference",
      description: 'Your internal code, for example "MC-014". Shown on the page and in WhatsApp messages.',
      type: "string",
      group: "main",
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      group: "main",
      options: { list: [...statuses], layout: "radio", direction: "horizontal" },
      initialValue: "available",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "craneType",
      title: "Crane type",
      type: "string",
      group: "main",
      options: { list: [...craneTypes], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "featured",
      title: "Show on home page",
      type: "boolean",
      group: "main",
      initialValue: false,
    }),
    defineField({
      name: "summary",
      title: "Short summary",
      description: "One or two sentences shown on the crane card and in search results.",
      type: "text",
      rows: 3,
      group: "main",
      validation: (r) => r.max(220),
    }),
    defineField({
      name: "description",
      title: "Full description",
      type: "array",
      group: "main",
      of: [defineArrayMember({ type: "block", styles: [{ title: "Normal", value: "normal" }, { title: "Heading", value: "h3" }] })],
    }),

    defineField({ name: "capacityTonnes", title: "Maximum capacity (tonnes)", type: "number", group: "specs" }),
    defineField({ name: "boomLength", title: "Boom length", description: 'For example "6.7 to 28.0 m"', type: "string", group: "specs" }),
    defineField({ name: "maxLiftHeight", title: "Maximum lift height", description: 'For example "28.7 m (boom only)"', type: "string", group: "specs" }),
    defineField({ name: "hours", title: "Operating hours", type: "number", group: "specs" }),
    defineField({ name: "engine", title: "Engine", type: "string", group: "specs" }),
    defineField({ name: "drive", title: "Drive / steering", description: 'For example "4WD"', type: "string", group: "specs" }),
    defineField({ name: "operatingWeight", title: "Operating weight", description: 'For example "approx. 24,000 kg"', type: "string", group: "specs" }),
    defineField({
      name: "condition",
      title: "Condition",
      type: "string",
      group: "specs",
      options: { list: [...conditions] },
    }),
    defineField({ name: "location", title: "Location", description: 'For example "Makola yard" or "In shipment from Japan"', type: "string", group: "specs" }),
    defineField({
      name: "extraSpecs",
      title: "Other specifications",
      type: "array",
      group: "specs",
      of: [
        defineArrayMember({
          type: "object",
          name: "spec",
          fields: [
            defineField({ name: "label", title: "Label", type: "string", validation: (r) => r.required() }),
            defineField({ name: "value", title: "Value", type: "string", validation: (r) => r.required() }),
          ],
          preview: { select: { title: "label", subtitle: "value" } },
        }),
      ],
    }),

    defineField({
      name: "mainImage",
      title: "Main photo",
      description: "Landscape 4:3, 1600 × 1200 px. Front three-quarter view works best.",
      type: "image",
      group: "media",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
    defineField({
      name: "gallery",
      title: "Gallery",
      description: "6 to 15 photos, landscape 4:3, 1600 × 1200 px.",
      type: "array",
      group: "media",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
        }),
      ],
      options: { layout: "grid" },
    }),
    defineField({
      name: "videoUrl",
      title: "YouTube or Facebook video link",
      type: "url",
      group: "media",
    }),
    defineField({
      name: "loadChart",
      title: "Load chart (PDF)",
      type: "file",
      group: "media",
      options: { accept: "application/pdf" },
    }),
  ],
  orderings: [
    { title: "Newest first", name: "createdDesc", by: [{ field: "_createdAt", direction: "desc" }] },
    { title: "Status", name: "status", by: [{ field: "status", direction: "asc" }] },
  ],
  preview: {
    select: { brand: "brand", model: "model", year: "year", status: "status", media: "mainImage", reference: "reference" },
    prepare({ brand, model, year, status, media, reference }) {
      return {
        title: [labelFor(brands, brand), model, year ? `(${year})` : ""].filter(Boolean).join(" "),
        subtitle: [labelFor(statuses, status), reference].filter(Boolean).join(" · "),
        media,
      };
    },
  },
});
