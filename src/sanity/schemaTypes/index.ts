import type { SchemaTypeDefinition } from "sanity";
import { craneType } from "./crane";
import { projectType } from "./project";

export const schemaTypes: SchemaTypeDefinition[] = [craneType, projectType];
