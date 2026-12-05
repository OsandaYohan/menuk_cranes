import type { SchemaTypeDefinition } from "sanity";
import { craneType } from "./crane";
import { projectType } from "./project";
import { siteImagesType } from "./siteImages";

export const schemaTypes: SchemaTypeDefinition[] = [craneType, projectType, siteImagesType];
