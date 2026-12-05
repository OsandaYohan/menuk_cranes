import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

/**
 * Sanity webhook: called when staff publish a crane or project,
 * so the site shows the change within seconds. Set up in docs/sanity.md.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return NextResponse.json({ error: "SANITY_REVALIDATE_SECRET is not set" }, { status: 500 });

  const { isValidSignature, body } = await parseBody<{ _type?: string; slug?: { current?: string } | string }>(req, secret, true);
  if (!isValidSignature) return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  if (!body?._type) return NextResponse.json({ error: "Missing _type" }, { status: 400 });

  const tags: string[] = [];
  if (body._type === "crane") {
    tags.push("cranes");
    const slug = typeof body.slug === "string" ? body.slug : body.slug?.current;
    if (slug) tags.push(`crane:${slug}`);
  } else if (body._type === "project") {
    tags.push("projects");
  }
  // expire: 0 so a crane marked Sold never shows as Available to the next visitor.
  tags.forEach((t) => revalidateTag(t, { expire: 0 }));
  return NextResponse.json({ revalidated: tags });
}
