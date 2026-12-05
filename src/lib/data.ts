import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/client";
import { allCranesQuery, craneBySlugQuery, projectsQuery } from "@/sanity/queries";
import type { CraneCard, CraneDetail, Project } from "./types";

/**
 * All reads from Sanity go through here. Results are cached and tagged;
 * the Sanity webhook at /api/revalidate clears the tags when staff publish.
 * When Sanity is not configured yet, every reader returns empty data.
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

export async function getAllCranes(): Promise<CraneCard[]> {
  "use cache";
  cacheTag("cranes");
  cacheLife("hours");
  return fetchSafe<CraneCard[]>(allCranesQuery, {}, []);
}

export async function getCrane(slug: string): Promise<CraneDetail | null> {
  "use cache";
  cacheTag("cranes", `crane:${slug}`);
  cacheLife("hours");
  return fetchSafe<CraneDetail | null>(craneBySlugQuery, { slug }, null);
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheTag("projects");
  cacheLife("hours");
  return fetchSafe<Project[]>(projectsQuery, {}, []);
}
