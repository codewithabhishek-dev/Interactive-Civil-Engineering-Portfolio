import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

const KNOWN_TAGS = new Set([
  "profile",
  "siteSettings",
  "project",
  "projectCategory",
  "education",
  "experience",
  "expertise",
]);

/**
 * Sanity webhook target. Configure the webhook with a `secret` header value equal to
 * SANITY_REVALIDATE_SECRET and a projection of `{ "type": _type }`.
 */
export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret || request.headers.get("x-revalidate-secret") !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as {
    type?: string;
  } | null;
  const tag = body?.type;
  if (!tag || !KNOWN_TAGS.has(tag)) {
    return NextResponse.json(
      { error: "Unknown content type" },
      { status: 400 },
    );
  }

  // Project cards embed category data, so a category edit refreshes projects too.
  const tags = tag === "projectCategory" ? [tag, "project"] : [tag];
  tags.forEach((value) => revalidateTag(value, "max"));
  return NextResponse.json({ revalidated: tags });
}
