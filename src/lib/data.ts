import { client } from "@/sanity/client";
import { allCranesQuery, craneBySlugQuery, projectsQuery } from "@/sanity/queries";
import type { CraneCard, CraneDetail, Project } from "./types";

/**
 * All reads from Sanity go through here. They run at build time only (static export),
 * so the site is rebuilt whenever staff publish in Sanity (see docs/sanity.md).
 * When Sanity is not configured or unreachable, every reader returns empty data.
 */

async function fetchSafe<T>(query: string, params: Record<string, unknown>, fallback: T): Promise<T> {
  if (!client) return fallback;
  try {
    return (await client.fetch<T>(query, params)) ?? fallback;
  } catch (err) {
    console.error("[sanity] query failed", err);
    return fallback;
  }
}

let cranesPromise: Promise<CraneCard[]> | null = null;

/** Memoised per build worker so each page doesn't refetch the whole list. */
export function getAllCranes(): Promise<CraneCard[]> {
  cranesPromise ??= fetchSafe<CraneCard[]>(allCranesQuery, {}, []);
  return cranesPromise;
}

export function getCrane(slug: string): Promise<CraneDetail | null> {
  return fetchSafe<CraneDetail | null>(craneBySlugQuery, { slug }, null);
}

let projectsPromise: Promise<Project[]> | null = null;

export function getProjects(): Promise<Project[]> {
  projectsPromise ??= fetchSafe<Project[]>(projectsQuery, {}, []);
  return projectsPromise;
}
