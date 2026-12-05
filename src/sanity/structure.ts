import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Menuk Cranes")
    .items([
      S.listItem()
        .title("Cranes in stock")
        .child(
          S.documentList()
            .title("Cranes in stock")
            .filter('_type == "crane" && status != "sold"')
            .defaultOrdering([{ field: "_createdAt", direction: "desc" }]),
        ),
      S.listItem()
        .title("Sold cranes")
        .child(S.documentList().title("Sold cranes").filter('_type == "crane" && status == "sold"')),
      S.divider(),
      S.documentTypeListItem("crane").title("All cranes"),
      S.documentTypeListItem("project").title("Projects and gallery"),
      S.divider(),
      S.listItem()
        .title("Website photos")
        .id("siteImages")
        .child(S.document().schemaType("siteImages").documentId("siteImages").title("Website photos")),
    ]);
