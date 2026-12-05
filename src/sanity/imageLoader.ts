/**
 * next/image loader for the static export. Sanity CDN and Unsplash URLs are resized by
 * their CDNs (keeping the slot's crop ratio); local files under /public are served as they are.
 */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("https://cdn.sanity.io/") && !src.startsWith("https://images.unsplash.com/")) return src;
  const url = new URL(src);
  const w = Number(url.searchParams.get("w"));
  const h = Number(url.searchParams.get("h"));
  if (w && h) url.searchParams.set("h", String(Math.round((h * width) / w)));
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  if (!url.searchParams.has("auto")) url.searchParams.set("auto", "format");
  return url.toString();
}
